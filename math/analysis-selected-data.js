// 谢惠民《数学分析习题讲义解析》上册精选：按北大高数难度筛选，原页已逐页复核。
(() => {
  const makeQuestion = meta => {
    const { folder, pages, ...question } = meta;
    const page = pages[0];
    const pageEnd = pages[pages.length - 1];
    const crops = window.ANALYSIS_CROP_INDEX?.[question.id];
    return {
      course: "calculus",
      kind: "analysis",
      volume: "B1",
      paper: ["midterm", "final"],
      type: "计算题",
      difficulty: 3,
      time: 15,
      needsReview: "网页为题意、答案要点与方法摘要；完整题干、上下标、积分限及详细推导以题目裁图和解答裁图为准。完整原页可能同时包含相邻题目。",
      ...question,
      localPaper: "sources/analysis-xie.pdf",
      page,
      pageEnd,
      originalPage: page === pageEnd ? String(page - 5) : `${page - 5}–${pageEnd - 5}`,
      source: `谢惠民《数学分析习题讲义解析》上册 · ${question.section} · ${question.exercise}`,
      solutionKind: "谢惠民资料原页详细解答",
      pageImages: crops?.question || [],
      solutionImages: crops?.solution || []
    };
  };

  window.ANALYSIS_SELECTED_QUESTIONS = [
    makeQuestion({
      id: "XIE-2-2-4-EX3", chapter: "limit", section: "2.2 收敛数列的基本性质", exercise: "习题 3", folder: "xie-2-2-4-q3", pages: [32, 33, 34],
      title: "数列极限：乘积化简与裂项相消（5 小题）", tags: ["数列极限", "乘积化简", "裂项相消"], time: 25,
      stem: "求五个数列极限：有限乘积逐次化简、平方差乘积、三角形数倒数乘积，以及两组有理分式求和。第 (5) 题中 ν 为正整数。完整公式见原页。",
      answer: "依次为 <span class=\"math\">1/(1−x)、1/2、1/3、1/4、1/(ν·ν!)</span>。",
      steps: [
        { title: "制造可乘约的因子", content: "第 (1) 题乘以并除以 1−x，逐次使用平方差；第 (2)(3) 题把各因子分解为相邻整数之比。" },
        { title: "把求和改为相邻项之差", content: "第 (4) 题用 1/[k(k+1)(k+2)] = 1/2·[1/(k(k+1))−1/((k+1)(k+2))]；第 (5) 题作类似的 ν 阶裂项。" },
        { title: "先求有限项，再取极限", content: "保留每题化简后的首项和末项，确认剩余项趋于 0，再写出极限。" }
      ],
      analysis: "这一组题的共同思路不是直接展开，而是把乘积或和式转化为可以逐项抵消的结构。第 (5) 题还要正确处理 ν 的阶乘因子。",
      pitfalls: ["在 |x|≥1 时套用第 (1) 题结论。", "裂项时漏掉 1/2 或 1/ν。", "只写极限而不保留有限项化简过程。"]
    }),
    makeQuestion({
      id: "XIE-2-3-2-EX2", chapter: "limit", section: "2.3 单调数列", exercise: "习题 2", folder: "xie-2-3-2-q2", pages: [39], type: "证明题",
      title: "两单调数列之差趋零时的同极限", tags: ["单调有界", "数列收敛", "极限相等"],
      stem: "设 {aₙ} 单调增加，{bₙ} 单调减少，且 aₙ−bₙ→0。证明两个数列都收敛，并且极限相等。",
      answer: "两个数列均收敛，且 <span class=\"math\">lim aₙ = lim bₙ</span>。",
      steps: [
        { title: "研究差数列", content: "令 dₙ=aₙ−bₙ。由单调性可得 dₙ₊₁−dₙ=(aₙ₊₁−aₙ)+(bₙ−bₙ₊₁)≥0，所以 dₙ 单调增加。" },
        { title: "得到双边界", content: "因为 dₙ→0 且单调增加，所以 dₙ≤0，即 aₙ≤bₙ。于是 aₙ 有上界 b₁，bₙ 有下界 a₁。" },
        { title: "使用单调有界原理", content: "分别记极限为 A、B，对 aₙ−bₙ→0 取极限即得 A−B=0。" }
      ],
      analysis: "关键是先证明 aₙ≤bₙ，而不是仅由两个单调性就直接断言有界。差数列的单调性把“差趋零”转化为两个数列的界。",
      pitfalls: ["没有证明有界就使用单调有界原理。", "把 dₙ 的单调方向判断反。", "只证明都收敛，漏证极限相等。"]
    }),
    makeQuestion({
      id: "XIE-4-3-4-EX1", chapter: "limit", section: "4.3 两个重要极限", exercise: "习题 1", folder: "xie-4-3-4-q1", pages: [187, 188, 189],
      title: "重要极限与幂指型极限（6 小题）", tags: ["重要极限", "幂指函数", "等价无穷小"], time: 25,
      stem: "计算六个幂指、三角函数极限，综合使用恒等变形、取对数、等价无穷小与两个重要极限。完整题干见原页。",
      answer: "依次为 <span class=\"math\">e<sup>−2/π</sup>、1、e<sup>−2</sup>、1、−1、2/π</span>。",
      steps: [
        { title: "先识别极限类型", content: "区分有限型、1∞ 型与其他幂指型，避免把所有题都机械取对数。" },
        { title: "幂指型先取对数", content: "对 1∞ 型先求对数极限，用 ln(1+u)∼u 与基本极限化简，最后指数还原。" },
        { title: "三角式先恒等变形", content: "第 (5)(6) 题利用倍角公式、余切与正弦的关系，把目标化为熟悉的基本极限。" }
      ],
      analysis: "这一组题考查重要极限的变形能力。取对数后求出的只是对数极限，最后必须指数还原；非幂指型则优先代数化简。",
      pitfalls: ["把对数极限当成原式极限。", "等价无穷小替换跨越不适用的加减结构。", "漏写指数中的负号或 π 因子。"]
    }),
    makeQuestion({
      id: "XIE-5-1-4-EX2", chapter: "limit", section: "5.1 连续性概念", exercise: "练习题 2", folder: "xie-5-1-4-q2", pages: [221, 222],
      title: "间断点的判定与分类（4 小题）", tags: ["连续性", "间断点分类", "左右极限"], time: 20,
      stem: "判定取整函数、指数分式、[x]+[−x] 以及含 |x| 分式的间断点及类型。完整函数式见原页。",
      answer: "(1) 整数处均为跳跃间断点；(2) 处处连续；(3) 整数处均为可去间断点；(4) 0 为跳跃间断点，1 为可去间断点，−1 为无穷型第二类间断点，其余点连续。",
      steps: [
        { title: "先找出可疑点", content: "重点检查取整发生变化的整数点、分母为零的点及绝对值分段点。" },
        { title: "分别计算左右极限", content: "按区间化简函数，比较左极限、右极限与函数值，不能只约分后直接判断。" },
        { title: "按定义分类", content: "左右极限有限但不相等为跳跃；极限存在但函数值缺失或不匹配为可去；无穷发散属于第二类。" }
      ],
      analysis: "间断点分类依赖左右极限与函数值三者。尤其是可去间断点，函数可以在该点已有定义，只是定义值不等于极限。",
      pitfalls: ["把左右极限不相等误判为可去。", "约分后忘记原函数在约去因子零点处未定义。", "漏查整数点或绝对值分段点。"]
    }),
    makeQuestion({
      id: "XIE-6-2-4-EX10", chapter: "derivative", section: "6.2 高阶导数及其他求导法则", exercise: "练习题 10", folder: "xie-6-2-4-q10", pages: [298, 299], time: 25,
      title: "参数方程的一阶、二阶导数（4 小题）", tags: ["参数方程", "高阶导数", "链式法则"],
      stem: "对四组参数方程分别求 y′ 与 y″。其中第 (4) 题涉及抽象函数 f 及条件 f″(t)≠0。完整参数方程见原页。",
      answer: "四题的一阶导数依次为 <span class=\"math\">−x/y、(sin t+t cos t)/(cos t−t sin t)、−tan t、t</span>；二阶导数依次为 <span class=\"math\">−2/y³、(t²+2)/[a(cos t−t sin t)³]、1/(3a cos⁴t sin t)、1/f″(t)</span>。",
      steps: [
        { title: "先求两个参数导数", content: "分别计算 dx/dt 与 dy/dt，并确认分母不为零，再写 dy/dx=(dy/dt)/(dx/dt)。" },
        { title: "二阶导数继续对 x 求导", content: "使用 d²y/dx²=[d(dy/dx)/dt]/(dx/dt)，不能把一阶导数直接只对 t 求导。" },
        { title: "化简并保留参数条件", content: "结合原参数方程消去中间项；抽象函数题保留 f″(t)≠0 的条件。" }
      ],
      analysis: "参数方程二阶导数的核心是每一次都对同一个自变量 x 求导。通过除以 dx/dt 完成自变量转换，是最常见的得分点。",
      pitfalls: ["把 y″ 写成 d(dy/dx)/dt，漏除 dx/dt。", "链式求导时漏掉内层导数。", "未保留分母非零或 f″(t)≠0 条件。"]
    }),
    makeQuestion({
      id: "XIE-7-1-4-EX17", chapter: "applications", section: "7.1 微分学中值定理", exercise: "练习题 17", folder: "xie-7-1-4-q17", pages: [342, 343], type: "证明题",
      title: "弦与曲线另有交点时的二阶导数零点", tags: ["Rolle定理", "辅助函数", "二阶导数"], difficulty: 4,
      stem: "弦 AB 还在内点 C(c,f(c)) 与曲线相交。证明存在 ξ∈(0,1)，使 f″(ξ)=0。",
      answer: "存在 <span class=\"math\">ξ∈(0,1)</span>，使 <span class=\"math\">f″(ξ)=0</span>。",
      steps: [
        { title: "用弦构造辅助函数", content: "设 ℓ(x) 为连接端点的弦的表达式，令 h=f−ℓ，则 h(0)=h(c)=h(1)=0。" },
        { title: "第一次使用 Rolle 定理", content: "分别在 [0,c] 与 [c,1] 上使用 Rolle 定理，得到 ξ₁∈(0,c)、ξ₂∈(c,1)，使 h′(ξ₁)=h′(ξ₂)=0。" },
        { title: "第二次使用 Rolle 定理", content: "再对 h′ 在 [ξ₁,ξ₂] 上使用 Rolle 定理，得 h″(ξ)=0。因弦为一次函数，ℓ″=0，所以 f″(ξ)=0。" }
      ],
      analysis: "直接对 f 使用 Rolle 不一定有相同端点值。减去弦后，三个交点转化为辅助函数的三个零点，从而可以连续两次使用 Rolle。",
      pitfalls: ["没有减去弦就直接使用 Rolle。", "只使用一次 Rolle，得到的是一阶导数零点。", "忘记说明 ξ₁<ξ₂ 以及二阶可导条件。"]
    }),
    makeQuestion({
      id: "XIE-7-2-4-EX8", chapter: "applications", section: "7.2 Taylor 定理", exercise: "练习题 8", folder: "xie-7-2-4-q8", pages: [349, 350],
      title: "用 Lagrange 余项估计近似误差（4 小题）", tags: ["Taylor公式", "Lagrange余项", "误差估计"], time: 25,
      stem: "估计 eˣ、sin x、tan x 与 √(1+x) 的指定 Taylor 近似的绝对误差。具体近似式与 x 的范围见原页。",
      answer: "上界依次为 <span class=\"math\">e·xⁿ⁺¹/(n+1)!≤e/(n+1)!、|x|⁵/120≤1/3840、18|x|⁵/120≤1.5×10⁻⁶、x³/16≤1/16</span>。",
      steps: [
        { title: "确定展开阶数与余项", content: "先写带 Lagrange 余项的展开式，确认近似保留到哪一项，以及余项中导数的阶数。" },
        { title: "利用零系数降低误差阶数", content: "sin x 与 tan x 的四次项系数为零，因此可使用五阶导数估计，得到更高阶的误差界。" },
        { title: "在给定区间统一放缩", content: "分别控制 e^ξ、三角函数分母、五阶导或三阶导，再代入题设 |x| 的上界。" }
      ],
      analysis: "误差估计不仅要会写余项，还要选择尽量准确的导数阶数，并在整个中间点可能出现的位置上做一致估计。",
      pitfalls: ["把近似阶数与余项导数阶数错开。", "忽略中间点 ξ 的范围。", "sin、tan 未利用四次项为零而得到过粗估计。"]
    }),
    makeQuestion({
      id: "XIE-8-5-3-EX1", chapter: "applications", section: "8.5 不等式", exercise: "练习题 1", folder: "xie-8-5-3-q1", pages: [413], type: "证明题",
      title: "构造函数证明对数不等式", tags: ["函数单调性", "对数不等式", "构造辅助函数"],
      stem: "证明：当 <span class=\"math\">x&gt;1</span> 时，<span class=\"math\">ln x &gt; 2(x−1)/(x+1)</span>。",
      answer: "令 <span class=\"math\">F(x)=ln x−2(x−1)/(x+1)</span>，则 <span class=\"math\">F(1)=0</span> 且 <span class=\"math\">F′(x)&gt;0</span>，故不等式成立。",
      steps: [
        { title: "把左右之差设为函数", content: "令 F(x)=ln x−2(x−1)/(x+1)，在 x≥1 上考察，端点处 F(1)=0。" },
        { title: "求导并整理成平方", content: "计算得 F′(x)=(x−1)²/[x(x+1)²]。当 x>1 时分子、分母均为正，所以 F′(x)>0。" },
        { title: "由严格递增得出结论", content: "F 在 [1,+∞) 连续、在 (1,+∞) 严格递增，因此 x>1 时 F(x)>F(1)=0。" }
      ],
      analysis: "这是典型的“端点值+导数符号”证明。把商式求导结果整理成完全平方，比直接保留繁杂分式更容易判断符号。",
      pitfalls: ["构造函数后端点值算错。", "商法则分子展开或符号出错。", "只写导数为正而不结合 F(1)=0。"]
    }),
    makeQuestion({
      id: "XIE-9-2-4-EX2", chapter: "indefinite", section: "9.2 几类可积函数", exercise: "习题 2", folder: "xie-9-2-4-q2", pages: [489, 490, 491], time: 35, difficulty: 4,
      title: "有理函数不定积分（8 小题）", tags: ["有理函数积分", "部分分式", "配方法"],
      stem: "计算八个有理函数不定积分，涉及高次分母分解、长除法、换元、部分分式与配方。完整被积函数和八项答案见原页。",
      answer: "八个小题均为含对数、arctan 与有理函数项的原函数；逐项答案和常数项请核对原页 PDF 第 489–491 页，避免把 OCR 或摘要误当公式定稿。",
      steps: [
        { title: "先做代数预处理", content: "假分式先用长除法分离多项式部分；分母优先因式分解，必要时使用 xⁿ 或 u=x−2 等换元。" },
        { title: "拆分基本有理式", content: "按分母因子设部分分式，比较系数后，把各项化为分母导数/分母、1/(x−a) 或配方后的二次式。" },
        { title: "逐项积分并统一变量", content: "分别得到对数、arctan 或有理函数项，换元题回代，最后补写积分常数 C。" }
      ],
      analysis: "这一组题的主要计算量在代数拆分，而不是积分公式本身。先观察分母结构通常能显著减少待定系数数量。",
      pitfalls: ["假分式未先长除法。", "二次因子配方或 arctan 系数写错。", "换元后漏回代，或最终结果漏写 C。"]
    }),
    makeQuestion({
      id: "XIE-10-3-3-EX1", chapter: "definite", section: "10.3 变限积分与微积分基本定理", exercise: "习题 1", folder: "xie-10-3-3-q1", pages: [525, 526, 527], time: 25,
      title: "变限积分求导与相关极限（4 小题）", tags: ["变限积分", "微积分基本定理", "洛必达法则"],
      stem: "四个小题依次涉及积分函数在 0 处求导、双变限积分求导，以及两个积分极限。完整被积函数和积分限见原页。",
      answer: "(1) 0；(2) 当 x≠0 时为 <span class=\"math\">(3 sin x³−2 sin x²)/x</span>，当 x=0 时为 0；(3) 0；(4) 0。",
      steps: [
        { title: "先处理被积函数的可去奇点", content: "需要时将被积函数在端点连续延拓，保证微积分基本定理可以使用。" },
        { title: "双变限分别求导", content: "对上限与下限分别代入并乘各自导数，注意下限项的负号及链式因子。" },
        { title: "积分极限按未定式处理", content: "第 (3)(4) 题使用洛必达法则，把积分上限函数求导后再求极限，并单独核对分段点函数值。" }
      ],
      analysis: "变限积分题常同时考查链式法则与分段定义。求出 x≠0 的表达式并不代表已经回答了 x=0 处的导数。",
      pitfalls: ["下限求导漏负号。", "复合上限漏乘内层导数。", "只给 x≠0 的式子，漏掉 x=0。"]
    }),
    makeQuestion({
      id: "XIE-10-4-6-EX3", chapter: "definite", section: "10.4 定积分的计算", exercise: "习题 3", folder: "xie-10-4-6-q3", pages: [538, 539, 540], time: 35, difficulty: 4,
      title: "利用对称性计算定积分（6 小题）", tags: ["定积分", "对称性", "换元积分"],
      stem: "利用区间对称、配对与换元计算六个三角、指数、对数及含参数定积分。完整积分式、积分限与参数条件见原页。",
      answer: "前五个结果依次为 <span class=\"math\">π²/(2√2)、[arctan√e−arctan(1/√e)]/(2√e)、8/3、(π/8)ln2、π/4</span>。第 (6) 题需按 aⁿbⁿ 的正负分类：正时为 2π/(aⁿ+bⁿ)，负时为 0；适用条件以原页为准。",
      steps: [
        { title: "先观察区间与函数结构", content: "利用 f(x)+f(a−x) 或奇偶性，把看似复杂的被积函数配成更简单的和。" },
        { title: "配合适当换元", content: "三角式可使用 t=tan x，指数式可使用 u=eˣ；换元后同步改变积分限并处理对称区间。" },
        { title: "参数题分类讨论", content: "第 (6) 题先保证被积式有定义，再按 aⁿbⁿ 的符号使用部分分式或对称性，不能合并成单一公式。" }
      ],
      analysis: "对称性可以把难以直接求原函数的定积分转化为函数和的计算。参数题的定义域与符号分类和积分计算同样重要。",
      pitfalls: ["换元后漏改积分限。", "只利用奇偶性而没有检查区间是否对称。", "参数题漏掉定义条件或符号分类。"]
    }),
    makeQuestion({
      id: "XIE-11-1-4-EX7", chapter: "definite", section: "11.1 积分学在几何计算中的应用", exercise: "习题 7", folder: "xie-11-1-4-q7", pages: [580, 581], type: "应用题", time: 20,
      title: "抛物线焦点弦围成面积的最小值", tags: ["定积分应用", "抛物线", "面积最值"],
      stem: "求抛物线 <span class=\"math\">y²=2x</span> 与其焦点弦围成面积的最小值。",
      answer: "最小值为 <span class=\"math\">2/3</span>，在通径 <span class=\"math\">x=1/2</span> 时取得。",
      steps: [
        { title: "参数化抛物线与焦点", content: "焦点为 F(1/2,0)，用 P(t)=(t²/2,t) 表示抛物线上的点。" },
        { title: "写出焦点弦条件", content: "设弦两端参数为 t₁、t₂，由焦点共线条件得到 t₁t₂=−1。" },
        { title: "计算面积并求最值", content: "积分得 S=(t₂−t₁)³/12，再用 t+1/t≥2（相应正参数分支）求最小值；等号对应通径 x=1/2。" }
      ],
      analysis: "参数化把焦点弦条件和面积公式统一到一个变量中。得到面积的三次式后，使用基本不等式比直接求导更简洁。",
      pitfalls: ["把抛物线焦点坐标写错。", "漏用焦点共线条件 t₁t₂=−1。", "使用基本不等式时不检查等号能否取得。"]
    })
  ];
})();
