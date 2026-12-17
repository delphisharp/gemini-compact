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
