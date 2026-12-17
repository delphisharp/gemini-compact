// Gemini 紧凑布局：读取用户设置并覆盖 CSS 变量
// Compact Gemini: read user settings and override CSS variables
(function () {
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

  const MAP = {
    font_size: { prop: '--g-font-size', unit: 'px' },
    line_height: { prop: '--g-line-height', unit: '' },
    content_pad_left: { prop: '--g-content-pad-left', unit: 'px' },
    block_gap: { prop: '--g-block-gap', unit: 'px' },
    input_min_height: { prop: '--g-input-min-height', unit: 'px' },
    input_max_height: { prop: '--g-input-max-height', unit: 'px' },
    input_radius: { prop: '--g-input-radius', unit: 'px' },
    user_align: { prop: '--g-user-query-align', unit: '' },
    bubble_radius: { prop: '--g-bubble-radius', unit: 'px' },
    font_family: { prop: '--g-font-family', unit: '' }
  };

  function apply(values) {
    const root = document.documentElement;
    if (!root) return;

    // 总开关：关闭时给 html 加 data-gc-off，所有布局规则失效
    // Master switch: when disabled, set data-gc-off on html so all layout rules stop applying
    const enabled = !(values.enabled === false || values.enabled === 'false');
    if (enabled) {
      root.removeAttribute('data-gc-off');
    } else {
      root.setAttribute('data-gc-off', '1');
    }

    for (const [key, def] of Object.entries(MAP)) {
      let v = values[key];
      if (v === undefined || v === null) v = DEFAULTS[key];
      v = String(v).trim();

      if (key === 'line_height') {
        // 0 = 最小行高（CSS line-height: 1，最紧凑且不重叠）
        // 0 = minimum line height (CSS line-height: 1, tightest without overlap)
        const num = Number(v);
        if (v === '' || isNaN(num) || num <= 1) {
          root.style.setProperty(def.prop, '1');
        } else {
          root.style.setProperty(def.prop, v);
        }
        continue;
      }

      if (v === '') {
        root.style.removeProperty(def.prop);
        continue;
      }
      if (def.unit && /^-?\d+(\.\d+)?$/.test(v)) v += def.unit;
      root.style.setProperty(def.prop, v);
    }

    // 可选颜色 / Optional colors
    if (values.bubble_bg_enabled) {
      root.style.setProperty('--g-bubble-bg', values.bubble_bg || DEFAULTS.bubble_bg);
      root.setAttribute('data-g-bubble-bg', '1');
    } else {
      root.style.removeProperty('--g-bubble-bg');
      root.removeAttribute('data-g-bubble-bg');
    }

    if (values.chat_bg_enabled) {
      root.style.setProperty('--g-chat-bg', values.chat_bg || DEFAULTS.chat_bg);
      root.setAttribute('data-g-chat-bg', '1');
    } else {
      root.style.removeProperty('--g-chat-bg');
      root.removeAttribute('data-g-chat-bg');
    }
  }

  function normalize(saved) {
    if (!saved || saved.version !== SETTINGS_VERSION) return {};
    return Object.assign({}, DEFAULTS, saved);
  }

  function load() {
    try {
      chrome.storage.local.get('geminiCompact', function (res) {
        apply(normalize(res && res.geminiCompact));
      });
    } catch (e) {
      // 扩展上下文失效时忽略
    }
  }

  load();

  try {
    chrome.storage.onChanged.addListener(function (changes, area) {
      if (area !== 'local' || !changes.geminiCompact) return;
      apply(normalize(changes.geminiCompact.newValue));
    });
  } catch (e) {
    // ignore
  }
})();
