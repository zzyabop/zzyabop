import { CHARACTERS, WEAPONS, ITEMS } from './data.js';
import { characterWishTitle } from './banners.js';

const clone = value => JSON.parse(JSON.stringify(value));
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const icon = name => `<svg><use href="#i-${name}"/></svg>`;

export function createEditor({ getBanner, onSave, onRestore, toast }) {
  const dialog = document.querySelector('#editor-dialog');
  const nameInput = document.querySelector('#editor-name');
  const searchInput = document.querySelector('#editor-search');
  const sectionsRoot = document.querySelector('#editor-sections');
  const targetWrap = document.querySelector('#editor-target-wrap');
  const targetSelect = document.querySelector('#editor-target');
  const saveButton = document.querySelector('#editor-save');
  const kindFilter = document.querySelector('#editor-kind-filter');
  let draft = null;
  let originalId = null;
  let filterKind = 'all';

  function sectionDefinitions() {
    if (draft.type === 'character') return [
      { key: 'featured5', title: '五星 UP 角色', rarity: 5, kind: 'character', limit: 1 },
      { key: 'featured4', title: '四星陪跑角色', rarity: 4, kind: 'character', limit: 3 },
    ];
    if (draft.type === 'weapon') return [
      { key: 'featured5', title: '五星 UP 武器', rarity: 5, kind: 'weapon', limit: 2 },
      { key: 'featured4', title: '四星陪跑武器', rarity: 4, kind: 'weapon', limit: 5 },
    ];
    return [
      { key: 'fivePool', title: '混池五星清单', rarity: 5, kind: 'all', limit: Infinity },
      { key: 'fourPool', title: '混池四星清单', rarity: 4, kind: 'all', limit: Infinity },
    ];
  }

  function validate() {
    if (!draft) return { valid: false, message: '' };
    if (!nameInput.value.trim()) return { valid: false, message: '请填写卡池名称' };
    if (draft.type === 'character') {
      if (draft.featured5.length !== 1) return { valid: false, message: '需要选择 1 名五星角色' };
      if (draft.featured4.length !== 3) return { valid: false, message: `还需选择 ${3 - draft.featured4.length} 名四星角色` };
    } else if (draft.type === 'weapon') {
      if (draft.featured5.length !== 2) return { valid: false, message: '需要选择 2 把五星武器' };
      if (draft.featured4.length !== 5) return { valid: false, message: `还需选择 ${5 - draft.featured4.length} 把四星武器` };
      if (!draft.featured5.includes(draft.target)) return { valid: false, message: '请选择有效的定轨武器' };
    } else {
      if (draft.fivePool.length < 2) return { valid: false, message: '混池至少需要 2 个五星物品' };
      if (!draft.fourPool.length) return { valid: false, message: '混池至少需要 1 个四星物品' };
      if (!draft.fivePool.includes(draft.target)) return { valid: false, message: '请选择一个五星定轨目标' };
      const kind = ITEMS.get(draft.target)?.kind;
      const alternatives = draft.fivePool.filter(id => id !== draft.target && ITEMS.get(id)?.kind === kind);
      if (!alternatives.length) return { valid: false, message: `定轨${kind === 'character' ? '角色' : '武器'}时，清单还需有另1个同类型五星` };
    }
    return { valid: true, message: '配置有效，可以保存' };
  }

  function renderTarget() {
    const available = draft.type === 'chronicled' ? draft.fivePool : draft.featured5;
    targetWrap.classList.toggle('hidden', draft.type === 'character');
    if (draft.type === 'character') return;
    if (!available.includes(draft.target)) draft.target = available[0] || '';
    targetSelect.innerHTML = available.map(id => {
      const item = ITEMS.get(id);
      return `<option value="${id}" ${id === draft.target ? 'selected' : ''}>${item.kind === 'character' ? '角色' : '武器'} · ${escapeHtml(item.name)}</option>`;
    }).join('');
  }

  function render() {
    if (!draft) return;
    const scrollPositions = new Map([...sectionsRoot.querySelectorAll('[data-grid-key]')].map(grid => [grid.dataset.gridKey, grid.scrollTop]));
    nameInput.value = draft.name;
    document.querySelector('#editor-requirement').textContent = draft.type === 'character'
      ? `当前「${characterWishTitle(draft.featured5[0])}」· ${ITEMS.get(draft.featured5[0])?.name || '未选择'}｜任选 1 名五星 UP + 3 名四星陪跑`
      : draft.type === 'weapon'
        ? '2 把五星 + 5 把四星，遵循武器活动祈愿规则'
        : '自由组合角色与武器，五星按定轨类型产出';
    kindFilter.classList.toggle('hidden', draft.type !== 'chronicled');
    renderTarget();
    const query = searchInput.value.trim().toLocaleLowerCase('zh-CN');

    sectionsRoot.innerHTML = sectionDefinitions().map(section => {
      const selected = draft[section.key];
      const source = section.kind === 'character' ? CHARACTERS : section.kind === 'weapon' ? WEAPONS : [...CHARACTERS, ...WEAPONS];
      const items = source.filter(item => item.rarity === section.rarity)
        .filter(item => filterKind === 'all' || item.kind === filterKind)
        .filter(item => !query || item.name.toLocaleLowerCase('zh-CN').includes(query));
      const cards = items.map(item => {
        const isSelected = selected.includes(item.id);
        return `<button type="button" class="picker-item rarity-${item.rarity} ${item.kind} ${isSelected ? 'selected' : ''}" data-editor-section="${section.key}" data-item-id="${item.id}" title="${escapeHtml(item.name)}">
          <span class="picker-check">${icon('check')}</span><img src="${item.icon}" alt="" loading="lazy"><strong>${escapeHtml(item.name)}</strong>
        </button>`;
      }).join('');
      return `<section class="editor-section"><div class="editor-section-heading"><h3>${section.title}</h3><span>已选 ${selected.length}${Number.isFinite(section.limit) ? ` / ${section.limit}` : ''} · 当前显示 ${items.length}</span></div>
        <div class="item-picker-grid" data-grid-key="${section.key}">${cards || '<div class="empty-state">没有匹配的物品</div>'}</div></section>`;
    }).join('');
    for (const grid of sectionsRoot.querySelectorAll('[data-grid-key]')) grid.scrollTop = scrollPositions.get(grid.dataset.gridKey) || 0;
    const validation = validate();
    document.querySelector('#editor-validation').textContent = validation.message;
    saveButton.disabled = !validation.valid;
  }

  function open(id) {
    const banner = getBanner(id);
    if (!banner || banner.type === 'standard') return;
    originalId = id;
    draft = clone(banner);
    filterKind = 'all';
    searchInput.value = '';
    kindFilter.querySelectorAll('button').forEach(button => button.classList.toggle('active', button.dataset.filterKind === 'all'));
    render();
    dialog.showModal();
  }

  sectionsRoot.addEventListener('click', event => {
    const button = event.target.closest('[data-editor-section]');
    if (!button || !draft) return;
    const section = sectionDefinitions().find(entry => entry.key === button.dataset.editorSection);
    const list = draft[section.key];
    const id = button.dataset.itemId;
    const index = list.indexOf(id);
    if (index >= 0) {
      list.splice(index, 1);
    } else if (section.limit === 1) {
      draft[section.key] = [id];
    } else if (list.length >= section.limit) {
      toast(`「${section.title}」最多选择 ${section.limit} 项`);
      return;
    } else {
      list.push(id);
    }
    render();
  });

  searchInput.addEventListener('input', render);
  nameInput.addEventListener('input', () => {
    if (draft) draft.name = nameInput.value;
    const validation = validate();
    document.querySelector('#editor-validation').textContent = validation.message;
    saveButton.disabled = !validation.valid;
  });
  targetSelect.addEventListener('change', () => {
    if (draft) draft.target = targetSelect.value;
    render();
  });
  kindFilter.addEventListener('click', event => {
    const button = event.target.closest('[data-filter-kind]');
    if (!button) return;
    filterKind = button.dataset.filterKind;
    kindFilter.querySelectorAll('button').forEach(entry => entry.classList.toggle('active', entry === button));
    render();
  });
  saveButton.addEventListener('click', () => {
    const validation = validate();
    if (!validation.valid) {
      toast(validation.message, true);
      return;
    }
    draft.name = nameInput.value.trim();
    draft.title = draft.type === 'character' ? characterWishTitle(draft.featured5[0]) : draft.name;
    const target = ITEMS.get(draft.target || draft.featured5?.[0]);
    draft.subtitle = draft.type === 'weapon' ? '五星武器概率提升' : target?.name || '自定义祈愿';
    onSave(originalId, clone(draft));
    dialog.close();
  });
  document.querySelector('#editor-reset').addEventListener('click', () => {
    if (!originalId) return;
    draft = clone(onRestore(originalId));
    searchInput.value = '';
    render();
    toast('已载入默认配置，点击保存后生效');
  });

  return { open, render };
}
