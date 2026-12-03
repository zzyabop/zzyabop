import { CHARACTERS, WEAPONS, ITEMS, DEFAULT_BANNERS, STANDARD, DATA_VERSION } from './data.js';
import { RULES, createPoolState, getFiveRate, getFourRate, getRadianceChance, simulateWishes } from './gacha.js';
import { addWishes, fetchWishes, getAllWishes, clearWishes, loadLocal, saveLocal, removeLocal } from './storage.js';
import { createEditor } from './editor.js';
import { createViews } from './views.js';
import { itemArt, revealArt, preloadRevealArt, imageFallback } from './art.js';
import { characterWishTitle } from './banners.js';

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const clone = value => JSON.parse(JSON.stringify(value));
const icon = name => `<svg><use href="#i-${name}"/></svg>`;
const number = value => new Intl.NumberFormat('zh-CN').format(value || 0);
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const STORAGE_KEY = 'stellar-wishes-state-v1';
const TYPE_NAMES = { character: '角色活动', weapon: '武器活动', chronicled: '集录混池', standard: '常驻祈愿' };
const THEMES = {
  pyro: ['#774f55', '#bc806c', '#eac599'], hydro: ['#405f7f', '#719bb4', '#c1e1e5'],
  anemo: ['#3e7275', '#78aaa0', '#c9e3cf'], electro: ['#574d7e', '#9681b1', '#d8c5e8'],
  dendro: ['#4c6c56', '#8aa375', '#d3dfac'], cryo: ['#55738c', '#9eb8c8', '#dcecf0'],
  geo: ['#706856', '#b09d76', '#e5d4a7'], none: ['#536078', '#98a1b4', '#d8dce5'],
};

function freshState() {
  return {
    version: 2,
    upCostMigrated: false,
    currentView: 'wish',
    currentBannerId: 'char-event-1',
    banners: clone(DEFAULT_BANNERS),
    pools: { character: createPoolState(), weapon: createPoolState(), chronicled: createPoolState(), standard: createPoolState() },
    inventory: {},
    fates: 0,
    stats: { total: 0, five: 0, four: 0, three: 0, fivePitySum: 0, upFive: 0, radiance: 0, histogram: Array(9).fill(0), perBanner: {} },
    settings: { animation: 'full', sound: false, motion: false },
    sequence: 0,
  };
}

function hydrateState() {
  const base = freshState();
  const saved = loadLocal(STORAGE_KEY, null);
  if (!saved) return base;
  const merged = {
    ...base,
    ...saved,
    banners: Array.isArray(saved.banners) && saved.banners.length ? saved.banners : base.banners,
    inventory: saved.inventory || {},
    settings: { ...base.settings, ...(saved.settings || {}) },
    stats: { ...base.stats, ...(saved.stats || {}) },
    pools: {},
  };
  for (const key of Object.keys(base.pools)) merged.pools[key] = { ...base.pools[key], ...(saved.pools?.[key] || {}) };
  merged.fates = Number.isFinite(Number(merged.fates)) ? Math.max(0, Math.floor(Number(merged.fates))) : 0;
  merged.stats.histogram = Array.from({ length: 9 }, (_, index) => Number(saved.stats?.histogram?.[index]) || 0);
  merged.stats.perBanner = saved.stats?.perBanner || {};
  if (!merged.banners.some(banner => banner.id === merged.currentBannerId)) merged.currentBannerId = merged.banners[0].id;
  return merged;
}

let state = hydrateState();
let views;
let busy = false;
let animationTimer = null;
let confirmCallback = null;
let installPrompt = null;
let audioContext = null;

function saveState() {
  try {
    saveLocal(STORAGE_KEY, state);
  } catch (error) {
    console.error(error);
    toast('浏览器存储空间不足，设置可能无法保存', true);
  }
}

let upMigrationPromise = null;

function migrateUpCostHistory() {
  if (state.upCostMigrated) return Promise.resolve();
  if (!upMigrationPromise) {
    upMigrationPromise = (async () => {
      const wishes = await getAllWishes();
      wishes.sort((a, b) => a.seq - b.seq);
      let upPity = 0;
      let changed = false;
      for (const record of wishes) {
        if (record.totalPulls !== record.seq) {
          record.totalPulls = record.seq;
          changed = true;
        }
        if (record.poolType !== 'character') continue;
        upPity += 1;
        const isUpCharacter = record.rarity === 5 && record.kind === 'character' && record.isUp;
        if (isUpCharacter) {
          if (record.upCost !== upPity) {
            record.upCost = upPity;
            changed = true;
          }
          upPity = 0;
        } else if (record.upCost != null) {
          record.upCost = null;
          changed = true;
        }
      }
      if (changed) await addWishes(wishes);
      state.pools.character.upPity = upPity;
      state.sequence = Math.max(state.sequence, wishes.at(-1)?.seq || 0);
      state.upCostMigrated = true;
      saveState();
    })().catch(error => {
      upMigrationPromise = null;
      throw error;
    });
  }
  return upMigrationPromise;
}

function currentBanner() {
  return state.banners.find(banner => banner.id === state.currentBannerId) || state.banners[0];
}

function getBanner(id) {
  return state.banners.find(banner => banner.id === id);
}

function toast(message, isError = false) {
  const element = document.createElement('div');
  element.className = `toast${isError ? ' error' : ''}`;
  element.textContent = message;
  $('#toast-region').append(element);
  setTimeout(() => element.remove(), 3000);
}

function openDialog(selector) {
  const dialog = typeof selector === 'string' ? $(selector) : selector;
  if (dialog && !dialog.open) dialog.showModal();
}

function confirmAction(title, message, callback) {
  $('#confirm-title').textContent = title;
  $('#confirm-message').textContent = message;
  confirmCallback = callback;
  openDialog('#confirm-dialog');
}

function bannerCover(banner) {
  let id;
  if (banner.type === 'character') id = banner.featured5[0];
  else if (banner.type === 'weapon' || banner.type === 'chronicled') id = banner.target || banner.featured5?.[0] || banner.fivePool?.[0];
  else id = '10000003';
  return ITEMS.get(id) || CHARACTERS[0];
}

function renderBannerList() {
  $('#banner-list').innerHTML = state.banners.map(banner => {
    const cover = bannerCover(banner);
    const subtitle = banner.type === 'character' ? `${characterWishTitle(cover.id)} · ${cover.name}` : TYPE_NAMES[banner.type];
    return `<button class="banner-list-item ${banner.id === state.currentBannerId ? 'active' : ''}" data-banner-id="${banner.id}">
      <span class="banner-list-icon rarity-${cover.rarity}"><img src="${cover.icon}" alt=""></span><span class="banner-list-copy"><strong>${escapeHtml(banner.name)}</strong><small>${escapeHtml(subtitle || TYPE_NAMES[banner.type])}</small></span>
    </button>`;
  }).join('');
}

function renderHero() {
  const banner = currentBanner();
  const hero = $('#wish-hero');
  let mainItem = bannerCover(banner);
  const theme = THEMES[mainItem.element] || (banner.type === 'weapon' ? THEMES.none : THEMES.geo);
  hero.dataset.bannerType = banner.type;
  hero.style.setProperty('--hero-a', theme[0]);
  hero.style.setProperty('--hero-b', theme[1]);
  hero.style.setProperty('--hero-c', theme[2]);
  $('#hero-eyebrow').textContent = banner.eyebrow || TYPE_NAMES[banner.type];
  $('#hero-title').textContent = banner.type === 'character' ? characterWishTitle(mainItem.id) : banner.title || banner.name;
  $('#hero-up-label').textContent = banner.type === 'character' ? '五星角色概率 UP！' : banner.type === 'weapon' ? '五星武器概率 UP！' : banner.type === 'chronicled' ? '定轨五星概率 UP！' : '五星角色与武器';
  $('#hero-subtitle').textContent = banner.type === 'character' ? mainItem.name : banner.subtitle || mainItem.name;
  $('#hero-version').textContent = `${banner.version || '自定义祈愿'} · ${TYPE_NAMES[banner.type]}`;
  const artWrap = $('#hero-art-wrap');
  const weaponShowcase = $('#hero-weapon-showcase');
  const showWeapons = mainItem.kind === 'weapon';
  artWrap.classList.toggle('hidden', showWeapons);
  weaponShowcase.classList.toggle('hidden', !showWeapons);
  if (showWeapons) {
    const items = banner.type === 'weapon' ? banner.featured5 : [mainItem.id];
    weaponShowcase.innerHTML = items.map(id => {
      const item = ITEMS.get(id);
      return `<div class="weapon-showcase-item ${id === banner.target ? 'target' : ''}"><img src="${item.icon}" alt="${escapeHtml(item.name)}"><span>${escapeHtml(item.name)}${id === banner.target ? ' · 定轨' : ''}</span></div>`;
    }).join('');
  } else {
    artWrap.classList.remove('portrait');
    artWrap.classList.add('full-splash');
    $('#hero-art').dataset.fallbackSrc = mainItem.icon;
    delete $('#hero-art').dataset.fallback;
    $('#hero-art').src = itemArt(mainItem);
    $('#hero-art').alt = mainItem.name;
  }
  let fourIds = banner.featured4 || banner.fourPool || STANDARD.fourCharacters;
  if (banner.type === 'standard') fourIds = ['10000014', '10000015', '10000006'];
  $('#hero-featured-four').innerHTML = fourIds.slice(0, 3).map(id => {
    const item = ITEMS.get(id);
    return item ? `<div class="featured-mini" title="${escapeHtml(item.name)}"><img src="${item.icon}" alt="${escapeHtml(item.name)}"><span>★★★★</span></div>` : '';
  }).join('') + (fourIds.length > 3 ? `<span class="featured-more">+${fourIds.length - 3}</span>` : '');
  $('#edit-banner').classList.toggle('hidden', banner.type === 'standard');
  $('#target-button').classList.toggle('hidden', !['weapon', 'chronicled'].includes(banner.type));
}

function renderPity() {
  const banner = currentBanner();
  const pool = state.pools[banner.group];
  const rule = RULES[banner.type];
  const fiveRate = getFiveRate(banner.type, pool.five + 1);
  $('#pity-five').textContent = pool.five;
  $('#pity-summary-value').textContent = pool.five;
  $('#pity-summary-max').textContent = rule.fiveHard;
  $('#pity-ring span').textContent = `/ ${rule.fiveHard}`;
  $('#pity-ring').style.setProperty('--pity-angle', `${Math.min(100, pool.five / rule.fiveHard * 100) * 3.6}deg`);
  $('#pity-remaining').textContent = pool.five === 0 ? `最多 ${rule.fiveHard} 抽内必出` : `再抽最多 ${rule.fiveHard - pool.five} 次必出`;
  $('#next-five-rate').textContent = `下一抽五星概率 ${(fiveRate * 100).toFixed(3)}%`;
  $('#pity-four').textContent = `${pool.four} / 10`;
  $('#pity-four-bar').style.width = `${pool.four * 10}%`;
  $('#pool-independent').textContent = banner.type === 'character' ? '双UP共享' : '独立计算';

  let guaranteeHtml = '';
  let specialHtml = '';
  if (banner.type === 'character') {
    guaranteeHtml = pool.guaranteed
      ? '<strong>大保底已就绪</strong>下个五星必为当期 UP 角色'
      : '<strong>当前为小保底</strong>基础 50% UP，歪后下一金必中';
    if (pool.fourGuaranteed) guaranteeHtml += '<br>下个四星必为 UP 角色';
    const chance = getRadianceChance(pool.radiance);
    specialHtml = `<strong>捕获明光 · 计数 ${pool.radiance} / 3</strong>${pool.guaranteed ? '大保底期间不触发，计数保留' : `下次小保底出金触发率约 ${(chance * 100).toFixed(chance < 0.01 ? 3 : 0)}%`}`;
  } else if (banner.type === 'weapon') {
    guaranteeHtml = pool.guaranteed ? '<strong>UP 保底已就绪</strong>下个五星必为两把 UP 武器之一' : '<strong>五星 UP 概率 75%</strong>歪常驻后下个五星必为 UP';
    if (pool.fourGuaranteed) guaranteeHtml += '<br>下个四星必为 UP 武器';
    specialHtml = `<strong>神铸定轨 · 命定值 ${pool.fate} / 1</strong>目标：${escapeHtml(ITEMS.get(banner.target)?.name || '未选择')}<br>${pool.fate ? '下个五星必为定轨武器' : '获得非定轨五星后，命定值 +1'}`;
  } else if (banner.type === 'chronicled') {
    const target = ITEMS.get(banner.target);
    guaranteeHtml = `<strong>集录定轨 · 50% 目标概率</strong>定轨${target?.kind === 'character' ? '角色时，五星仅出角色' : '武器时，五星仅出武器'}`;
    specialHtml = `<strong>命定值 ${pool.fate} / 1</strong>目标：${escapeHtml(target?.name || '未选择')}<br>${pool.fate ? '下个五星必为定轨物品' : '未中目标后，下个五星必得'}`;
  } else {
    guaranteeHtml = '<strong>常驻物品等分随机</strong>无 UP、大小保底或定轨机制';
    specialHtml = '<strong>五星角色 / 武器</strong>模型先将出金均分为两类，再在同类物品中等分';
  }
  $('#guarantee-status').innerHTML = guaranteeHtml;
  $('#special-status').innerHTML = specialHtml;
}

function renderLifetimeStats() {
  const stats = state.stats;
  const fatesText = number(state.fates);
  $('#currency-total').textContent = fatesText;
  $('#currency-add').title = `当前有 ${fatesText} 个纠缠之缘，点击添加`;
  $('#currency-add').setAttribute('aria-label', `当前有 ${fatesText} 个纠缠之缘，点击添加`);
  $('#session-total').textContent = number(stats.total);
  $('#session-five').textContent = number(stats.five);
  $('#session-average').textContent = stats.five ? `${(stats.fivePitySum / stats.five).toFixed(1)} 抽` : '—';
  $('#session-primogems').textContent = number(stats.total * 160);
}

async function renderRecent() {
  try {
    const { records } = await fetchWishes({ limit: 8 });
    $('#recent-list').innerHTML = records.length ? records.map(record => {
      const item = ITEMS.get(record.itemId);
      if (!item) return '';
      return `<div class="recent-item rarity-${record.rarity}" title="#${record.seq} · ${escapeHtml(item.name)}"><img src="${item.icon}" alt=""><div><strong>${escapeHtml(item.name)}</strong><small>${record.pity5 ? `${record.pity5} 抽出金` : `${record.rarity} 星 · #${record.seq}`}</small></div></div>`;
    }).join('') : '<div class="recent-empty">还没有祈愿记录，点击「祈愿 10 次」开始吧</div>';
  } catch (error) {
    console.error(error);
    $('#recent-list').innerHTML = '<div class="recent-empty">历史记录暂不可用，请检查浏览器存储权限</div>';
  }
}

function renderWishPage() {
  renderBannerList();
  renderHero();
  renderPity();
  renderLifetimeStats();
  renderRecent();
}

function switchBanner(id) {
  if (!getBanner(id)) return;
  state.currentBannerId = id;
  saveState();
  renderWishPage();
}

function switchView(view, persist = true) {
  if (!['wish', 'collection', 'history'].includes(view)) view = 'wish';
  state.currentView = view;
  document.body.dataset.view = view;
  $$('.app-view').forEach(section => section.classList.toggle('hidden', section.id !== `${view}-view`));
  $$('.nav-item').forEach(button => button.classList.toggle('active', button.dataset.view === view));
  if (view === 'collection') views.renderCollection();
  if (view === 'history') views.renderHistory();
  if (view === 'wish') renderWishPage();
  if (persist) saveState();
  window.scrollTo({ top: 0, behavior: state.settings.motion ? 'auto' : 'smooth' });
}

function updateStatistics(records, banner) {
  for (const record of records) {
    state.stats.total += 1;
    if (record.rarity === 5) {
      state.stats.five += 1;
      state.stats.fivePitySum += record.pity5;
      if (record.isUp) state.stats.upFive += 1;
      if (record.isRadiance) state.stats.radiance += 1;
      state.stats.histogram[Math.min(8, Math.floor((record.pity5 - 1) / 10))] += 1;
    } else if (record.rarity === 4) state.stats.four += 1;
    else state.stats.three += 1;
    const perBanner = state.stats.perBanner[banner.id] || { total: 0, five: 0, four: 0 };
    perBanner.total += 1;
    if (record.rarity === 5) perBanner.five += 1;
    if (record.rarity === 4) perBanner.four += 1;
    state.stats.perBanner[banner.id] = perBanner;
  }
}

function setWishButtons(disabled) {
  ['#wish-one', '#wish-ten', '#quick-hundred', '#custom-wish-open', '#currency-add'].forEach(selector => $(selector).disabled = disabled);
}

async function performWishes(count) {
  if (busy) return;
  if (!Number.isInteger(count) || count < 1 || count > 10000) {
    toast('请输入 1 到 10,000 之间的整数抽数', true);
    return;
  }
  const missing = count - state.fates;
  if (missing > 0) {
    toast(`纠缠之缘不足，还需 ${number(missing)} 个`, true);
    openCustomWishDialog('add', missing);
    return;
  }
  busy = true;
  setWishButtons(true);
  const banner = clone(currentBanner());
  const poolKey = banner.group;
  try {
    await migrateUpCostHistory();
    const { results, state: nextPool } = simulateWishes(banner, state.pools[poolKey], count);
    const now = Date.now();
    const seenInBatch = new Set();
    const records = results.map((result, index) => {
      const previousCopies = state.inventory[result.itemId] || 0;
      const isNew = previousCopies === 0 && !seenInBatch.has(result.itemId) && result.rarity >= 4;
      seenInBatch.add(result.itemId);
      return { ...result, seq: state.sequence + index + 1, totalPulls: state.sequence + index + 1, time: new Date(now + index).toISOString(), isNew };
    });
    await addWishes(records);
    state.fates -= count;
    for (const record of records) state.inventory[record.itemId] = (state.inventory[record.itemId] || 0) + 1;
    state.sequence += count;
    state.pools[poolKey] = nextPool;
    updateStatistics(records, banner);
    saveState();
    renderWishPage();
    if (count > 10) showQuickResults(records, count);
    else showWishResults(records);
  } catch (error) {
    console.error(error);
    toast('祈愿未能完成，请检查浏览器存储权限后重试', true);
  } finally {
    busy = false;
    setWishButtons(false);
  }
}

function resultBadgeText(record) {
  if (record.isRadiance) return '捕获明光';
  if (record.mechanic === 'fate') return '定轨必得';
  if (record.mechanic === 'guaranteed') return '大保底';
  if (record.mechanic.includes('non-target')) return '非定轨';
  if (record.rarity === 5 && record.isUp) return record.poolType === 'chronicled' ? '定轨 UP' : 'UP';
  if (record.rarity === 4 && record.isUp) return '四星 UP';
  if (record.rarity >= 4 && !record.isUp && !['standard', 'pool'].includes(record.mechanic)) return '非 UP';
  return `${record.rarity} 星物品`;
}

function stopWishAnimationVideo() {
  const video = $('#wish-animation-video');
  video.pause();
  video.onended = null;
  video.onerror = null;
  if (video.getAttribute('src')) {
    video.removeAttribute('src');
    video.load();
  }
  $('#meteor-scene').classList.remove('video-mode', 'recolor-blue');
}

let revealSession = null;

function shouldRevealSequentially(records) {
  return records.length > 1 && records.length <= 10 && state.settings.animation === 'full' && !state.settings.motion;
}

function preloadUpcomingReveal(records, index = 0) {
  preloadRevealArt(records.slice(index, index + 3).map(record => ITEMS.get(record.itemId)));
}

function setOverlaySkip(label) {
  const button = $('#skip-animation');
  button.innerHTML = `${label}<svg><use href="#i-chevron"/></svg>`;
  button.classList.remove('hidden');
}

function showResultSummary(records, withSound = true) {
  revealSession = null;
  $('#reveal-scene').classList.add('hidden');
  $('#meteor-scene').classList.add('hidden');
  $('#results-scene').classList.remove('hidden');
  $('#skip-animation').classList.add('hidden');
  const maxRarity = Math.max(...records.map(record => record.rarity));
  const radiance = records.some(record => record.isRadiance);
  $('#results-kicker').textContent = radiance ? 'CAPTURING RADIANCE' : maxRarity === 5 ? 'FIVE-STAR ENCOUNTER' : 'WISH RESULTS';
  $('#results-title').textContent = radiance ? '捕获明光' : maxRarity === 5 ? '金光乍现' : maxRarity === 4 ? '紫气东来' : '祈愿结果';
  $('#results-grid').classList.toggle('single', records.length === 1);
  $('#results-grid').innerHTML = records.map((record, index) => {
    const item = ITEMS.get(record.itemId);
    const detail = record.upCost
      ? `UP 投入 ${number(record.upCost)} 抽 · 累计第 ${number(record.totalPulls || record.seq)} 抽`
      : `${record.pity5 ? `第 ${record.pity5} 抽 · ` : ''}${resultBadgeText(record)}`;
    return `<article class="result-card ${item.kind} rarity-${record.rarity} ${record.isRadiance ? 'radiance' : ''}" style="animation-delay:${state.settings.motion ? 0 : index * 45}ms">
      <div class="result-card-art">${record.isNew ? '<span class="result-new">NEW</span>' : ''}${item.kind === 'character' ? `<span class="result-element">${item.elementName}</span>` : ''}<img src="${itemArt(item)}" ${imageFallback(item)} alt="${escapeHtml(item.name)}"></div>
      <div class="result-card-stars">${'★'.repeat(record.rarity)}</div><div class="result-card-copy"><strong>${escapeHtml(item.name)}</strong><small>${detail}</small></div>
    </article>`;
  }).join('');
  if (withSound) playResultSound(maxRarity, radiance);
}

function renderRevealStep() {
  if (!revealSession) return;
  const { records, index } = revealSession;
  const record = records[index];
  const item = ITEMS.get(record.itemId);
  preloadUpcomingReveal(records, index);
  const scene = $('#reveal-scene');
  scene.className = `reveal-scene rarity-${record.rarity} ${item.kind}${record.isRadiance ? ' radiance' : ''}`;
  scene.setAttribute('aria-label', `第 ${index + 1} 抽，${record.rarity} 星${item.kind === 'character' ? '角色' : '武器'}，${item.name}`);
  const detail = record.upCost
    ? `UP 共投入 ${number(record.upCost)} 抽 · 获得时累计第 ${number(record.totalPulls || record.seq)} 抽`
    : `${record.pity5 ? `第 ${record.pity5} 抽 · ` : ''}${resultBadgeText(record)}`;
  const kicker = record.isRadiance ? 'CAPTURING RADIANCE · 捕获明光' : record.isNew ? 'NEW ENCOUNTER · 新的相遇' : record.rarity === 5 ? 'FIVE-STAR ENCOUNTER' : 'WISH RESULT';
  $('#reveal-stage').innerHTML = `
    <div class="reveal-burst" aria-hidden="true"></div><div class="reveal-ring" aria-hidden="true"></div>
    <article class="reveal-item ${item.kind}">
      <div class="reveal-item-art"><img src="${revealArt(item)}" ${imageFallback(item)} decoding="async" fetchpriority="high" alt="${escapeHtml(item.name)}"></div>
      <div class="reveal-item-copy">
        <span class="reveal-kicker">${kicker}</span>
        ${record.isNew ? '<span class="reveal-new">NEW</span>' : ''}
        <div class="reveal-stars" aria-label="${record.rarity} 星">${'★'.repeat(record.rarity)}</div>
        <h2>${escapeHtml(item.name)}</h2>
        <p>${item.kind === 'character' ? `${item.elementName}元素 · ${item.weaponType}` : item.weaponType}</p>
        <small>${detail}</small>
      </div>
    </article>`;
  $('#reveal-progress').innerHTML = records.map((entry, dotIndex) => `<i class="rarity-${entry.rarity}${dotIndex === index ? ' active' : ''}${dotIndex < index ? ' passed' : ''}"></i>`).join('') + `<span>第 ${index + 1} / ${records.length} 抽</span>`;
  $('#reveal-next').innerHTML = `${index === records.length - 1 ? '查看十连总览' : '点击继续'}<svg><use href="#i-chevron"/></svg>`;
  $('#reveal-next').focus({ preventScroll: true });
  playResultSound(record.rarity, record.isRadiance);
}

function startSequentialReveal(records) {
  revealSession = { records, index: 0 };
  $('#meteor-scene').classList.add('hidden');
  $('#results-scene').classList.add('hidden');
  $('#reveal-scene').classList.remove('hidden');
  setOverlaySkip('跳过揭示');
  renderRevealStep();
}

function advanceSequentialReveal() {
  if (!revealSession) return;
  const { records, index } = revealSession;
  if (index >= records.length - 1) {
    showResultSummary(records, false);
    return;
  }
  revealSession.index += 1;
  renderRevealStep();
}

function revealResults(records) {
  clearTimeout(animationTimer);
  stopWishAnimationVideo();
  const sequential = shouldRevealSequentially(records);
  if (sequential) startSequentialReveal(records);
  else showResultSummary(records);
}

function showWishResults(records) {
  clearTimeout(animationTimer);
  stopWishAnimationVideo();
  revealSession = null;
  const overlay = $('#wish-overlay');
  overlay._records = records;
  if (shouldRevealSequentially(records)) preloadUpcomingReveal(records);
  overlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  const maxRarity = Math.max(...records.map(record => record.rarity));
  const radiance = records.some(record => record.isRadiance);
  const meteor = $('#meteor-scene');
  meteor.className = `meteor-scene rarity-${maxRarity}${radiance ? ' radiance' : ''}${records.length === 1 ? ' single-wish' : ' multi-wish'}`;
  $('#results-scene').classList.add('hidden');
  $('#reveal-scene').classList.add('hidden');
  if (state.settings.animation === 'off') {
    revealResults(records);
    return;
  }
  meteor.classList.remove('hidden');
  setOverlaySkip('跳过动画');
  if (state.settings.animation === 'fast' || state.settings.motion) {
    animationTimer = setTimeout(() => revealResults(records), 180);
    return;
  }

  const video = $('#wish-animation-video');
  const clipRarity = records.length === 1 ? maxRarity : Math.max(4, maxRarity);
  const clip = `${records.length === 1 ? 'one' : 'ten'}-${clipRarity}`;
  meteor.classList.add('video-mode');
  meteor.classList.toggle('recolor-blue', records.length > 1 && maxRarity === 3);
  const useCssFallback = () => {
    if (overlay.classList.contains('hidden') || revealSession || !$('#results-scene').classList.contains('hidden')) return;
    stopWishAnimationVideo();
    meteor.classList.remove('hidden');
    clearTimeout(animationTimer);
    animationTimer = setTimeout(() => revealResults(records), records.length === 1 ? 1550 : 1850);
  };
  video.onended = () => revealResults(records);
  video.onerror = useCssFallback;
  video.src = `assets/animations/${clip}.mp4`;
  animationTimer = setTimeout(() => revealResults(records), 8000);
  try {
    const playback = video.play();
    if (playback?.catch) playback.catch(useCssFallback);
  } catch {
    useCssFallback();
  }
}

function closeWishResults() {
  clearTimeout(animationTimer);
  stopWishAnimationVideo();
  revealSession = null;
  $('#reveal-scene').classList.add('hidden');
  $('#skip-animation').classList.add('hidden');
  $('#wish-overlay').classList.add('hidden');
  document.body.style.overflow = '';
}

function playResultSound(rarity, radiance) {
  if (!state.settings.sound) return;
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    audioContext.resume();
    const notes = radiance ? [523.25, 659.25, 783.99, 1046.5] : rarity === 5 ? [392, 523.25, 659.25] : rarity === 4 ? [329.63, 440] : [261.63];
    const start = audioContext.currentTime;
    notes.forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = frequency;
      const at = start + index * 0.09;
      gain.gain.setValueAtTime(0, at);
      gain.gain.linearRampToValueAtTime(0.055, at + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, at + 0.55);
      oscillator.connect(gain).connect(audioContext.destination);
      oscillator.start(at);
      oscillator.stop(at + 0.6);
    });
  } catch { /* Audio is optional. */ }
}

function showQuickResults(records, count = records.length) {
  const five = records.filter(record => record.rarity === 5);
  const four = records.filter(record => record.rarity === 4);
  $('#quick-title').textContent = count === 100 ? '极速百连结果' : `${number(count)} 抽结果统计`;
  $('#quick-saved-note').textContent = `全部 ${number(count)} 条结果已逐条保存到历史记录，五星清单如下。`;
  $('#quick-content').innerHTML = `<div class="quick-summary"><div><strong>${number(count)}</strong><span>本次祈愿</span></div><div><strong class="gold-text">${five.length}</strong><span>五星物品</span></div><div><strong class="purple-text">${four.length}</strong><span>四星物品</span></div></div>
    ${five.length ? `<div class="quick-five-list">${five.map(record => { const item = ITEMS.get(record.itemId); return `<div class="quick-five-item"><img src="${item.icon}" alt=""><strong>${escapeHtml(item.name)}</strong><small>第 ${record.pity5} 抽 · ${resultBadgeText(record)}</small>${record.upCost ? `<small>UP 投入 ${number(record.upCost)} 抽 · 累计 ${number(record.totalPulls)}</small>` : ''}</div>`; }).join('')}</div>` : '<div class="quick-no-five">本次祈愿没有五星，保底进度已如实保留。完整结果可在历史记录中查看。</div>'}`;
  openDialog('#quick-dialog');
  playResultSound(five.length ? 5 : four.length ? 4 : 3, five.some(record => record.isRadiance));
}

function openTargetPicker() {
  const banner = currentBanner();
  const ids = banner.type === 'weapon' ? banner.featured5 : banner.fivePool;
  $('#target-grid').innerHTML = ids.map(id => {
    const item = ITEMS.get(id);
    return `<button class="target-item ${item.kind} ${id === banner.target ? 'current' : ''}" data-target-id="${id}"><img src="${item.icon}" alt=""><strong>${escapeHtml(item.name)}</strong><small>${id === banner.target ? '当前定轨' : `设为${banner.type === 'weapon' ? '神铸' : '集录'}定轨`}</small></button>`;
  }).join('');
  openDialog('#target-dialog');
}

const editor = createEditor({
  getBanner,
  toast,
  onSave(id, draft) {
    const index = state.banners.findIndex(banner => banner.id === id);
    if (index < 0) return;
    state.banners[index] = draft;
    if (['weapon', 'chronicled'].includes(draft.type)) state.pools[draft.group].fate = 0;
    saveState();
    renderWishPage();
    views.refreshHistoryOptions();
    toast('自定义卡池已保存，抽数保底保留、命定值已清零');
  },
  onRestore(id) {
    return clone(DEFAULT_BANNERS.find(banner => banner.id === id));
  },
});

views = createViews({
  getState: () => state,
  toast,
  confirm: confirmAction,
  onHistoryCleared: renderRecent,
});

function applySettings() {
  $('#setting-animation').value = state.settings.animation;
  $('#setting-sound').checked = state.settings.sound;
  $('#setting-motion').checked = state.settings.motion;
  document.body.classList.toggle('reduce-motion', state.settings.motion);
}

async function resetAllData() {
  await clearWishes();
  removeLocal(STORAGE_KEY);
  state = freshState();
  upMigrationPromise = null;
  saveState();
  applySettings();
  $$('dialog[open]').forEach(dialog => dialog.close());
  switchView('wish');
  toast('全部本地数据已重置');
}

// Navigation and shared dialog behavior.
document.addEventListener('click', event => {
  const viewButton = event.target.closest('[data-view]');
  if (viewButton) switchView(viewButton.dataset.view);
  const closeButton = event.target.closest('[data-close]');
  if (closeButton) document.getElementById(closeButton.dataset.close)?.close();
});
$('#banner-list').addEventListener('click', event => {
  const button = event.target.closest('[data-banner-id]');
  if (button) switchBanner(button.dataset.bannerId);
});
$('#confirm-action').addEventListener('click', async () => {
  if (!confirmCallback) return;
  const callback = confirmCallback;
  confirmCallback = null;
  $('#confirm-action').disabled = true;
  try {
    await callback();
    $('#confirm-dialog').close();
  } catch (error) {
    console.error(error);
    toast('操作未完成，请稍后重试', true);
  } finally {
    $('#confirm-action').disabled = false;
  }
});
$('#wish-one').addEventListener('click', () => performWishes(1));
$('#wish-ten').addEventListener('click', () => performWishes(10));
$('#quick-hundred').addEventListener('click', () => performWishes(100));
let customWishMode = 'add';

function updateCustomWishPreview() {
  const adding = customWishMode === 'add';
  const count = Number($('#custom-wish-count').value);
  const valid = Number.isInteger(count) && count >= 0 && count <= 10000;
  const enough = count <= state.fates;
  $('#custom-wish-current').textContent = `${number(state.fates)} 个`;
  $('#custom-wish-added').textContent = valid ? `${number(count)} ${adding ? '个' : '抽'}` : '—';
  $('#custom-wish-result').textContent = !valid
    ? '—'
    : adding ? `${number(state.fates + count)} 个` : enough ? `${number(state.fates - count)} 个` : '不足';
  let validation;
  if (!valid) validation = '请输入 0 到 10,000 之间的整数。';
  else if (adding) validation = count === 0
    ? '尚未添加；可输入任意整数，或点击快捷按钮连续累加。'
    : `确认后将添加 ${number(count)} 个纠缠之缘，不会自动抽卡或修改历史。`;
  else if (count === 0) validation = `请输入本次祈愿抽数；当前有 ${number(state.fates)} 个纠缠之缘。`;
  else if (!enough) validation = `纠缠之缘不足，还需 ${number(count - state.fates)} 个；请先点击顶部添加。`;
  else validation = `确认后消耗 ${number(count)} 个纠缠之缘，祈愿后剩余 ${number(state.fates - count)} 个。`;
  $('#custom-wish-validation').textContent = validation;
  $('#custom-wish-validation').classList.toggle('error', !valid || (!adding && !enough));
  return count;
}

function openCustomWishDialog(mode = 'add', initial = 0) {
  if (busy) return;
  customWishMode = mode === 'draw' ? 'draw' : 'add';
  const adding = customWishMode === 'add';
  $('#custom-wish-kicker').textContent = adding ? 'FATE SUPPLY' : 'CUSTOM WISHES';
  $('#custom-wish-title').textContent = adding ? '添加纠缠之缘' : '自定义抽数';
  $('#custom-wish-description').textContent = adding
    ? '从 0 个开始，添加数量由你决定；添加后需要再点击祈愿才会消耗。'
    : '本次抽多少由你决定，将消耗对应数量的纠缠之缘，所有结果都会逐条保存。';
  $('#custom-wish-label').textContent = adding ? '本次新增数量' : '本次祈愿抽数';
  $('#custom-wish-unit').textContent = adding ? '个' : '抽';
  $('#custom-wish-current-label').textContent = '当前纠缠之缘';
  $('#custom-wish-added-label').textContent = adding ? '本次新增' : '本次消耗';
  $('#custom-wish-result-label').textContent = adding ? '添加后持有' : '祈愿后剩余';
  $('#custom-wish-operator').textContent = adding ? '+' : '−';
  $('#custom-wish-note').textContent = adding
    ? '添加只增加纠缠之缘，不会自动抽卡；余额会保存在当前浏览器。'
    : '大批量祈愿不播放动画，结果页展示统计与五星清单；历史、图鉴和保底正常更新。';
  $('#custom-wish-confirm-label').textContent = adding ? '添加' : '开始祈愿';
  const starting = Number.isFinite(Number(initial)) ? Math.max(0, Math.floor(Number(initial))) : 0;
  $('#custom-wish-count').value = String(Math.min(10000, starting));
  updateCustomWishPreview();
  openDialog('#custom-wish-dialog');
  $('#custom-wish-count').focus();
  $('#custom-wish-count').select();
}
$('#custom-wish-open').addEventListener('click', () => openCustomWishDialog('draw'));
$('#currency-add').addEventListener('click', () => openCustomWishDialog('add'));
$('#custom-wish-count').addEventListener('input', updateCustomWishPreview);
$('#custom-wish-presets').addEventListener('click', event => {
  const button = event.target.closest('[data-count]');
  if (!button) return;
  const input = $('#custom-wish-count');
  const current = Number(input.value);
  input.value = button.hasAttribute('data-reset') ? '0' : String((Number.isInteger(current) && current >= 0 ? current : 0) + Number(button.dataset.count));
  updateCustomWishPreview();
  input.focus();
});
function confirmCustomWish() {
  const adding = customWishMode === 'add';
  const input = $('#custom-wish-count');
  const count = updateCustomWishPreview();
  if (!Number.isInteger(count) || count < 1 || count > 10000) {
    toast(count === 0 ? `请先输入或选择要${adding ? '添加的数量' : '祈愿的抽数'}` : '请输入 1 到 10,000 之间的整数', true);
    input.focus();
    return;
  }
  if (!adding && count > state.fates) {
    toast(`纠缠之缘不足，还需 ${number(count - state.fates)} 个`, true);
    input.focus();
    return;
  }
  if (adding) {
    state.fates += count;
    saveState();
    renderLifetimeStats();
    $('#custom-wish-dialog').close();
    toast(`已添加 ${number(count)} 个纠缠之缘，当前共有 ${number(state.fates)} 个`);
    return;
  }
  $('#custom-wish-dialog').close();
  performWishes(count);
}
$('#custom-wish-confirm').addEventListener('click', confirmCustomWish);
$('#custom-wish-count').addEventListener('keydown', event => {
  if (event.key === 'Enter') confirmCustomWish();
});
$('#skip-animation').addEventListener('click', () => {
  if (revealSession) showResultSummary(revealSession.records, false);
  else revealResults($('#wish-overlay')._records || []);
});
$('#reveal-scene').addEventListener('click', advanceSequentialReveal);
$('#close-results').addEventListener('click', closeWishResults);
$('#edit-banner').addEventListener('click', () => editor.open(state.currentBannerId));
$('#target-button').addEventListener('click', openTargetPicker);
$('#target-grid').addEventListener('click', event => {
  const button = event.target.closest('[data-target-id]');
  if (!button) return;
  const banner = currentBanner();
  banner.target = button.dataset.targetId;
  state.pools[banner.group].fate = 0;
  saveState();
  $('#target-dialog').close();
  renderWishPage();
  toast(`已定轨：${ITEMS.get(banner.target).name}，命定值已清零`);
});
['#hero-rules', '#open-probability'].forEach(selector => $(selector).addEventListener('click', () => openDialog('#rules-dialog')));
$('#settings-button').addEventListener('click', () => openDialog('#settings-dialog'));
$('#quick-history').addEventListener('click', () => { $('#quick-dialog').close(); switchView('history'); });
$('#setting-animation').addEventListener('change', event => { state.settings.animation = event.target.value; saveState(); });
$('#setting-sound').addEventListener('change', event => { state.settings.sound = event.target.checked; saveState(); });
$('#setting-motion').addEventListener('change', event => { state.settings.motion = event.target.checked; applySettings(); saveState(); });
$('#reset-pity').addEventListener('click', () => {
  const banner = currentBanner();
  confirmAction('重置当前类型保底？', `将清空「${TYPE_NAMES[banner.type]}」的五星、四星、大小保底、明光计数与命定值，其他池不受影响。祈愿记录与图鉴保留。`, () => {
    state.pools[banner.group] = createPoolState();
    saveState();
    renderPity();
    toast('当前类型保底已重置');
  });
});
$('#restore-banners').addEventListener('click', () => {
  confirmAction('恢复全部默认卡池？', '所有自定义 UP 与混池清单将恢复默认，抽数保底保留，武器和混池命定值清零。', () => {
    state.banners = clone(DEFAULT_BANNERS);
    state.currentBannerId = 'char-event-1';
    state.pools.weapon.fate = 0;
    state.pools.chronicled.fate = 0;
    saveState();
    $('#settings-dialog').close();
    renderWishPage();
    views.refreshHistoryOptions();
    toast('已恢复默认卡池');
  });
});
$('#reset-all').addEventListener('click', () => confirmAction('清空全部数据？', '将永久删除祈愿明细、图鉴、生涯统计、自定义卡池与所有保底进度。建议先导出历史记录。', resetAllData));

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installPrompt = event;
  $('#install-button').classList.remove('hidden');
});
$('#install-button').addEventListener('click', async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  $('#install-button').classList.add('hidden');
});
window.addEventListener('appinstalled', () => toast('星轨祈愿已安装到桌面'));
window.addEventListener('error', event => {
  if (event.target instanceof HTMLImageElement && !event.target.dataset.fallback) {
    event.target.dataset.fallback = '1';
    if (event.target.id === 'hero-art') {
      $('#hero-art-wrap').classList.remove('full-splash');
      $('#hero-art-wrap').classList.add('portrait');
    }
    event.target.src = event.target.dataset.fallbackSrc || 'assets/icon.svg';
  }
}, true);

$('#data-version').textContent = DATA_VERSION;
applySettings();
renderWishPage();
switchView(state.currentView, false);
fetchWishes({ limit: 1 }).then(({ records }) => {
  if (records[0] && records[0].seq > state.sequence) {
    state.sequence = records[0].seq;
    saveState();
  }
}).catch(() => {});
migrateUpCostHistory().then(() => {
  if (state.currentView === 'history') views.renderHistory();
}).catch(error => {
  console.error(error);
  toast('旧祈愿记录的 UP 成本暂时无法回填，下次打开会自动重试', true);
});
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(error => console.warn('Offline cache unavailable:', error)));
}
