(() => {
  "use strict";

  const DATA = window.MATH_DATA || { chapters: [], questions: [], errorPoints: [] };
  const STORAGE_KEY = "zhiwei-math-studio-v1";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const chapterMap = new Map(DATA.chapters.map(chapter => [chapter.id, chapter]));
  const defaultErrorPoints = DATA.errorPoints || [];
  const viewNames = { dashboard: "学习总览", library: "题库检索", mistakes: "我的错题", quiz: "智能小测", imports: "资料与数据" };
  const kindNames = { textbook: "教材原题", sync: "原创专项", midterm: "期中题", final: "期末题", analysis: "分析拓展", custom: "自行导入" };
  const examPapers = Array.isArray(window.EXAM_PAPERS) ? window.EXAM_PAPERS : [];
  const lectureResources = Array.isArray(window.LECTURE_RESOURCES) ? window.LECTURE_RESOURCES : [];

  function loadState() {
    const fallback = { progress: {}, wrong: {}, customQuestions: [], customErrorPoints: [], history: [], activeQuiz: null };
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      return parsed && typeof parsed === "object" ? { ...fallback, ...parsed } : fallback;
    } catch (error) {
      console.warn("学习数据读取失败", error);
      return fallback;
    }
  }

  const stored = loadState();
  const state = {
    ...stored,
    view: "dashboard",
    dashboardCourse: "calculus",
    selectedQuestionId: null,
    revealed: new Set(),
    mistakeStatus: "pending",
    quizBlueprint: "midterm",
    quizDifficulty: "mixed",
    timerId: null,
    confirmCallback: null
  };

  function saveState() {
    try {
      const payload = {
        progress: state.progress,
        wrong: state.wrong,
        customQuestions: state.customQuestions,
        customErrorPoints: state.customErrorPoints,
        history: state.history.slice(0, 30),
        activeQuiz: state.activeQuiz
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (error) {
      toast("浏览器存储空间不足，请先导出备份", true);
      console.warn(error);
    }
  }

  function normalizeQuestion(question, forcedKind) {
    const chapter = chapterMap.get(question.chapter);
    const kind = forcedKind || question.kind || "custom";
    return {
      type: "解答题",
      difficulty: 3,
      time: 7,
      tags: [],
      paper: [],
      steps: [],
      pitfalls: [],
      answer: "",
      analysis: "",
      ...question,
      id: String(question.id),
      kind,
      course: question.course || chapter?.course || "calculus",
      title: question.title || `${chapter?.short || "数学"}练习 ${question.id}`,
      source: question.source || kindNames[kind] || "自行导入",
      difficulty: Math.min(5, Math.max(1, Number(question.difficulty) || 3)),
      tags: Array.isArray(question.tags) ? question.tags : [],
      paper: Array.isArray(question.paper) ? question.paper : [],
      steps: Array.isArray(question.steps) ? question.steps : [],
      pitfalls: Array.isArray(question.pitfalls) ? question.pitfalls : []
    };
  }

  let questions = [];
  let questionMap = new Map();

  function rebuildQuestions() {
    questions = [
      ...DATA.questions.map(question => normalizeQuestion(question)),
      ...(window.TEXTBOOK_QUESTIONS || []).map(question => normalizeQuestion(question, "textbook")),
      ...(window.EXAM_QUESTIONS || []).map(question => normalizeQuestion(question)),
      ...(window.ANALYSIS_SELECTED_QUESTIONS || []).map(question => normalizeQuestion(question, "analysis")),
      ...(window.ORIGINAL_UPPER_QUESTIONS || []).map(question => normalizeQuestion(question, "sync")),
      ...(window.ORIGINAL_LOWER_QUESTIONS || []).map(question => normalizeQuestion(question, "sync")),
      ...state.customQuestions.map(question => normalizeQuestion(question, question.kind === "textbook" ? "textbook" : "custom"))
    ];
    const unique = new Map();
    questions.forEach(question => {
      if (!unique.has(question.id)) unique.set(question.id, question);
      else console.warn("重复题号已忽略：", question.id);
    });
    questions = [...unique.values()];
    questionMap = new Map(questions.map(question => [question.id, question]));
  }
  rebuildQuestions();

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>'"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char]));
  }

  function safeHTML(value) {
    const template = document.createElement("template");
    template.innerHTML = String(value ?? "");
    const allowed = new Set(["DIV", "P", "BR", "STRONG", "EM", "CODE", "SUB", "SUP", "UL", "OL", "LI", "SPAN", "B", "I"]);
    $$("*", template.content).forEach(element => {
      if (!allowed.has(element.tagName)) {
        element.replaceWith(...element.childNodes);
        return;
      }
      [...element.attributes].forEach(attribute => {
        const validClass = attribute.name === "class" && ["math", "note", "highlight"].includes(attribute.value);
        if (!validClass) element.removeAttribute(attribute.name);
      });
    });
    return template.innerHTML;
  }

  function plainText(value) {
    const template = document.createElement("template");
    template.innerHTML = String(value ?? "");
    return (template.content.textContent || "").replace(/\s+/g, " ").trim();
  }

  function localLink(path) {
    if (!path) return "";
    return encodeURI(String(path)).replace(/#/g, "%23").replace(/\?/g, "%3F");
  }

  function publicExamFile(path) {
    const normalized = String(path || "").replace(/\\/g, "/");
    const prefix = "sources/pku-exams/";
    if (!normalized.startsWith(prefix)) return "";
    return "https://raw.githubusercontent.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU/main/" + localLink(normalized.slice(prefix.length));
  }

  function renderQuestionImages(question, solution = false) {
    const images = solution ? question.solutionImages : question.pageImages;
    if (!Array.isArray(images) || !images.length) return "";
    const pages = images.map(image => {
      const source = String(image?.src || "").replace(/\\/g, "/");
      if (!/^assets\/(?:textbook\/[a-z]+\/[a-z0-9-]+|exams\/[a-z0-9-]+|analysis\/[a-z0-9-]+)\/(?:page|question-page|solution-page|q-\d{2}-page)-\d{4}\.jpg$/i.test(source)) return "";
      const url = localLink(source);
      const page = Number(image.page) || 0;
      const label = question.exercise || question.paperTitle || question.title || "原资料";
      const region = solution ? "详细解答" : "题目";
      return `<figure class="textbook-page"><a href="${escapeHTML(url)}" target="_blank" rel="noopener"><img src="${escapeHTML(url)}" alt="${escapeHTML(label)} · ${region} · PDF 第 ${page} 页" loading="lazy"></a><figcaption>${region} · PDF 第 ${page} 页 · 点击看原图</figcaption></figure>`;
    }).join("");
    const note = question.kind === "textbook" ? "原书清晰裁图 · 数学公式以图片为准" : question.kind === "analysis" ? `谢惠民资料${solution ? "详细解答" : "题目"}分区裁图 · 数学公式以图片为准` : "公开试卷原页 · 数学公式与图形以图片为准";
    return pages ? `<div class="textbook-pages"><div class="textbook-page-note">${note}</div>${pages}</div>` : "";
  }

  function formatDate(value, includeTime = false) {
    if (!value) return "—";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "—";
    return date.toLocaleDateString("zh-CN", includeTime ? { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" } : { year: "numeric", month: "short", day: "numeric" });
  }

  function toast(message, isError = false) {
    const element = document.createElement("div");
    element.className = `toast${isError ? " error" : ""}`;
    element.innerHTML = `<svg><use href="#${isError ? "i-close" : "i-check"}"/></svg><span>${escapeHTML(message)}</span>`;
    $("#toastRegion").append(element);
    setTimeout(() => element.remove(), 3200);
  }

  function icon(name) {
    return `<svg><use href="#i-${name}"/></svg>`;
  }

  function getErrorPoints() {
    return [...defaultErrorPoints, ...state.customErrorPoints];
  }

  function getErrorPoint(id) {
    return getErrorPoints().find(point => point.id === id) || defaultErrorPoints[0] || { id: "other", name: "其他", color: "#777" };
  }

  function getProgress(id) {
    return state.progress[id] || {};
  }

  function pendingWrong() {
    return Object.values(state.wrong).filter(item => item.status !== "mastered" && questionMap.has(item.questionId));
  }

  function masteredCount() {
    return Object.values(state.progress).filter(item => item.mastered).length;
  }

  function stars(level) {
    return `${"★".repeat(level)}<span class="empty-star">${"★".repeat(5 - level)}</span>`;
  }

  function showView(view, options = {}) {
    if (!viewNames[view]) view = "dashboard";
    state.view = view;
    $$(".app-view").forEach(section => section.classList.toggle("active", section.id === `view-${view}`));
    $$('[data-view]').forEach(button => button.classList.toggle("active", button.dataset.view === view));
    $("#currentViewName").textContent = viewNames[view];
    $("#sidebar").classList.remove("open");
    $("#sidebarBackdrop").classList.remove("open");
    if (!options.keepHash) history.replaceState(null, "", `#${view}`);
    window.scrollTo({ top: 0, behavior: options.instant ? "instant" : "smooth" });
    if (view === "dashboard") renderDashboard();
    if (view === "library") renderLibrary();
    if (view === "mistakes") renderMistakes();
    if (view === "quiz") { updateQuizPreview(); renderQuiz(); }
    if (view === "imports") renderSourceCatalog();
  }

  function renderDashboard() {
    const total = questions.length;
    const wrong = pendingWrong().length;
    const mastered = masteredCount();
    const historyCount = state.history.length;
    $("#dashboardStats").innerHTML = [
      { icon: "∑", className: "", value: total, unit: "道", label: `题库总量 · ${questions.filter(q => q.kind === "textbook").length} 道教材题` },
      { icon: "↻", className: "coral", value: wrong, unit: "道", label: "待巩固错题" },
      { icon: "✓", className: "", value: mastered, unit: "道", label: `已掌握 · ${total ? Math.round(mastered / total * 100) : 0}%` },
      { icon: "◷", className: "gold", value: historyCount, unit: "次", label: "已完成小测" }
    ].map(item => `<div class="stat-card"><span class="stat-icon ${item.className}">${item.icon}</span><div class="stat-copy"><strong>${item.value}<small>${item.unit}</small></strong><span>${item.label}</span></div></div>`).join("");

    const chapters = DATA.chapters.filter(chapter => chapter.course === state.dashboardCourse);
    $("#dashboardChapters").innerHTML = chapters.map((chapter, index) => {
      const chapterQuestions = questions.filter(question => question.chapter === chapter.id);
      const countMastered = chapterQuestions.filter(question => getProgress(question.id).mastered).length;
      const percent = chapterQuestions.length ? Math.round(countMastered / chapterQuestions.length * 100) : 0;
      return `<button class="chapter-card" data-chapter="${chapter.id}"><span class="chapter-number">${String(index + 1).padStart(2, "0")}</span><span class="chapter-copy"><strong>${escapeHTML(chapter.name)}</strong><small>${chapterQuestions.length} 道题 · ${escapeHTML(chapter.volume)}</small></span><span class="chapter-progress" style="--progress:${percent}%"><span>${percent}%</span></span></button>`;
    }).join("");
    $$("[data-dashboard-course]").forEach(button => button.classList.toggle("active", button.dataset.dashboardCourse === state.dashboardCourse));

    const review = pendingWrong().sort((a, b) => new Date(a.nextReview || a.createdAt) - new Date(b.nextReview || b.createdAt)).slice(0, 4);
    if (!review.length) {
      $("#reviewQueue").innerHTML = `<div class="review-empty"><span class="empty-symbol">✓</span><strong>复习队列很清爽</strong><p>${Object.keys(state.wrong).length ? "当前错题均已掌握，可在错题本中回顾。" : "刷题时记录错因，这里会生成你的专属复习队列。"}</p><button class="button secondary review-all" data-go-library>去找几道题</button></div>`;
    } else {
      $("#reviewQueue").innerHTML = review.map(item => {
        const question = questionMap.get(item.questionId);
        return `<div class="review-item"><button data-open-question="${escapeHTML(question.id)}"><span class="review-meta"><span>${escapeHTML(chapterMap.get(question.chapter)?.short || "数学")}</span><span>·</span><span>${escapeHTML(getErrorPoint(item.errorPoint).name)}</span></span><strong>${escapeHTML(question.title)}</strong><small>已记录 ${item.wrongCount || 1} 次错误 →</small></button></div>`;
      }).join("") + `<button class="button secondary review-all" data-view="mistakes">进入错题复习</button>`;
    }
    updateGlobalCounts();
  }

  function updateGlobalCounts() {
    $("#navQuestionCount").textContent = questions.length;
    $("#navWrongCount").textContent = pendingWrong().length;
    $("#sidebarSourceText").textContent = `${questions.filter(q => q.kind === "textbook").length} 道教材题 · ${questions.filter(q => q.kind !== "textbook").length} 道补充题`;
  }

  function chapterMatchesQuizVolume(chapter, volume) {
    if (volume === "all") return true;
    if (chapter.course !== "calculus") return false;
    if (chapter.volume.includes("/")) return true;
    return volume === "B1" ? chapter.volume === "上册" : chapter.volume === "下册";
  }

  function questionQuizVolume(question) {
    const directVolume = String(question.volume || "").toUpperCase();
    if (directVolume === "B1" || directVolume === "B2") return directVolume;
    const explicit = `${question.volume || ""} ${question.book || ""}`;
    if (explicit.includes("上册") && !explicit.includes("下册")) return "B1";
    if (explicit.includes("下册") && !explicit.includes("上册")) return "B2";
    const paperMatch = String(question.paperId || "").match(/(?:^|-)B([12])(?:-|$)/i);
    if (paperMatch) return `B${paperMatch[1]}`;
    if (/^G-DEF-/i.test(question.id)) return "B1";
    const label = `${question.source || ""} ${question.title || ""}`;
    if (label.includes("上册") && !label.includes("下册")) return "B1";
    if (label.includes("下册") && !label.includes("上册")) return "B2";
    return "";
  }

  function questionMatchesQuizVolume(question, volume) {
    if (volume === "all") return true;
    if (question.course !== "calculus") return false;
    const ownVolume = questionQuizVolume(question);
    if (ownVolume) return ownVolume === volume;
    const chapter = chapterMap.get(question.chapter);
    if (!chapter || chapter.course !== "calculus" || chapter.volume.includes("/")) return false;
    return volume === "B1" ? chapter.volume === "上册" : chapter.volume === "下册";
  }

  function quizScopeCandidates() {
    const course = $("#quizCourse").value;
    const volume = $("#quizVolume").value;
    const chapter = $("#quizChapter").value;
    return questions.filter(question => {
      if (course !== "all" && question.course !== course) return false;
      if (!questionMatchesQuizVolume(question, volume)) return false;
      if (chapter !== "all" && question.chapter !== chapter) return false;
      if (state.quizDifficulty === "basic" && question.difficulty > 2) return false;
      if (state.quizDifficulty === "advanced" && question.difficulty < 3) return false;
      return true;
    });
  }

  function updateChapterOptions() {
    const course = $("#courseFilter").value;
    const previous = $("#chapterFilter").value || "all";
    const chapters = DATA.chapters.filter(chapter => course === "all" || chapter.course === course);
    $("#chapterFilter").innerHTML = '<option value="all">全部章节</option>' + chapters.map(chapter => `<option value="${chapter.id}">${escapeHTML(chapter.volume)} · ${escapeHTML(chapter.name)}</option>`).join("");
    $("#chapterFilter").value = chapters.some(chapter => chapter.id === previous) ? previous : "all";

    const quizCourse = $("#quizCourse").value;
    if (quizCourse === "analysis") $("#quizVolume").value = "all";
    $("#quizVolume").disabled = quizCourse === "analysis";
    const quizVolume = $("#quizVolume").value;
    const quizPrevious = $("#quizChapter").value || "all";
    const quizChapters = DATA.chapters.filter(chapter => (quizCourse === "all" || chapter.course === quizCourse) && chapterMatchesQuizVolume(chapter, quizVolume));
    $("#quizChapter").innerHTML = '<option value="all">自动平衡章节</option>' + quizChapters.map(chapter => `<option value="${chapter.id}">${escapeHTML(chapter.name)}</option>`).join("");
    $("#quizChapter").value = quizChapters.some(chapter => chapter.id === quizPrevious) ? quizPrevious : "all";

    const paperPrevious = $("#paperFilter").value || "all";
    const sortedPapers = [...examPapers].sort((a, b) => String(b.year).localeCompare(String(a.year)) || a.volume.localeCompare(b.volume));
    $("#paperFilter").innerHTML = '<option value="all">全部试卷</option>' + sortedPapers.map(paper => `<option value="${escapeHTML(paper.id)}">${escapeHTML(paper.title)}</option>`).join("");
    $("#paperFilter").value = sortedPapers.some(paper => paper.id === paperPrevious) ? paperPrevious : "all";
  }

  function filteredQuestions() {
    const query = $("#questionSearch").value.trim().toLowerCase();
    const course = $("#courseFilter").value;
    const chapter = $("#chapterFilter").value;
    const source = $("#sourceFilter").value;
    const paper = $("#paperFilter").value;
    const difficulty = $("#difficultyFilter").value;
    const status = $("#statusFilter").value;
    return questions.filter(question => {
      if (course !== "all" && question.course !== course) return false;
      if (chapter !== "all" && question.chapter !== chapter) return false;
      if (source !== "all" && question.kind !== source) return false;
      if (paper !== "all" && question.paperId !== paper) return false;
      if (difficulty !== "all" && question.difficulty !== Number(difficulty)) return false;
      const progress = getProgress(question.id);
      if (status === "favorite" && !progress.favorite) return false;
      if (status === "mastered" && !progress.mastered) return false;
      if (status === "unseen" && progress.seen) return false;
      if (status === "wrong" && !state.wrong[question.id]) return false;
      if (query) {
        const searchable = [question.id, question.title, question.source, question.stem, question.answer, question.analysis, question.section, question.exercise, question.searchText, ...(question.tags || [])].map(plainText).join(" ").toLowerCase();
        if (!searchable.includes(query)) return false;
      }
      return true;
    }).sort((a, b) => {
      const chapterA = DATA.chapters.findIndex(chapter => chapter.id === a.chapter);
      const chapterB = DATA.chapters.findIndex(chapter => chapter.id === b.chapter);
      return chapterA - chapterB || a.id.localeCompare(b.id, "zh-CN", { numeric: true });
    });
  }

  function renderLibrary() {
    updateChapterOptions();
    renderQuestionList();
    updateGlobalCounts();
  }

  function renderQuestionList() {
    const filtered = filteredQuestions();
    $("#resultCount").textContent = `${filtered.length} 道题`;
    const textbookCount = filtered.filter(question => question.kind === "textbook").length;
    $("#filterDescription").textContent = textbookCount ? `含 ${textbookCount} 道教材原题 · 按章节排序` : "按教材章节排序";
    if (!filtered.length) {
      $("#questionList").innerHTML = `<div class="list-empty"><strong>没有找到匹配的题目</strong><p>试试更短的关键词，或清空来源与难度筛选。</p><button class="button secondary" id="emptyClearFilters">清空筛选</button></div>`;
      $("#questionDetail").innerHTML = `<div class="detail-empty"><div><span>?</span><p>调整筛选后，题目解析会显示在这里。</p></div></div>`;
      return;
    }
    if (!filtered.some(question => question.id === state.selectedQuestionId)) state.selectedQuestionId = filtered[0].id;
    $("#questionList").innerHTML = filtered.map(question => {
      const progress = getProgress(question.id);
      const wrong = state.wrong[question.id];
      return `<button class="question-card ${question.id === state.selectedQuestionId ? "active" : ""}" data-question-id="${escapeHTML(question.id)}"><span class="question-card-top"><span class="question-id">${escapeHTML(question.id)}</span><span class="source-badge ${question.kind}">${escapeHTML(kindNames[question.kind] || question.source)}</span><span class="question-status-dot">${wrong ? '<span class="wrong" title="错题本">●</span>' : ""}${progress.mastered ? '<span class="mastered" title="已掌握">✓</span>' : ""}${progress.favorite ? '<span title="已收藏">★</span>' : ""}</span></span><h3>${escapeHTML(question.title)}</h3><p class="question-preview">${escapeHTML(plainText(question.stem))}</p><span class="question-card-footer">${question.tags.slice(0, 2).map(tag => `<span class="tag">${escapeHTML(tag)}</span>`).join("")}<span class="difficulty">${stars(question.difficulty)}</span></span></button>`;
    }).join("");
    renderQuestionDetail(state.selectedQuestionId);
  }

  function selectQuestion(id, reveal = false) {
    if (!questionMap.has(id)) return;
    state.selectedQuestionId = id;
    if (reveal) state.revealed.add(id);
    const progress = state.progress[id] || {};
    state.progress[id] = { ...progress, seen: true, lastSeen: new Date().toISOString() };
    saveState();
    renderQuestionList();
    if (window.innerWidth <= 920) $("#questionDetail").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderQuestionDetail(id) {
    const question = questionMap.get(id);
    if (!question) {
      $("#questionDetail").innerHTML = `<div class="detail-empty"><div><span>∫</span><p>选择左侧题目，开始本次练习。</p></div></div>`;
      return;
    }
    const chapter = chapterMap.get(question.chapter);
    const progress = getProgress(id);
    const revealed = state.revealed.has(id);
    const wrong = state.wrong[id];
    const reference = [question.section, question.exercise, question.page ? `PDF 第 ${question.page} 页` : "", question.originalPage ? `书页 ${question.originalPage}` : ""].filter(Boolean).join(" · ");
    const hasSolution = Boolean(question.answer || question.analysis || question.steps.length);
    const originalFile = publicExamFile(question.localPaper);
    const solutionFile = publicExamFile(question.solutionSource);
    const originalLink = originalFile ? `${originalFile}${question.page ? `#page=${Number(question.page)}` : ""}` : "";
    const solutionLink = solutionFile ? `${solutionFile}${question.solutionPage ? `#page=${Number(question.solutionPage)}` : ""}` : "";
    $("#questionDetail").innerHTML = `
      <div class="detail-topline"><span class="source-badge ${question.kind}">${escapeHTML(kindNames[question.kind] || question.source)}</span><span class="detail-chapter">${escapeHTML(chapter?.name || "未分类")} · ${escapeHTML(question.type)}</span><span class="question-id">${escapeHTML(question.id)}</span></div>
      <div class="detail-title-row"><h2>${escapeHTML(question.title)}</h2><div class="detail-actions"><button class="icon-button ${progress.favorite ? "active" : ""}" data-action="favorite" data-id="${escapeHTML(id)}" title="${progress.favorite ? "取消收藏" : "收藏"}">${icon("star")}</button></div></div>
      <div class="question-stem">${safeHTML(question.stem)}</div>
      ${renderQuestionImages(question)}
      ${reference ? `<div class="original-reference">${icon("book")}<span>${escapeHTML(reference)} · ${escapeHTML(question.source)}</span>` : `<div class="original-reference">${icon("book")}<span>${escapeHTML(question.source)}</span>`}
      ${originalLink ? `<a href="${escapeHTML(originalLink)}" target="_blank" rel="noopener">${question.kind === "textbook" ? "打开教材对应页" : question.kind === "analysis" ? "打开资料对应页" : "打开原卷"}</a>` : ""}${solutionLink ? `<a href="${escapeHTML(solutionLink)}" target="_blank" rel="noopener">${question.kind === "textbook" ? "原书答案与提示（部分）" : escapeHTML(question.solutionKind || "公开参考解答")}</a>` : ""}${question.sourceUrl ? `<a href="${escapeHTML(question.sourceUrl)}" target="_blank" rel="noopener noreferrer">公开出处</a>` : ""}</div>
      <div class="detail-tags">${question.tags.map(tag => `<span class="tag">${escapeHTML(tag)}</span>`).join("")}<span class="tag">建议 ${question.time} 分钟</span><span class="tag">难度 ${question.difficulty}/5</span></div>
      ${!revealed ? `<div class="answer-gate"><p>先独立写出关键步骤，再核对答案。</p><button class="button primary" data-action="reveal" data-id="${escapeHTML(id)}">显示答案与解析${icon("arrow")}</button></div>` : renderSolution(question, hasSolution)}
      <div class="detail-bottom-actions"><button class="button ${wrong ? "ghost" : "secondary"}" data-action="add-wrong" data-id="${escapeHTML(id)}">${icon("note")}${wrong ? "更新错题记录" : "加入错题本"}</button><button class="button ${progress.mastered ? "primary" : "ghost"}" data-action="master" data-id="${escapeHTML(id)}">${icon("check")}${progress.mastered ? "已掌握" : "标记掌握"}</button></div>`;
    if (window.typesetMath) window.typesetMath($("#questionDetail"));
  }

  function renderSolution(question, hasSolution) {
    if (!hasSolution) {
      return `<div class="solution-section"><div class="answer-box">这道题尚未关联可确认的答案或详细解析。请根据原页码核对资料，或在“资料与数据”中导入补充版本。</div></div>`;
    }
    return `<div class="solution-section">
      ${renderQuestionImages(question, true)}
      ${question.answer ? `<div class="solution-block"><h3>${question.kind === "textbook" ? "答案（按识别资料）" : "答案"}</h3><div class="answer-box">${safeHTML(question.answer)}</div></div>` : ""}
      ${question.steps.length ? `<div class="solution-block"><h3>分步解析</h3><div class="step-list">${question.steps.map(step => `<div class="step-item"><div><strong>${escapeHTML(step.title || "推导")}</strong><p>${safeHTML(step.content || "")}</p></div></div>`).join("")}</div></div>` : ""}
      ${question.analysis ? `<div class="solution-block"><h3>过程分析</h3><div class="analysis-copy">${safeHTML(question.analysis)}</div></div>` : ""}
      ${question.pitfalls.length ? `<div class="solution-block"><h3>本题易错点</h3><div class="pitfall-list">${question.pitfalls.map(item => `<div class="pitfall-item">${safeHTML(item)}</div>`).join("")}</div></div>` : ""}
      ${question.needsReview ? `<div class="answer-box">识别提醒：${escapeHTML(question.needsReview)}</div>` : ""}
    </div>`;
  }

  function toggleFavorite(id) {
    const progress = getProgress(id);
    state.progress[id] = { ...progress, favorite: !progress.favorite, seen: true };
    saveState();
    renderQuestionList();
    toast(progress.favorite ? "已取消收藏" : "已加入收藏");
  }

  function toggleMastered(id) {
    const progress = getProgress(id);
    state.progress[id] = { ...progress, mastered: !progress.mastered, seen: true, lastPracticed: new Date().toISOString() };
    if (state.progress[id].mastered && state.wrong[id]) state.wrong[id].status = "mastered";
    saveState();
    renderQuestionList();
    updateGlobalCounts();
    toast(progress.mastered ? "已恢复为待练习" : "很好，已标记为掌握");
  }

  function openWrongDialog(id) {
    const question = questionMap.get(id);
    if (!question) return;
    const wrong = state.wrong[id];
    $("#wrongQuestionId").value = id;
    $("#wrongDialogQuestion").textContent = `${question.id} · ${question.title}`;
    $("#wrongNote").value = wrong?.note || "";
    renderErrorPointOptions(wrong?.errorPoint || "concept");
    $("#wrongDialog").showModal();
  }

  function renderErrorPointOptions(selected) {
    const options = getErrorPoints();
    $("#wrongErrorPoint").innerHTML = options.map(point => `<option value="${escapeHTML(point.id)}" ${point.id === selected ? "selected" : ""}>${escapeHTML(point.name)} — ${escapeHTML(point.hint || "自定义易错点")}</option>`).join("");
    $("#quickErrorOptions").innerHTML = options.map(point => `<button type="button" class="${point.id === selected ? "active" : ""}" data-quick-error="${escapeHTML(point.id)}">${escapeHTML(point.name)}</button>`).join("");
  }

  function addWrong(id, errorPoint = "review", note = "", automatic = false) {
    const previous = state.wrong[id];
    const now = new Date();
    state.wrong[id] = {
      questionId: id,
      errorPoint,
      note: note || previous?.note || "",
      status: "pending",
      wrongCount: (previous?.wrongCount || 0) + 1,
      createdAt: previous?.createdAt || now.toISOString(),
      updatedAt: now.toISOString(),
      nextReview: now.toISOString()
    };
    const progress = getProgress(id);
    state.progress[id] = { ...progress, seen: true, mastered: false, lastPracticed: now.toISOString() };
    saveState();
    updateGlobalCounts();
    if (!automatic) {
      $("#wrongDialog").close();
      renderQuestionList();
      toast(previous ? "错题记录已更新，错误次数 +1" : "已加入错题本");
    }
  }

  function renderMistakes() {
    const allWrong = Object.values(state.wrong).filter(item => questionMap.has(item.questionId));
    const pending = allWrong.filter(item => item.status !== "mastered");
    const mastered = allWrong.filter(item => item.status === "mastered");
    const mostCommon = Object.entries(allWrong.reduce((counts, item) => ({ ...counts, [item.errorPoint]: (counts[item.errorPoint] || 0) + 1 }), {})).sort((a, b) => b[1] - a[1])[0];
    $("#mistakeStats").innerHTML = `<div class="mistake-stat"><span>待巩固</span><strong>${pending.length}</strong><small>道错题需要再次练习</small></div><div class="mistake-stat"><span>累计错误</span><strong>${allWrong.reduce((sum, item) => sum + (item.wrongCount || 1), 0)}</strong><small>次记录帮助定位薄弱环节</small></div><div class="mistake-stat"><span>主要错因</span><strong style="font-family:inherit;font-size:20px">${mostCommon ? escapeHTML(getErrorPoint(mostCommon[0]).name) : "暂无"}</strong><small>${mostCommon ? `共 ${mostCommon[1]} 道 · 建议针对性复盘` : "添加错题后自动生成统计"}</small></div>`;
    const errorFilter = $("#errorPointFilter");
    const previous = errorFilter.value || "all";
    errorFilter.innerHTML = '<option value="all">全部错因</option>' + getErrorPoints().map(point => `<option value="${point.id}">${escapeHTML(point.name)}</option>`).join("");
    errorFilter.value = [...errorFilter.options].some(option => option.value === previous) ? previous : "all";
    $$("[data-mistake-status]").forEach(button => button.classList.toggle("active", button.dataset.mistakeStatus === state.mistakeStatus));
    const filtered = allWrong.filter(item => (state.mistakeStatus === "all" || (state.mistakeStatus === "mastered" ? item.status === "mastered" : item.status !== "mastered")) && (errorFilter.value === "all" || item.errorPoint === errorFilter.value)).sort((a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt));
    if (!filtered.length) {
      $("#mistakeList").innerHTML = `<div class="list-empty"><strong>${allWrong.length ? "这个分类下暂无错题" : "错题本还是空的"}</strong><p>${allWrong.length ? "切换状态或错因筛选看看。" : "在题目详情中点击“加入错题本”，记录错因与复盘笔记。"}</p><button class="button secondary" data-go-library>去题库练习</button></div>`;
    } else {
      $("#mistakeList").innerHTML = filtered.map(item => {
        const question = questionMap.get(item.questionId);
        const errorPoint = getErrorPoint(item.errorPoint);
        return `<article class="mistake-item"><div><div class="mistake-meta"><span class="error-chip" style="--chip-color:${escapeHTML(errorPoint.color || "#777")}">${escapeHTML(errorPoint.name)}</span><span class="source-badge ${question.kind}">${escapeHTML(kindNames[question.kind])}</span><span class="mistake-date">错误 ${item.wrongCount || 1} 次 · ${formatDate(item.updatedAt || item.createdAt)}</span></div><h3>${escapeHTML(question.title)}</h3><div class="stem-preview">${escapeHTML(plainText(question.stem)).slice(0, 180)}</div>${item.note ? `<div class="mistake-note"><strong>我的复盘：</strong>${escapeHTML(item.note)}</div>` : ""}</div><div class="mistake-item-actions"><button class="button secondary" data-mistake-action="review" data-id="${escapeHTML(question.id)}">复习解析</button><button class="button ghost" data-mistake-action="${item.status === "mastered" ? "pending" : "mastered"}" data-id="${escapeHTML(question.id)}">${item.status === "mastered" ? "移回待巩固" : "已掌握"}</button><button class="icon-button" data-mistake-action="remove" data-id="${escapeHTML(question.id)}" title="移出错题本">${icon("trash")}</button></div></article>`;
      }).join("");
    }
    updateGlobalCounts();
  }

  function renderErrorManager() {
    $("#errorPointList").innerHTML = getErrorPoints().map(point => {
      const custom = state.customErrorPoints.some(item => item.id === point.id);
      return `<div class="error-point-row"><span class="error-chip" style="--chip-color:${escapeHTML(point.color || "#777")}">${escapeHTML(point.name)}</span><p>${escapeHTML(point.hint || "自定义分类")}</p>${custom ? `<button class="icon-button" data-delete-error="${escapeHTML(point.id)}" title="删除自定义分类">${icon("trash")}</button>` : '<span class="soft-badge">预设</span>'}</div>`;
    }).join("");
  }

  function renderExamPapers() {
    const volume = $("#examVolumeFilter").value;
    const kind = $("#examKindFilter").value;
    const yearFilter = $("#examYearFilter");
    const previousYear = yearFilter.value || "all";
    const years = [...new Set(examPapers.map(paper => String(paper.year)))].sort().reverse();
    yearFilter.innerHTML = '<option value="all">全部年份</option>' + years.map(year => `<option value="${escapeHTML(year)}">${escapeHTML(year)}</option>`).join("");
    yearFilter.value = years.includes(previousYear) ? previousYear : "all";
    const filtered = examPapers.filter(paper => (volume === "all" || paper.volume === volume) && (kind === "all" || paper.kind === kind) && (yearFilter.value === "all" || String(paper.year) === yearFilter.value)).sort((a, b) => String(b.year).localeCompare(String(a.year)) || a.volume.localeCompare(b.volume) || a.kind.localeCompare(b.kind));
    $("#examPaperCount").textContent = `${filtered.length} / ${examPapers.length} 套`;
    $("#examPaperGrid").innerHTML = filtered.length ? filtered.map(paper => {
      const count = paper.questionIds.filter(id => questionMap.has(id)).length;
      const paperUrl = publicExamFile(paper.localPaper) || paper.sourceUrl;
      const solutionUrl = publicExamFile(paper.localSolution);
      return `<article class="exam-paper-card"><div class="exam-paper-badges"><span class="exam-volume">${escapeHTML(paper.volume)}</span><span class="exam-term">${escapeHTML(paper.term)}</span>${paper.mock ? '<span class="exam-mock">模拟</span>' : '<span class="exam-real">真题</span>'}</div><h3>${escapeHTML(paper.title)}</h3><p>${count ? `${count} 道大题 · ${escapeHTML(paper.textStatus || "可整卷练习")}` : "原卷已收录 · 逐题文本校对中"}</p>${paper.sourceNote ? `<p class="exam-paper-note">${escapeHTML(paper.sourceNote)}</p>` : ""}<div class="exam-paper-actions"><button class="button primary" data-start-paper="${escapeHTML(paper.id)}" ${count ? "" : "disabled"}>${count ? "整卷计时练习" : "暂不可组卷"}</button>${paperUrl ? `<a class="button ghost" href="${escapeHTML(paperUrl)}" target="_blank" rel="noopener noreferrer">公开原卷 / 来源</a>` : ""}${solutionUrl ? `<a class="text-link" href="${escapeHTML(solutionUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(paper.solutionKind || "公开解答资料")}</a>` : ""}</div></article>`;
    }).join("") : '<div class="list-empty"><strong>没有匹配的试卷</strong><p>请调整学期、考试阶段或年份。</p></div>';
  }

  function startExamPaper(paperId) {
    const paper = examPapers.find(item => item.id === paperId);
    if (!paper) return;
    const ids = paper.questionIds.filter(id => questionMap.has(id));
    if (!ids.length) { toast("这套试卷正在逐题校对，请先打开原卷", true); return; }
    const now = Date.now();
    const suggested = ids.reduce((sum, id) => sum + (questionMap.get(id).time || 10), 0);
    const duration = Math.max(60, Math.min(180, suggested));
    clearInterval(state.timerId);
    state.activeQuiz = {
      id: `QZ-${now}`,
      title: paper.title,
      blueprint: paper.kind,
      sourcePaperId: paper.id,
      questionIds: ids,
      duration,
      startedAt: new Date(now).toISOString(),
      endsAt: now + duration * 60000,
      responses: {},
      autoWrong: $("#quizAutoWrong").checked,
      status: "active",
      supplemented: 0
    };
    saveState();
    showView("quiz");
    toast(`已按原顺序载入 ${ids.length} 道大题`);
  }

  function updateQuizPreview() {
    const blueprint = state.quizBlueprint;
    const count = Math.max(3, Math.min(30, Number($("#quizCount").value) || 10));
    const duration = Math.max(5, Number($("#quizDuration").value) || 45);
    const chapter = $("#quizChapter").value;
    const volume = $("#quizVolume").value;
    const names = { midterm: "期中结构", final: "期末结构", wrong: "错题回炉" };
    const volumeNames = { all: "全部学期", B1: "B1 · 高数上", B2: "B2 · 高数下" };
    const available = quizCandidates(true).length;
    $("#quizPreview").innerHTML = `<div class="preview-number"><strong>${count}</strong><span>题 / ${duration} 分钟</span></div><div class="preview-row"><span>组卷模式</span><strong>${names[blueprint]}</strong></div><div class="preview-row"><span>学期范围</span><strong>${volumeNames[volume]}</strong></div><div class="preview-row"><span>章节范围</span><strong>${chapter === "all" ? "自动平衡" : escapeHTML(chapterMap.get(chapter)?.name || chapter)}</strong></div><div class="preview-row"><span>难度</span><strong>${{ basic: "基础巩固", mixed: "混合难度", advanced: "进阶挑战" }[state.quizDifficulty]}</strong></div><div class="preview-row"><span>当前可用</span><strong>${available} 道候选题</strong></div>`;
    $$("[data-blueprint]").forEach(button => button.classList.toggle("active", button.dataset.blueprint === blueprint));
    $$("[data-level]").forEach(button => button.classList.toggle("active", button.dataset.level === state.quizDifficulty));
  }

  function quizCandidates() {
    const blueprint = state.quizBlueprint;
    const candidates = quizScopeCandidates();
    if (blueprint === "wrong") return candidates.filter(question => state.wrong[question.id] && state.wrong[question.id].status !== "mastered");
    return candidates.filter(question => question.kind === blueprint || question.paper.includes(blueprint) || question.kind === "textbook" || question.kind === "custom");
  }

  function shuffle(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function balancedPick(candidates, count, prioritizeWrong) {
    const score = question => (prioritizeWrong && state.wrong[question.id] && state.wrong[question.id].status !== "mastered" ? 1 : 0);
    const groups = new Map();
    shuffle(candidates).sort((a, b) => score(b) - score(a)).forEach(question => {
      if (!groups.has(question.chapter)) groups.set(question.chapter, []);
      groups.get(question.chapter).push(question);
    });
    const chapterKeys = shuffle([...groups.keys()]);
    const picked = [];
    while (picked.length < count && chapterKeys.some(key => groups.get(key)?.length)) {
      chapterKeys.forEach(key => {
        if (picked.length < count && groups.get(key)?.length) picked.push(groups.get(key).shift());
      });
    }
    return picked;
  }

  function generateQuiz() {
    const count = Math.max(3, Math.min(30, Number($("#quizCount").value) || 10));
    const duration = Math.max(5, Math.min(240, Number($("#quizDuration").value) || 45));
    let candidates = quizCandidates();
    if (state.quizBlueprint === "wrong" && !candidates.length) {
      toast("当前范围没有待巩固错题，请先练习或更换模式", true);
      return;
    }
    const blueprint = state.quizBlueprint;
    let selected = balancedPick(candidates, count, $("#quizPrioritizeWrong").checked);
    if (selected.length < count && blueprint !== "wrong") {
      const selectedIds = new Set(selected.map(question => question.id));
      const fallback = quizScopeCandidates().filter(question => !selectedIds.has(question.id));
      selected = [...selected, ...balancedPick(fallback, count - selected.length, $("#quizPrioritizeWrong").checked)];
    }
    if (selected.length < Math.min(3, count)) {
      toast("当前筛选下题目不足，请放宽章节或难度范围", true);
      return;
    }
    const names = { midterm: "期中结构小测", final: "期末结构小测", wrong: "错题回炉小测" };
    const now = Date.now();
    state.activeQuiz = {
      id: `QZ-${now}`,
      title: `${names[blueprint]} · ${selected.length} 题`,
      blueprint,
      questionIds: selected.map(question => question.id),
      duration,
      startedAt: new Date(now).toISOString(),
      endsAt: now + duration * 60000,
      responses: {},
      autoWrong: $("#quizAutoWrong").checked,
      status: "active",
      supplemented: selected.filter(question => question.kind !== blueprint && !question.paper.includes(blueprint)).length
    };
    saveState();
    renderQuiz();
    toast(`已生成 ${selected.length} 道题，开始计时`);
  }

  function renderQuiz() {
    clearInterval(state.timerId);
    const quiz = state.activeQuiz;
    $("#quizSetup").hidden = Boolean(quiz);
    $("#activeQuiz").hidden = !quiz;
    renderQuizHistory();
    if (!quiz) return;
    quiz.questionIds = quiz.questionIds.filter(id => questionMap.has(id));
    const completed = quiz.status === "completed";
    const responses = quiz.responses || {};
    const graded = quiz.questionIds.filter(id => responses[id]?.mark).length;
    const remaining = Math.max(0, Math.floor((quiz.endsAt - Date.now()) / 1000));
    $("#activeQuiz").innerHTML = `
      <header class="quiz-paper-header"><div class="quiz-paper-top"><div><span class="eyebrow">${completed ? "QUIZ REPORT" : "FOCUSED PRACTICE"}</span><h1>${escapeHTML(quiz.title)}</h1><p>开始于 ${formatDate(quiz.startedAt, true)} · ${quiz.questionIds.length} 题 · ${completed ? "已完成并自评" : "建议先独立作答，再显示解析"}</p></div>${completed ? "" : `<div class="timer ${remaining < 300 ? "urgent" : ""}" id="quizTimer">${icon("clock")}<span>${formatTimer(remaining)}</span></div>`}</div>${completed ? "" : `<div class="quiz-progress-track"><span style="width:${graded / quiz.questionIds.length * 100}%"></span></div>`}</header>
      ${completed ? renderQuizResult(quiz) : `<div class="quiz-paper-actions"><p>已自评 ${graded}/${quiz.questionIds.length} 题 · 写下关键结果有助于复盘</p><div><button class="button secondary" data-quiz-action="print">${icon("print")}打印试卷</button><button class="button ghost" data-quiz-action="restart">退出并重新组卷</button></div></div>`}
      <div class="quiz-question-list">${quiz.questionIds.map((id, index) => renderQuizQuestion(questionMap.get(id), index, quiz, completed)).join("")}</div>
      ${completed ? `<div class="quiz-submit-bar"><button class="button primary" data-quiz-action="new">再生成一份小测</button><button class="button secondary" data-quiz-action="print-solutions">${icon("print")}打印答案与解析</button></div>` : `<div class="quiz-submit-bar"><button class="button primary" data-quiz-action="submit">交卷并查看报告${icon("arrow")}</button></div>`}`;
    if (window.typesetMath) window.typesetMath($("#activeQuiz"));
    if (!completed) {
      state.timerId = setInterval(() => {
        const seconds = Math.max(0, Math.floor((quiz.endsAt - Date.now()) / 1000));
        const timer = $("#quizTimer");
        if (timer) {
          $("span", timer).textContent = formatTimer(seconds);
          timer.classList.toggle("urgent", seconds < 300);
        }
        if (seconds <= 0) submitQuiz(true);
      }, 1000);
    }
  }

  function renderQuizQuestion(question, index, quiz, completed) {
    const response = quiz.responses[question.id] || {};
    const showSolution = completed || response.revealed;
    return `<article class="quiz-question ${response.mark === "correct" ? "correct" : response.mark === "wrong" ? "incorrect" : ""}" id="quiz-${escapeHTML(question.id)}"><div class="quiz-question-header"><span class="quiz-number">${String(index + 1).padStart(2, "0")}</span><span class="source-badge ${question.kind}">${escapeHTML(kindNames[question.kind])}</span><span class="tag">${escapeHTML(chapterMap.get(question.chapter)?.short || "数学")}</span><span class="difficulty">${stars(question.difficulty)}</span></div><div class="quiz-question-stem"><strong>${escapeHTML(question.title)}</strong><br>${safeHTML(question.stem)}${renderQuestionImages(question)}</div>${!completed ? `<textarea class="quiz-answer-input" data-quiz-note="${escapeHTML(question.id)}" placeholder="在这里写下关键结果或解题思路（仅保存在本机）……">${escapeHTML(response.note || "")}</textarea><div class="quiz-self-actions"><button class="reveal" data-quiz-action="reveal" data-id="${escapeHTML(question.id)}">${response.revealed ? "收起解析" : "做完后核对答案"}</button><button class="mark-correct ${response.mark === "correct" ? "active" : ""}" data-quiz-action="mark-correct" data-id="${escapeHTML(question.id)}">✓ 我答对了</button><button class="mark-wrong ${response.mark === "wrong" ? "active" : ""}" data-quiz-action="mark-wrong" data-id="${escapeHTML(question.id)}">× 我答错了</button></div>` : ""}${showSolution ? `<div class="quiz-solution"><h4>参考答案与解析</h4>${renderQuestionImages(question, true)}${question.answer ? `<p><strong>答案：</strong>${safeHTML(question.answer)}</p>` : "<p>当前题目尚未关联可确认的答案，请按原页码核对资料。</p>"}${question.steps.map(step => `<p><strong>${escapeHTML(step.title)}：</strong>${safeHTML(step.content)}</p>`).join("")}${question.analysis ? `<p>${safeHTML(question.analysis)}</p>` : ""}${question.page ? `<p class="muted small">原资料：PDF 第 ${question.page} 页${question.exercise ? ` · ${escapeHTML(question.exercise)}` : ""}</p>` : ""}</div>` : ""}</article>`;
  }

  function formatTimer(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours ? `${String(hours).padStart(2, "0")}:` : ""}${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function quizScores(quiz) {
    const responses = quiz.responses || {};
    const correct = quiz.questionIds.filter(id => responses[id]?.mark === "correct").length;
    const wrong = quiz.questionIds.filter(id => responses[id]?.mark === "wrong").length;
    const ungraded = quiz.questionIds.length - correct - wrong;
    return { correct, wrong, ungraded, score: Math.round(correct / Math.max(1, quiz.questionIds.length) * 100) };
  }

  function submitQuiz(automatic = false) {
    const quiz = state.activeQuiz;
    if (!quiz || quiz.status === "completed") return;
    if (!automatic) {
      const { ungraded } = quizScores(quiz);
      if (ungraded && !window.confirm(`还有 ${ungraded} 道题未标记对错。交卷后它们会计为“未自评”，确定继续吗？`)) return;
    }
    clearInterval(state.timerId);
    quiz.status = "completed";
    quiz.completedAt = new Date().toISOString();
    const scores = quizScores(quiz);
    quiz.result = scores;
    if (quiz.autoWrong) {
      quiz.questionIds.filter(id => quiz.responses[id]?.mark === "wrong").forEach(id => addWrong(id, "review", `来自${quiz.title}；我的作答：${quiz.responses[id]?.note || "未填写"}`, true));
    }
    state.history.unshift({ id: quiz.id, title: quiz.title, completedAt: quiz.completedAt, ...scores, total: quiz.questionIds.length });
    state.history = state.history.slice(0, 30);
    saveState();
    renderQuiz();
    toast(automatic ? "时间到，试卷已自动提交" : "小测报告已生成");
  }

  function renderQuizResult(quiz) {
    const scores = quiz.result || quizScores(quiz);
    return `<section class="quiz-result"><div class="result-score" style="--score-angle:${scores.score * 3.6}deg"><strong>${scores.score}<small> 分</small></strong></div><h2>${scores.score >= 85 ? "掌握得很扎实" : scores.score >= 60 ? "方向正确，继续巩固" : "错题已经帮你找到下一步"}</h2><p>成绩来自你的自我评阅；未自评题目不计入答对数。建议马上复盘答错与未自评题目。</p><div class="result-stats"><div><strong style="color:#4a8d6e">${scores.correct}</strong><span>答对</span></div><div><strong style="color:#c36f55">${scores.wrong}</strong><span>答错</span></div><div><strong>${scores.ungraded}</strong><span>未自评</span></div></div><button class="button secondary" data-quiz-action="print-solutions">${icon("print")}打印完整解析</button></section>`;
  }

  function renderQuizHistory() {
    $("#historyCount").textContent = `${state.history.length} 次`;
    $("#quizHistory").innerHTML = state.history.length ? state.history.slice(0, 4).map(item => `<div class="history-item"><span class="history-score">${item.score}</span><div><strong>${escapeHTML(item.title)}</strong><small>${formatDate(item.completedAt)} · ${item.correct}/${item.total} 题答对</small></div></div>`).join("") : '<div class="history-empty">完成一次小测后，成绩会保存在这里。</div>';
  }

  function updateQuizResponse(id, changes) {
    const quiz = state.activeQuiz;
    if (!quiz) return;
    quiz.responses[id] = { ...(quiz.responses[id] || {}), ...changes };
    saveState();
  }

  function questionTemplate() {
    return [{
      id: `CUSTOM-${Date.now()}`,
      title: "示例：用夹逼定理求极限",
      course: "calculus",
      chapter: "limit",
      kind: "custom",
      type: "计算题",
      difficulty: 2,
      time: 5,
      source: "我的课堂讲义（自有资料）",
      page: 12,
      section: "第一章 函数与极限",
      exercise: "补充题 1",
      tags: ["夹逼定理", "极限"],
      stem: "求 lim(n→∞) n/(n²+1) + n/(n²+2) + … + n/(n²+n)。",
      answer: "1",
      steps: [{ title: "构造上下界", content: "分母最大为 n²+n，最小为 n²+1，因此 n²/(n²+n) ≤ 原式 ≤ n²/(n²+1)。" }, { title: "取极限", content: "上下界都趋于 1，由夹逼定理得原极限为 1。" }],
      analysis: "求和项数随 n 增长，但整体阶数仍为 n²/n²。",
      pitfalls: ["不能把有限项求和的等价替换规则不加分析地套到变多项和。"]
    }];
  }

  function validateImport(payload) {
    const list = Array.isArray(payload) ? payload : payload?.questions;
    if (!Array.isArray(list)) throw new Error("JSON 顶层应为题目数组，或包含 questions 数组。");
    if (!list.length) throw new Error("题目数组为空。");
    if (list.length > 5000) throw new Error("单次最多导入 5000 道题，请分批处理。");
    const errors = [];
    const existingIds = new Set(questionMap.keys());
    const batchIds = new Set();
    const valid = [];
    list.forEach((raw, index) => {
      const label = `第 ${index + 1} 项`;
      if (!raw || typeof raw !== "object") { errors.push(`${label}不是对象`); return; }
      if (!raw.id || !raw.stem) { errors.push(`${label}缺少 id 或 stem`); return; }
      const id = String(raw.id).trim();
      if (existingIds.has(id) || batchIds.has(id)) { errors.push(`${label}题号 ${id} 重复，已跳过`); return; }
      if (!chapterMap.has(raw.chapter)) { errors.push(`${label}的 chapter “${raw.chapter || "空"}”无效`); return; }
      const normalized = normalizeQuestion({ ...raw, id, kind: raw.kind === "textbook" ? "textbook" : "custom" });
      batchIds.add(id);
      valid.push(normalized);
    });
    return { valid, errors };
  }

  function importPayload(payload) {
    try {
      const { valid, errors } = validateImport(payload);
      if (!valid.length) throw new Error(errors.slice(0, 4).join("；") || "没有可导入的题目。");
      state.customQuestions.push(...valid);
      rebuildQuestions();
      saveState();
      const feedback = $("#importFeedback");
      feedback.className = "import-feedback success";
      feedback.textContent = `成功导入 ${valid.length} 道题。${errors.length ? `另有 ${errors.length} 项跳过：${errors.slice(0, 3).join("；")}` : "现在即可在题库中检索。"}`;
      $("#importText").value = "";
      updateGlobalCounts();
      renderSourceCatalog();
      toast(`已导入 ${valid.length} 道题`);
    } catch (error) {
      const feedback = $("#importFeedback");
      feedback.className = "import-feedback error";
      feedback.textContent = error.message;
      toast("导入未通过校验", true);
    }
  }

  function parseAndImport(text) {
    try {
      importPayload(JSON.parse(text));
    } catch (error) {
      if (error instanceof SyntaxError) {
        const feedback = $("#importFeedback");
        feedback.className = "import-feedback error";
        feedback.textContent = `JSON 格式有误：${error.message}`;
        toast("请检查 JSON 逗号、引号与括号", true);
      }
    }
  }

  function downloadFile(name, content, type = "application/json") {
    const blob = new Blob([content], { type: `${type};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = name;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportBackup() {
    const backup = {
      app: "知微数学复习工作台",
      version: 1,
      exportedAt: new Date().toISOString(),
      questions: state.customQuestions,
      wrong: state.wrong,
      progress: state.progress,
      customErrorPoints: state.customErrorPoints,
      history: state.history
    };
    downloadFile(`知微数学备份-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(backup, null, 2));
    toast("完整备份已导出");
  }

  function renderSourceCatalog() {
    const textbook = questions.filter(question => question.kind === "textbook");
    const upper = textbook.filter(question => question.volume === "上册" || question.book === "上册").length;
    const lower = textbook.filter(question => question.volume === "下册" || question.book === "下册").length;
    const examCount = questions.filter(question => question.paperId && question.paperId.startsWith("PKU-")).length;
    const originalCount = questions.filter(question => question.kind === "sync" || String(question.source).includes("原创")).length;
    const sources = [
      { name: "李忠、周建莹《高等数学》第三版 · 上册", detail: "按原书六章、节习题与总练习题归类；公开版提供逐题原页裁图，不上传教材源 PDF", count: upper, status: upper ? "已导入 · 保留原页" : "识别整理中", url: "" },
      { name: "李忠、周建莹《高等数学》第三版 · 下册", detail: "重积分、线面积分、微分方程、级数与反常积分；公开版提供逐题原页裁图，不上传教材源 PDF", count: lower, status: lower ? "已导入 · 保留原页" : "识别整理中", url: "" },
      { name: "高数原创专项与仿真", detail: "含新增高数上原创 100 题；答案、分步解析、过程分析与易错点完整", count: originalCount, status: "原创 · 已标注", url: "" },
      { name: "谢惠民《数学分析习题讲义解析》精选", detail: "按北大高数考试难度筛选；保留书名、章节、原题号与 PDF 页码；数学公式以原页为准", count: questions.filter(question => question.kind === "analysis" && String(question.source).includes("谢惠民")).length, status: "已精选 · 原页详解", url: "" },
      { name: "北京大学高数 B 期中、期末公开卷", detail: `${examPapers.length} 套试卷 · B1/B2 与期中期末分类 · 原卷及公开解答互链`, count: examCount, status: "公开真题 / 模拟分列", url: "https://github.com/zhuozhiyongde/Advanced-Mathematics-B-2022-PKU" },
      { name: "谢彦桐高数 B1/B2 讲义", detail: lectureResources.length ? `${lectureResources.length} 份公开 Lecture PDF · 逐份本地核验 · 不冒充北大官方讲义` : "公开站点讲义 · 本地文件下载核验后逐份列出", count: lectureResources.length, status: lectureResources.length ? "讲义已逐份收录" : "下载核验中", url: "https://darkoxie.github.io/" }
    ];
    const lectureIndex = lectureResources.length ? `<details class="lecture-index"><summary>逐份打开 ${lectureResources.length} 份公开讲义</summary><div class="lecture-volume-grid">${["B1", "B2"].map(volume => `<section><h3>${volume} · ${volume === "B1" ? "高数上" : "高数下"}</h3><div class="lecture-link-list">${lectureResources.filter(resource => resource.volume === volume).map(resource => `<div class="lecture-link-row"><a href="${escapeHTML(resource.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(resource.title)}</a><span class="lecture-source-link">公开出处</span></div>`).join("")}</div></section>`).join("")}</div></details>` : "";
    $("#sourceCatalog").innerHTML = `<table class="source-table"><thead><tr><th>资料</th><th>说明</th><th>题量 / 份数</th><th>状态</th></tr></thead><tbody>${sources.map(source => `<tr><td><strong>${source.url ? `<a href="${source.url.startsWith("http") ? escapeHTML(source.url) : localLink(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(source.name)}</a>` : escapeHTML(source.name)}</strong></td><td>${escapeHTML(source.detail)}</td><td>${source.count}</td><td><span class="coverage-status ${source.count ? "" : "pending"}">${escapeHTML(source.status)}</span></td></tr>`).join("")}</tbody></table>${lectureIndex}`;
  }

  function confirmAction(title, message, callback) {
    $("#confirmTitle").textContent = title;
    $("#confirmMessage").textContent = message;
    state.confirmCallback = callback;
    $("#confirmDialog").showModal();
  }

  function bindEvents() {
    document.addEventListener("click", event => {
      const nav = event.target.closest("[data-view]");
      if (nav) { showView(nav.dataset.view); return; }
      const brand = event.target.closest("[data-nav]");
      if (brand) { event.preventDefault(); showView(brand.dataset.nav); return; }
      if (event.target.closest("[data-go-library]")) { showView("library"); return; }
      if (event.target.closest("[data-go-quiz]")) { showView("quiz"); return; }
      const chapter = event.target.closest("[data-chapter]");
      if (chapter) {
        $("#courseFilter").value = chapterMap.get(chapter.dataset.chapter)?.course || "all";
        updateChapterOptions();
        $("#chapterFilter").value = chapter.dataset.chapter;
        showView("library");
        return;
      }
      const openQuestion = event.target.closest("[data-open-question]");
      if (openQuestion) {
        state.selectedQuestionId = openQuestion.dataset.openQuestion;
        state.revealed.add(openQuestion.dataset.openQuestion);
        showView("library");
        return;
      }
      const card = event.target.closest("[data-question-id]");
      if (card) { selectQuestion(card.dataset.questionId); return; }
      const paperButton = event.target.closest("[data-start-paper]");
      if (paperButton) { startExamPaper(paperButton.dataset.startPaper); return; }
      const action = event.target.closest("[data-action]");
      if (action) {
        const id = action.dataset.id;
        if (action.dataset.action === "favorite") toggleFavorite(id);
        if (action.dataset.action === "master") toggleMastered(id);
        if (action.dataset.action === "add-wrong") openWrongDialog(id);
        if (action.dataset.action === "reveal") { state.revealed.add(id); renderQuestionDetail(id); }
        return;
      }
      const dashboardCourse = event.target.closest("[data-dashboard-course]");
      if (dashboardCourse) { state.dashboardCourse = dashboardCourse.dataset.dashboardCourse; renderDashboard(); return; }
      const close = event.target.closest("[data-close-dialog]");
      if (close) { $(`#${close.dataset.closeDialog}`).close(); return; }
      const quickError = event.target.closest("[data-quick-error]");
      if (quickError) { $("#wrongErrorPoint").value = quickError.dataset.quickError; renderErrorPointOptions(quickError.dataset.quickError); return; }
      const mistakeTab = event.target.closest("[data-mistake-status]");
      if (mistakeTab) { state.mistakeStatus = mistakeTab.dataset.mistakeStatus; renderMistakes(); return; }
      const mistakeAction = event.target.closest("[data-mistake-action]");
      if (mistakeAction) {
        const id = mistakeAction.dataset.id;
        if (mistakeAction.dataset.mistakeAction === "review") {
          state.selectedQuestionId = id;
          state.revealed.add(id);
          showView("library");
        } else if (mistakeAction.dataset.mistakeAction === "mastered" || mistakeAction.dataset.mistakeAction === "pending") {
          state.wrong[id].status = mistakeAction.dataset.mistakeAction;
          state.wrong[id].updatedAt = new Date().toISOString();
          if (mistakeAction.dataset.mistakeAction === "mastered") state.progress[id] = { ...getProgress(id), mastered: true };
          saveState(); renderMistakes();
        } else if (mistakeAction.dataset.mistakeAction === "remove") {
          confirmAction("移出错题本？", "题目本身仍会保留在题库中，这条错因与复盘记录将被删除。", () => { delete state.wrong[id]; saveState(); renderMistakes(); toast("已移出错题本"); });
        }
        return;
      }
      const deleteError = event.target.closest("[data-delete-error]");
      if (deleteError) {
        const id = deleteError.dataset.deleteError;
        state.customErrorPoints = state.customErrorPoints.filter(point => point.id !== id);
        Object.values(state.wrong).forEach(item => { if (item.errorPoint === id) item.errorPoint = "concept"; });
        saveState(); renderErrorManager(); renderMistakes(); toast("自定义分类已删除，相关错题归入“概念不清”");
        return;
      }
      const blueprint = event.target.closest("[data-blueprint]");
      if (blueprint) { state.quizBlueprint = blueprint.dataset.blueprint; updateQuizPreview(); return; }
      const level = event.target.closest("[data-level]");
      if (level) { state.quizDifficulty = level.dataset.level; updateQuizPreview(); return; }
      const quizAction = event.target.closest("[data-quiz-action]");
      if (quizAction) {
        const actionName = quizAction.dataset.quizAction;
        const id = quizAction.dataset.id;
        if (actionName === "reveal") {
          const current = state.activeQuiz.responses[id]?.revealed;
          updateQuizResponse(id, { revealed: !current });
          renderQuiz();
          $(`#quiz-${CSS.escape(id)}`)?.scrollIntoView({ block: "center" });
        } else if (actionName === "mark-correct" || actionName === "mark-wrong") {
          const mark = actionName === "mark-correct" ? "correct" : "wrong";
          updateQuizResponse(id, { mark, revealed: true });
          renderQuiz();
          $(`#quiz-${CSS.escape(id)}`)?.scrollIntoView({ block: "center" });
        } else if (actionName === "submit") submitQuiz();
        else if (actionName === "new") { state.activeQuiz = null; saveState(); renderQuiz(); }
        else if (actionName === "restart") confirmAction("退出当前小测？", "未交卷的作答记录将从当前试卷移除，但其他学习数据不受影响。", () => { state.activeQuiz = null; saveState(); renderQuiz(); });
        else if (actionName === "print" || actionName === "print-solutions") {
          document.body.classList.toggle("print-solutions", actionName === "print-solutions");
          window.print();
          setTimeout(() => document.body.classList.remove("print-solutions"), 500);
        }
        return;
      }
      if (event.target.closest("#emptyClearFilters")) { clearFilters(); return; }
      if (event.target.closest("#confirmAction")) {
        const callback = state.confirmCallback;
        state.confirmCallback = null;
        $("#confirmDialog").close();
        if (callback) callback();
      }
    });

    ["#questionSearch", "#courseFilter", "#chapterFilter", "#sourceFilter", "#paperFilter", "#difficultyFilter", "#statusFilter"].forEach(selector => {
      $(selector).addEventListener(selector === "#questionSearch" ? "input" : "change", () => {
        if (selector === "#courseFilter") updateChapterOptions();
        renderQuestionList();
      });
    });
    $("#clearFilters").addEventListener("click", clearFilters);
    ["#examVolumeFilter", "#examKindFilter", "#examYearFilter"].forEach(selector => $(selector).addEventListener("change", renderExamPapers));
    $("#quickSearch").addEventListener("click", () => { showView("library"); setTimeout(() => $("#questionSearch").focus(), 100); });
    $("#mobileMenu").addEventListener("click", () => { $("#sidebar").classList.add("open"); $("#sidebarBackdrop").classList.add("open"); });
    $("#sidebarBackdrop").addEventListener("click", () => { $("#sidebar").classList.remove("open"); $("#sidebarBackdrop").classList.remove("open"); });
    $("#libraryImport").addEventListener("click", () => showView("imports"));
    $("#openBackup").addEventListener("click", () => showView("imports"));
    $("#avatarButton").addEventListener("click", () => showView("dashboard"));

    $("#wrongForm").addEventListener("submit", event => {
      event.preventDefault();
      addWrong($("#wrongQuestionId").value, $("#wrongErrorPoint").value, $("#wrongNote").value.trim());
    });
    $("#manageErrorPoints").addEventListener("click", () => { renderErrorManager(); $("#errorDialog").showModal(); });
    $("#errorPointForm").addEventListener("submit", event => {
      event.preventDefault();
      const name = $("#newErrorName").value.trim();
      const hint = $("#newErrorHint").value.trim();
      if (!name) return;
      if (getErrorPoints().some(point => point.name === name)) { toast("这个易错点名称已经存在", true); return; }
      state.customErrorPoints.push({ id: `custom-error-${Date.now()}`, name, hint: hint || "我的自定义易错点", color: ["#607bb5", "#a06e9f", "#538876", "#b67d48"][state.customErrorPoints.length % 4] });
      $("#newErrorName").value = ""; $("#newErrorHint").value = "";
      saveState(); renderErrorManager(); toast("已添加自定义易错点");
    });
    $("#errorPointFilter").addEventListener("change", renderMistakes);

    ["#quizCount", "#quizDuration"].forEach(selector => $(selector).addEventListener("input", updateQuizPreview));
    ["#quizCourse", "#quizVolume", "#quizChapter"].forEach(selector => $(selector).addEventListener("change", () => { if (selector !== "#quizChapter") updateChapterOptions(); updateQuizPreview(); }));
    $("#generateQuiz").addEventListener("click", generateQuiz);
    document.addEventListener("input", event => {
      if (event.target.matches("[data-quiz-note]")) updateQuizResponse(event.target.dataset.quizNote, { note: event.target.value });
    });

    $("#loadTemplate").addEventListener("click", () => { $("#importText").value = JSON.stringify(questionTemplate(), null, 2); $("#importText").focus(); });
    $("#downloadTemplate").addEventListener("click", () => downloadFile("知微题库导入模板.json", JSON.stringify(questionTemplate(), null, 2)));
    $("#importQuestions").addEventListener("click", () => {
      const text = $("#importText").value.trim();
      if (!text) { toast("请先选择文件或粘贴 JSON", true); return; }
      parseAndImport(text);
    });
    $("#jsonFileInput").addEventListener("change", event => {
      const file = event.target.files[0];
      if (file) readImportFile(file);
      event.target.value = "";
    });
    const dropZone = $("#dropZone");
    ["dragenter", "dragover"].forEach(type => dropZone.addEventListener(type, event => { event.preventDefault(); dropZone.classList.add("dragover"); }));
    ["dragleave", "drop"].forEach(type => dropZone.addEventListener(type, event => { event.preventDefault(); dropZone.classList.remove("dragover"); }));
    dropZone.addEventListener("drop", event => { const file = event.dataTransfer.files[0]; if (file) readImportFile(file); });
    $("#showChapterIds").addEventListener("click", () => {
      const list = $("#chapterIdList");
      list.hidden = !list.hidden;
      list.innerHTML = DATA.chapters.map(chapter => `<span title="${escapeHTML(chapter.name)}">${chapter.id}</span>`).join("");
    });
    $("#exportBackup").addEventListener("click", exportBackup);
    $("#exportWrong").addEventListener("click", () => {
      const data = Object.values(state.wrong).map(item => ({ ...item, question: questionMap.get(item.questionId) || null }));
      downloadFile(`知微错题本-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(data, null, 2));
      toast("错题本已导出");
    });
    $("#resetData").addEventListener("click", () => confirmAction("清除本机学习数据？", "将删除错题、收藏、掌握进度、小测记录和自行导入的题目。此操作不可撤销，建议先导出完整备份。", () => {
      localStorage.removeItem(STORAGE_KEY);
      location.reload();
    }));

    document.addEventListener("keydown", event => {
      if (event.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
        event.preventDefault();
        showView("library");
        setTimeout(() => $("#questionSearch").focus(), 50);
      }
      if (event.key === "Escape") { $("#sidebar").classList.remove("open"); $("#sidebarBackdrop").classList.remove("open"); }
    });
    window.addEventListener("hashchange", () => showView(location.hash.slice(1), { keepHash: true, instant: true }));
  }

  function readImportFile(file) {
    if (file.size > 20 * 1024 * 1024) { toast("JSON 文件不能超过 20MB", true); return; }
    const reader = new FileReader();
    reader.onload = () => { $("#importText").value = reader.result; parseAndImport(reader.result); };
    reader.onerror = () => toast("文件读取失败，请重试", true);
    reader.readAsText(file, "UTF-8");
  }

  function clearFilters() {
    $("#questionSearch").value = "";
    $("#courseFilter").value = "all";
    $("#sourceFilter").value = "all";
    $("#paperFilter").value = "all";
    $("#difficultyFilter").value = "all";
    $("#statusFilter").value = "all";
    updateChapterOptions();
    $("#chapterFilter").value = "all";
    renderQuestionList();
  }

  function init() {
    bindEvents();
    updateChapterOptions();
    updateGlobalCounts();
    renderDashboard();
    renderQuizHistory();
    renderExamPapers();
    updateQuizPreview();
    const initialView = location.hash.slice(1);
    showView(viewNames[initialView] ? initialView : "dashboard", { keepHash: true, instant: true });
    if (state.activeQuiz?.status === "active" && state.activeQuiz.endsAt <= Date.now()) submitQuiz(true);
  }

  init();
})();
