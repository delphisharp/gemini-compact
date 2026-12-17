const SETTINGS_VERSION = 2;

const DEFAULTS = {
  enabled: true,
  font_size: '14',
  line_height: '0',
  content_pad_left: '12',
  block_gap: '10',
  input_min_height: '110',
  input_max_height: '320',
  input_radius: '0',
  user_align: 'flex-start',
  bubble_radius: '0',
  font_family: '',
  bubble_bg_enabled: false,
  bubble_bg: '#f2f0f0',
  chat_bg_enabled: false,
  chat_bg: '#faf9f9',
  language: 'auto'
};

const FIELDS = [
  'font_size', 'line_height', 'content_pad_left', 'block_gap',
  'input_min_height', 'input_max_height', 'input_radius',
  'user_align', 'bubble_radius', 'font_family',
  'language'
];

const CHECKBOXES = ['enabled', 'bubble_bg_enabled', 'chat_bg_enabled'];
const COLORS = ['bubble_bg', 'chat_bg'];

const I18N = {
  zh: {
    title: 'Gemini 紧凑布局',
    reset: '恢复默认',
    enableLabel: '启用',
    language: '界面语言',
    langAuto: '跟随浏览器',
    langZh: '简体中文',
    langEn: 'English',
    fontSize: '正文字号 (px)',
    lineHeight: '行高',
    fontFamily: '字体族',
    fontFamilyPlaceholder: '留空 = Gemini 默认字体',
    fontToggleLabel: '展开/收起字体列表',
    fontLoading: '正在读取系统字体…',
    fontNoMatch: '没有匹配的字体，可直接输入',
    fontUnavailable: '无法读取系统字体列表：请在 edge://extensions 刷新扩展后再试，仍可直接输入字体名',
    contentPadLeft: '内容左留白 (px)',
    blockGap: '段落间距 (px)',
    inputMinHeight: '输入框最小高度 (px)',
    inputMaxHeight: '输入框最大高度 (px)',
    inputRadius: '输入框圆角 (px)',
    userAlign: '用户气泡对齐',
    alignLeft: '左对齐',
    alignRight: '右对齐',
    bubbleRadius: '用户气泡圆角 (px)',
    bubbleBg: '用户气泡背景色',
    chatBg: '会话背景色',
    footer: '修改后立即生效，已打开的 Gemini 标签页无需刷新。'
  },
  en: {
    title: 'Compact Gemini',
    reset: 'Reset',
    enableLabel: 'Enabled',
    language: 'Language',
    langAuto: 'Browser default',
    langZh: '简体中文',
    langEn: 'English',
    fontSize: 'Font size (px)',
    lineHeight: 'Line height',
    fontFamily: 'Font family',
    fontFamilyPlaceholder: 'Empty = Gemini default font',
    fontToggleLabel: 'Show or hide font list',
    fontLoading: 'Loading system fonts…',
    fontNoMatch: 'No matching font — you can type any name',
    fontUnavailable: 'Cannot read system fonts: reload the extension on edge://extensions and try again. You can still type any font name.',
    contentPadLeft: 'Content left padding (px)',
    blockGap: 'Block spacing (px)',
    inputMinHeight: 'Composer min height (px)',
    inputMaxHeight: 'Composer max height (px)',
    inputRadius: 'Composer radius (px)',
    userAlign: 'User bubble alignment',
    alignLeft: 'Left',
    alignRight: 'Right',
    bubbleRadius: 'Bubble radius (px)',
    bubbleBg: 'User bubble background',
    chatBg: 'Chat background',
    footer: 'Changes apply instantly to open Gemini tabs; no reload needed.'
  }
};

function browserLang() {
  try {
    const ui = (chrome.i18n.getUILanguage() || 'en').toLowerCase();
    return ui.startsWith('zh') ? 'zh' : 'en';
  } catch (e) {
    return 'zh';
  }
}

function resolveLang(lang) {
  if (lang === 'zh' || lang === 'en') return lang;
  return browserLang();
}

function tr(key) {
  const lang = document.documentElement.lang === 'en' ? 'en' : 'zh';
  return (I18N[lang] && I18N[lang][key]) || key;
}

function applyLang(langSetting) {
  const lang = resolveLang(langSetting);
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
  });
  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const key = el.getAttribute('data-i18n-title');
    if (dict[key] !== undefined) el.setAttribute('title', dict[key]);
  });
  // 菜单若正在显示，同步刷新其中的空状态文案
  const menu = document.getElementById('font-menu');
  if (menu && !menu.hidden) renderFontMenu(lastFilter);
}

function updateColorInputs() {
  for (const key of COLORS) {
    const cb = document.getElementById(key + '_enabled');
    const input = document.getElementById(key);
    if (!cb || !input) continue;
    input.disabled = !cb.checked;
  }
  const master = document.getElementById('enabled');
  if (master) document.body.classList.toggle('off', !master.checked);
}

function fill(values) {
  for (const key of FIELDS) {
    const el = document.getElementById(key);
    if (!el) continue;
    const v = values[key] === undefined || values[key] === null ? DEFAULTS[key] : values[key];
    el.value = v;
  }
  for (const key of CHECKBOXES) {
    const el = document.getElementById(key);
    if (el) el.checked = Boolean(values[key]);
  }
  for (const key of COLORS) {
    const el = document.getElementById(key);
    if (el) el.value = /^#[0-9a-fA-F]{6}$/.test(values[key] || '') ? values[key] : DEFAULTS[key];
  }
  updateColorInputs();
  applyLang(values.language);
}

function readForm() {
  const out = { version: SETTINGS_VERSION };
  for (const key of FIELDS) {
    const el = document.getElementById(key);
    if (!el) continue;
    out[key] = String(el.value).trim();
  }
  for (const key of CHECKBOXES) {
    const el = document.getElementById(key);
    if (el) out[key] = Boolean(el.checked);
  }
  for (const key of COLORS) {
    const el = document.getElementById(key);
    if (el) out[key] = el.value;
  }
  return out;
}

let saveTimer = null;
function saveSoon() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    chrome.storage.local.set({ geminiCompact: readForm() });
  }, 120);
}

/* ---------------- 字体族：动态系统字体下拉（可输入过滤） ---------------- */

let systemFonts = [];
let fontLoadState = 'loading'; // loading | ready | unavailable
let lastFilter = null;
let activeFontIndex = -1;

function openFontMenu(filter) {
  const menu = document.getElementById('font-menu');
  const input = document.getElementById('font_family');
  if (!menu || !input) return;
  lastFilter = filter;
  activeFontIndex = -1;
  renderFontMenu(filter);
  menu.hidden = false;
  input.setAttribute('aria-expanded', 'true');
}

function closeFontMenu() {
  const menu = document.getElementById('font-menu');
  const input = document.getElementById('font_family');
  if (!menu || !input) return;
  menu.hidden = true;
  input.setAttribute('aria-expanded', 'false');
  activeFontIndex = -1;
}

function selectFont(name) {
  const input = document.getElementById('font_family');
  if (!input) return;
  input.value = name;
  closeFontMenu();
  saveSoon();
}

function renderFontMenu(filter) {
  const menu = document.getElementById('font-menu');
  const input = document.getElementById('font_family');
  if (!menu || !input) return;
  menu.textContent = '';

  if (fontLoadState !== 'ready') {
    const empty = document.createElement('div');
    empty.className = 'combo-empty';
    empty.textContent = tr(fontLoadState === 'unavailable' ? 'fontUnavailable' : 'fontLoading');
    menu.appendChild(empty);
    return;
  }

  const q = filter === null || filter === undefined ? '' : String(filter).trim().toLowerCase();
  const matches = q ? systemFonts.filter((f) => f.search.includes(q)) : systemFonts;

  if (!matches.length) {
    const empty = document.createElement('div');
    empty.className = 'combo-empty';
    empty.textContent = tr('fontNoMatch');
    menu.appendChild(empty);
    return;
  }

  const current = input.value.trim();
  const frag = document.createDocumentFragment();
  for (const font of matches) {
    const item = document.createElement('div');
    item.className = 'combo-item' + (font.value === current ? ' selected' : '');
    item.setAttribute('role', 'option');
    item.textContent = font.value;
    if (font.label && font.label !== font.value) {
      const alias = document.createElement('span');
      alias.className = 'combo-item-alias';
      alias.textContent = font.label;
      item.appendChild(alias);
    }
    item.title = font.label && font.label !== font.value ? font.value + ' · ' + font.label : font.value;
    item.dataset.value = font.value;
    item.addEventListener('mousedown', (e) => {
      e.preventDefault();
      selectFont(font.value);
    });
    frag.appendChild(item);
  }
  menu.appendChild(frag);
}

function setActiveFontItem(index) {
  const menu = document.getElementById('font-menu');
  if (!menu) return;
  const items = [...menu.querySelectorAll('.combo-item')];
  if (!items.length) return;
  activeFontIndex = (index + items.length) % items.length;
  items.forEach((el, i) => el.classList.toggle('active', i === activeFontIndex));
  items[activeFontIndex].scrollIntoView({ block: 'nearest' });
}

function loadSystemFonts() {
  const done = (fonts) => {
    const seen = new Set();
    const list = [];
    for (const f of fonts || []) {
      const value = String((f && (f.fontId || f.displayName)) || '').trim();
      const label = String((f && (f.displayName || f.fontId)) || '').trim();
      if (!value || seen.has(value)) continue;
      seen.add(value);
      list.push({ value, label, search: (value + ' ' + label).toLowerCase() });
    }
    list.sort((a, b) => a.value.localeCompare(b.value, undefined, { sensitivity: 'base' }));
    systemFonts = list;
    fontLoadState = list.length ? 'ready' : 'unavailable';
    const menu = document.getElementById('font-menu');
    if (menu && !menu.hidden) renderFontMenu(lastFilter);
  };
  const fail = () => {
    fontLoadState = 'unavailable';
    systemFonts = [];
    const menu = document.getElementById('font-menu');
    if (menu && !menu.hidden) renderFontMenu(lastFilter);
  };
  try {
    if (chrome.fontSettings && chrome.fontSettings.getFontList) {
      chrome.fontSettings.getFontList().then(done).catch(fail);
    } else {
      fail();
    }
  } catch (e) {
    fail();
  }
}

function initFontCombo() {
  const input = document.getElementById('font_family');
  const toggle = document.getElementById('font-toggle');
  const menu = document.getElementById('font-menu');
  const combo = document.getElementById('font-combo');
  if (!input || !toggle || !menu || !combo) return;

  input.addEventListener('focus', () => openFontMenu(null));
  input.addEventListener('click', () => {
    if (menu.hidden) openFontMenu(null);
  });
  input.addEventListener('input', () => openFontMenu(input.value));
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeFontMenu();
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (menu.hidden) openFontMenu(input.value.trim() ? input.value : null);
      setActiveFontItem(activeFontIndex + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (menu.hidden) openFontMenu(input.value.trim() ? input.value : null);
      setActiveFontItem(activeFontIndex - 1);
    } else if (e.key === 'Enter' && !menu.hidden && activeFontIndex >= 0) {
      e.preventDefault();
      const items = [...menu.querySelectorAll('.combo-item')];
      const item = items[activeFontIndex];
      if (item) selectFont(item.dataset.value);
    }
  });

  toggle.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (menu.hidden) {
      input.focus();
      openFontMenu(null);
    } else {
      closeFontMenu();
    }
  });

  document.addEventListener('mousedown', (e) => {
    if (menu.hidden) return;
    if (!combo.contains(e.target)) closeFontMenu();
  });

  combo.addEventListener('focusout', (e) => {
    if (menu.hidden) return;
    const next = e.relatedTarget;
    if (!next || !combo.contains(next)) closeFontMenu();
  });

  loadSystemFonts();
}

function init() {
  try {
    chrome.storage.local.get('geminiCompact', (res) => {
      const saved = res && res.geminiCompact;
      if (saved && saved.version === SETTINGS_VERSION) {
        fill(Object.assign({}, DEFAULTS, saved));
      } else {
        // 旧版本设置或首次使用：写入新的默认值
        // Old settings or first run: migrate to the new defaults
        fill(DEFAULTS);
        chrome.storage.local.set({ geminiCompact: Object.assign({ version: SETTINGS_VERSION }, DEFAULTS) });
      }
    });
  } catch (e) {
    fill(DEFAULTS);
  }

  for (const key of FIELDS) {
    const el = document.getElementById(key);
    if (!el) continue;
    const handler = () => {
      if (key === 'language') applyLang(el.value);
      saveSoon();
    };
    el.addEventListener('change', handler);
  }

  for (const key of CHECKBOXES) {
    const el = document.getElementById(key);
    if (!el) continue;
    el.addEventListener('change', () => {
      updateColorInputs();
      saveSoon();
    });
  }

  for (const key of COLORS) {
    const el = document.getElementById(key);
    if (!el) continue;
    el.addEventListener('input', saveSoon);
    el.addEventListener('change', saveSoon);
  }

  initFontCombo();

  document.getElementById('reset').addEventListener('click', () => {
    chrome.storage.local.remove('geminiCompact', () => {
      fill(DEFAULTS);
      chrome.storage.local.set({ geminiCompact: Object.assign({ version: SETTINGS_VERSION }, DEFAULTS) });
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
