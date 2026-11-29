import { CHARACTERS, WEAPONS, ITEMS, DATA_VERSION } from './data.js';
import { fetchWishes, getAllWishes, clearWishes } from './storage.js';
import { itemArt, imageFallback } from './art.js';

const $ = selector => document.querySelector(selector);
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const icon = name => `<svg><use href="#i-${name}"/></svg>`;
const number = value => new Intl.NumberFormat('zh-CN').format(value || 0);
const dateTime = value => new Intl.DateTimeFormat('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(new Date(value));

function mechanicLabel(record) {
  if (record.isRadiance) return '捕获明光';
  const labels = {
    guaranteed: '大保底', off: '非 UP', up: 'UP', fate: '定轨必得', target: '定轨 UP',
    'up-non-target': 'UP · 非定轨', 'off-non-target': '常驻 · 非定轨', 'guaranteed-non-target': 'UP保底 · 非定轨',
    'four-up': '四星 UP', 'four-off': '非 UP', 'four-guaranteed': '四星保底', standard: '常规', pool: '混池物品',
  };
  return labels[record.mechanic] || (record.isUp ? 'UP' : '常规');
}

function downloadBlob(content, type, filename) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function createViews({ getState, confirm, toast, onHistoryCleared }) {
  const collection = { kind: 'character', query: '', element: 'all', rarity: 'all', owned: false };
  const history = { banner: 'all', rarity: 'all', query: '', before: null, nextBefore: null, hasMore: false, records: [], loading: false };

  function renderCollection() {
    const state = getState();
    const inventory = state.inventory;
    const ownedCharacters = CHARACTERS.filter(item => inventory[item.id]).length;
    const ownedWeapons = WEAPONS.filter(item => inventory[item.id]).length;
    const copies = CHARACTERS.reduce((sum, item) => sum + (inventory[item.id] || 0), 0);
    const fiveKinds = [...CHARACTERS, ...WEAPONS].filter(item => item.rarity === 5 && inventory[item.id]).length;
    $('#owned-characters').textContent = `${ownedCharacters} / ${CHARACTERS.length}`;
    $('#character-copies').textContent = number(copies);
    $('#owned-weapons').textContent = `${ownedWeapons} / ${WEAPONS.length}`;
    $('#owned-five-kinds').textContent = number(fiveKinds);
    $('#collection-percent').textContent = `${Math.round(ownedCharacters / CHARACTERS.length * 100)}%`;
    $('#collection-element').classList.toggle('hidden', collection.kind === 'weapon');

    const source = collection.kind === 'character' ? CHARACTERS : WEAPONS;
    const filtered = source.filter(item => !collection.query || item.name.toLocaleLowerCase('zh-CN').includes(collection.query))
      .filter(item => collection.rarity === 'all' || item.rarity === Number(collection.rarity))
      .filter(item => collection.kind === 'weapon' || collection.element === 'all' || item.element === collection.element)
      .filter(item => !collection.owned || inventory[item.id]);
    $('#collection-count').textContent = `显示 ${filtered.length} 项 · 已获得 ${filtered.filter(item => inventory[item.id]).length} 项`;
    $('#collection-empty').classList.toggle('hidden', filtered.length > 0);
    $('#collection-grid').innerHTML = filtered.map(item => {
      const count = inventory[item.id] || 0;
      const ownedText = count > 0 ? item.kind === 'character' && count > 1 ? `C${Math.min(6, count - 1)} · ×${count}` : `已获得 ×${count}` : '';
      return `<article class="collection-item ${item.kind} rarity-${item.rarity} ${count ? 'owned' : 'unowned'}">
        <div class="collection-item-art"><img src="${itemArt(item)}" ${imageFallback(item)} alt="${escapeHtml(item.name)}" loading="lazy"><span class="item-element">${item.kind === 'character' ? item.elementName : item.weaponType.slice(0, 1)}</span>${count ? `<span class="owned-badge">${ownedText}</span>` : ''}<span class="item-stars">${'★'.repeat(item.rarity)}</span></div>
        <div class="collection-item-copy"><strong title="${escapeHtml(item.name)}">${escapeHtml(item.name)}</strong><small>${item.kind === 'character' ? `${item.region} · ${item.weaponType}` : item.weaponType}</small></div>
      </article>`;
    }).join('');
  }

  function renderHistoryStats() {
    const stats = getState().stats;
    $('#history-total').textContent = number(stats.total);
    $('#history-primogems').textContent = `折合 ${number(stats.total * 160)} 原石`;
    $('#history-five').textContent = number(stats.five);
    $('#history-four').textContent = number(stats.four);
    $('#history-rates').textContent = stats.total ? `五星 ${(stats.five / stats.total * 100).toFixed(2)}% · 四星 ${(stats.four / stats.total * 100).toFixed(2)}%` : '出货率将在抽卡后显示';
    const average = stats.five ? stats.fivePitySum / stats.five : 0;
    $('#history-average').textContent = average ? `${average.toFixed(1)} 抽` : '—';
    $('#luck-label').textContent = !average ? '等待第一次金光' : average < 45 ? '星光格外眷顾你' : average < 62.3 ? '略优于综合期望' : average < 70 ? '接近综合期望' : '明光正在路上';
    $('#history-radiance').textContent = number(stats.radiance);
    const labels = ['1–10', '11–20', '21–30', '31–40', '41–50', '51–60', '61–70', '71–80', '81–90'];
    const values = stats.histogram;
    const max = Math.max(1, ...values);
    $('#pity-chart').innerHTML = values.map((value, index) => `<div class="chart-column"><div class="chart-bar-wrap"><span class="chart-value">${value || ''}</span><i class="chart-bar" style="height:${Math.max(2, value / max * 100)}%"></i></div><span>${labels[index]}</span></div>`).join('');
  }

  function refreshHistoryOptions() {
    const select = $('#history-banner');
    const value = history.banner;
    select.innerHTML = '<option value="all">全部卡池</option><option value="character">全部角色活动池</option>' + getState().banners.filter(banner => banner.type !== 'character').map(banner => `<option value="${banner.id}">${escapeHtml(banner.name)}</option>`).join('');
    select.value = [...select.options].some(option => option.value === value) ? value : 'all';
    history.banner = select.value;
  }

  function renderHistoryRows() {
    $('#history-body').innerHTML = history.records.map(record => {
      const item = ITEMS.get(record.itemId);
      if (!item) return '';
      const canonicalName = item.name;
      const badge = mechanicLabel(record);
      const badgeClass = record.isRadiance ? 'radiance' : record.isUp ? 'up' : record.rarity >= 4 ? 'off' : '';
      return `<tr><td>#${record.seq}</td><td><div class="history-item rarity-${record.rarity}"><img src="${item.icon}" alt=""><div><strong>${escapeHtml(canonicalName)}</strong><small>${item.kind === 'character' ? '角色' : item.weaponType}</small></div></div></td>
        <td>${escapeHtml(record.bannerName)}</td><td class="star-label ${record.rarity === 5 ? 'gold-text' : record.rarity === 4 ? 'purple-text' : ''}">${'★'.repeat(record.rarity)}</td>
        <td>${record.pity5 ? `第 ${record.pity5} 抽出金` : record.pity4 ? `第 ${record.pity4} 抽四星` : '—'}${record.upCost ? `<small class="up-cost-detail">UP 共投入 ${number(record.upCost)} 抽<br>获得时累计第 ${number(record.totalPulls || record.seq)} 抽</small>` : ''}</td><td><span class="result-badge ${badgeClass}">${badge}</span></td><td>${dateTime(record.time)}</td></tr>`;
    }).join('');
    $('#history-empty').classList.toggle('hidden', history.records.length > 0);
    $('.history-table').classList.toggle('hidden', history.records.length === 0);
    $('#history-more').classList.toggle('hidden', !history.hasMore);
    $('#history-showing').textContent = history.records.length ? `已显示 ${history.records.length} 条` : '暂无匹配记录';
  }

  async function loadHistory(reset = true) {
    if (history.loading) return;
    history.loading = true;
    if (reset) {
      history.before = null;
      history.records = [];
      history.hasMore = false;
    } else {
      history.before = history.nextBefore;
    }
    try {
      const response = await fetchWishes({ bannerId: history.banner, rarity: history.rarity, query: history.query, before: history.before, limit: 100 });
      history.records.push(...response.records);
      history.hasMore = response.hasMore;
      history.nextBefore = response.nextBefore;
      renderHistoryRows();
    } catch (error) {
      console.error(error);
      toast('历史记录读取失败，请检查浏览器存储权限', true);
    } finally {
      history.loading = false;
    }
  }

  function renderHistory() {
    renderHistoryStats();
    refreshHistoryOptions();
    loadHistory(true);
  }

  async function exportHistory(format) {
    try {
      const wishes = await getAllWishes();
      if (!wishes.length) {
        toast('还没有可导出的祈愿记录');
        return;
      }
      wishes.sort((a, b) => a.seq - b.seq);
      const exportedWishes = wishes.map(record => ({ ...record, name: ITEMS.get(record.itemId)?.name || record.name }));
      const date = new Date().toISOString().slice(0, 10);
      if (format === 'json') {
        const state = getState();
        downloadBlob(JSON.stringify({ app: '星轨祈愿', dataVersion: DATA_VERSION, exportedAt: new Date().toISOString(), lifetimeStats: state.stats, inventory: state.inventory, wishes: exportedWishes }, null, 2), 'application/json;charset=utf-8', `星轨祈愿记录-${date}.json`);
      } else {
        const rows = [['序号', '时间', '物品', '类型', '星级', '卡池', '卡池类型', '五星保底抽数', '四星保底抽数', '获得时累计总抽数', 'UP角色实际投入抽数', '是否UP', '是否捕获明光', '机制']];
        for (const record of exportedWishes) rows.push([record.seq, record.time, record.name, record.kind === 'character' ? '角色' : '武器', record.rarity, record.bannerName, record.poolType, record.pity5 || '', record.pity4 || '', record.totalPulls || record.seq, record.upCost || '', record.isUp ? '是' : '否', record.isRadiance ? '是' : '否', mechanicLabel(record)]);
        const csv = '﻿' + rows.map(row => row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(',')).join('\r\n');
        downloadBlob(csv, 'text/csv;charset=utf-8', `星轨祈愿记录-${date}.csv`);
      }
      toast(`已导出 ${wishes.length} 条记录`);
    } catch (error) {
      console.error(error);
      toast('导出失败，请稍后重试', true);
    }
  }

  $('#collection-kind').addEventListener('click', event => {
    const button = event.target.closest('[data-kind]');
    if (!button) return;
    collection.kind = button.dataset.kind;
    $('#collection-kind').querySelectorAll('button').forEach(entry => entry.classList.toggle('active', entry === button));
    renderCollection();
  });
  $('#collection-search').addEventListener('input', event => { collection.query = event.target.value.trim().toLocaleLowerCase('zh-CN'); renderCollection(); });
  $('#collection-element').addEventListener('change', event => { collection.element = event.target.value; renderCollection(); });
  $('#collection-rarity').addEventListener('change', event => { collection.rarity = event.target.value; renderCollection(); });
  $('#collection-owned').addEventListener('change', event => { collection.owned = event.target.checked; renderCollection(); });
  $('#history-search').addEventListener('input', event => { history.query = event.target.value; loadHistory(true); });
  $('#history-banner').addEventListener('change', event => { history.banner = event.target.value; loadHistory(true); });
  $('#history-rarity').addEventListener('change', event => { history.rarity = event.target.value; loadHistory(true); });
  $('#history-more').addEventListener('click', () => loadHistory(false));
  $('#export-json').addEventListener('click', () => exportHistory('json'));
  $('#export-csv').addEventListener('click', () => exportHistory('csv'));
  $('#clear-history').addEventListener('click', () => {
    confirm('清空祈愿明细？', '这会删除全部祈愿明细，但保留生涯统计、图鉴、卡池配置与保底进度。此操作无法撤销。', async () => {
      await clearWishes();
      history.records = [];
      history.hasMore = false;
      renderHistoryRows();
      onHistoryCleared();
      toast('祈愿明细已清空，生涯统计与图鉴仍保留');
    });
  });

  return { renderCollection, renderHistory, renderHistoryStats, loadHistory, refreshHistoryOptions };
}
