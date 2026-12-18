# Compact Gemini · Gemini 紧凑布局

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE) [![Microsoft Edge Add-ons](https://img.shields.io/badge/Edge%20Add--ons-Install-blue)](https://microsoftedge.microsoft.com/addons/detail/lnekclhkahdfjcgafihplplfjdlbffdm)

Make `gemini.google.com` compact and terminal-like: smaller fonts, left-aligned content, a wider/taller composer, and configurable colors & UI language. A pure-CSS Edge / Chromium Manifest V3 extension with a small settings popup.

让 `gemini.google.com` 更紧凑、更接近终端阅读习惯：更小字号、内容左对齐、输入框更宽更高，并支持自定义颜色与中英文界面。Edge / Chromium Manifest V3 扩展，纯 CSS 注入 + 少量设置脚本。

---

## 简体中文

### 功能

- 正文与输入框字号可调（默认 14px，原版 17px）
- 行高可调（默认 0 = 最小行高，映射为 CSS `line-height: 1`）
- 取消 708px 居中窄栏：对话内容左对齐并铺满可用宽度，左留白可调（默认 12px）
- 段落/标题/列表/代码块间距统一可调（默认 10px，修正 Gemini 默认 40px 的大间距）
- 输入框拉宽到整行，最小/最大高度、圆角可调（默认最小 110px、最大 320px、圆角 0）
- 用户提问气泡紧凑化：对齐方式（左/右）、圆角（默认 0）可调
- 可选自定义颜色：用户气泡背景色、会话区域背景色（默认关闭，保留 Gemini 明/暗主题原色）
- 界面语言：跟随浏览器 / 简体中文 / English（扩展名称与描述也会随浏览器语言本地化）

### 安装（Edge）

**从商店安装**：打开 [Microsoft Edge 加载项商店页面](https://microsoftedge.microsoft.com/addons/detail/lnekclhkahdfjcgafihplplfjdlbffdm) 点击「获取」。

**从源码加载（开发版）**：

1. 打开 `edge://extensions`
2. 开启「开发人员模式」
3. 点击「加载解压缩的扩展」，选择包含 `manifest.json` 的本目录
4. 刷新 Gemini 标签页生效
5. （可选）点击地址栏右侧拼图图标 🧩，把扩展固定到工具栏

### 设置

点击工具栏上的扩展图标打开设置面板：

| 选项 | 默认值 | 说明 |
| --- | --- | --- |
| 启用 | 开启 | 总开关，关闭后立即恢复 Gemini 原始样式，不改动其他设置 |
| 正文字号 (px) | `14` | 正文和输入框字号 |
| 行高 | `0` | 默认 0 = 最小行高（映射为 CSS `line-height: 1`）；可填 1–2.2 |
| 字体族 | 留空 | 下拉候选由浏览器 API 动态读取当前系统已安装字体（非硬编码），支持输入增量过滤，也可手动输入任意字体；留空使用 Gemini 自带字体 |
| 内容左留白 (px) | `12` | 对话内容距左侧的留白 |
| 段落间距 (px) | `10` | 段落、标题、列表、代码块之间的间距（原版标题/代码块前为 40px） |
| 输入框最小高度 (px) | `110` | 输入框默认高度 |
| 输入框最大高度 (px) | `320` | 长文本自动增高上限，超出后内部滚动 |
| 输入框圆角 (px) | `0` | 填 `9999` 可恢复胶囊形 |
| 用户气泡对齐 | 左对齐 | 左对齐 / 右对齐 |
| 用户气泡圆角 (px) | `0` | 原版为 40px |
| 用户气泡背景色 | 关闭 | 勾选后用取色器自选颜色 |
| 会话背景色 | 关闭 | 勾选后修改整个会话区域背景 |
| 界面语言 | 跟随浏览器 | 跟随浏览器 / 简体中文 / English |

设置修改后立即生效（已打开的 Gemini 标签页无需刷新），保存在扩展本地存储中；「恢复默认」可一键还原。

如果偶尔点击工具栏图标没有弹出设置面板，可在 `edge://extensions` 的扩展详情里点「扩展选项」，或在扩展图标右键菜单里打开设置页（普通标签页形式），效果相同。

### 说明

- 同时兼容 Gemini 新版 UI 与旧版 Angular UI（例如 Brave 中仍会返回旧版界面）；选择器基于公开属性与稳定语义 class，如 Google 大改 DOM 可能需要更新选择器。
- 不修改页面 DOM、不发网络请求；申请 `storage` 权限本地保存设置，`fontSettings` 权限仅用于读取系统字体列表填充字体下拉框（不会修改浏览器字体设置）。
- 图标为自绘「GC」标志（G 在左上、C 在右下），不使用 Google 标志。
- 准备发布到 Microsoft Edge 加载项：步骤见 [`docs/PUBLISHING.md`](docs/PUBLISHING.md)，商店文案见 [`store-assets/listing.md`](store-assets/listing.md)，Logo/截图在 `store-assets/`；运行 `./scripts/package.sh` 生成上传用 zip。
- 首次上架后在 GitHub 配置 `EDGE_PRODUCT_ID` / `EDGE_CLIENT_ID` / `EDGE_API_KEY` Secrets，推送 `v*` tag 即可由 GitHub Actions 自动上传并提交 Edge 新版本认证（见 [`docs/PUBLISHING.md`](docs/PUBLISHING.md) 第 8 节）。
- 也可直接修改 `gemini-compact.css` 顶部的 CSS 变量作为默认值。

### 目录结构

```
gemini-compact.css   # 注入的样式（默认值 + 布局规则）
content.js           # 读取设置并实时覆盖 CSS 变量
popup.html/css/js    # 设置面板（中英文）
manifest.json        # Manifest V3
_locales/            # 扩展名称/描述的中英文本地化
icons/               # 16/32/48/128 图标（GC）
store-assets/        # Edge 商店素材：300px Logo、1280×800 截图、中英文商店文案
docs/PUBLISHING.md   # Edge 加载项发布步骤
scripts/             # 图标生成与打包脚本
PRIVACY.md           # 隐私政策（中英文）
```

---

## English

### Features

- Master **Enabled** switch at the top of the popup: temporarily turn off all extension styling to compare with the original page, without touching other settings
- Adjustable body & composer font size (default 14px, original 17px)
- Adjustable line height (default 0 = minimum line height, mapped to CSS `line-height: 1`)
- Removes the centered 708px column: conversation is left-aligned and fills available width, with configurable left padding (default 12px)
- Uniform configurable spacing between paragraphs, headings, lists, and code blocks (default 10px, fixes Gemini's 40px gaps)
- Full-width composer with configurable min/max height and border radius (defaults: min 110px, max 320px, radius 0)
- Compact user prompt bubble: alignment (left/right) and radius (default 0) are configurable
- Optional custom colors: user bubble background and conversation background (off by default so Gemini light/dark theme colors are preserved)
- UI language: Browser default / 简体中文 / English (extension name & description are localized via `_locales`)

### Install (Edge)

**From the store**: open the [Microsoft Edge Add-ons listing](https://microsoftedge.microsoft.com/addons/detail/lnekclhkahdfjcgafihplplfjdlbffdm) and click **Get**.

**Load from source (development build)**:

1. Open `edge://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked** and select this folder (the one containing `manifest.json`)
4. Reload the Gemini tab
5. (Optional) Pin the extension from the puzzle icon 🧩 in the toolbar

### Settings

Click the extension icon in the toolbar to open the popup:

| Option | Default | Description |
| --- | --- | --- |
| Enabled | On | Master switch: immediately restore Gemini's original styles while keeping all other settings |
| Font size (px) | `14` | Body & composer font size |
| Line height | `0` | Default 0 = minimum line height (maps to CSS `line-height: 1`); accepts 1–2.2 |
| Font family | empty | Dropdown is populated dynamically from installed system fonts via browser API (not hardcoded), with incremental filtering; free text is also accepted. Empty = Gemini default font |
| Content left padding (px) | `12` | Gap between conversation content and the left edge |
| Block spacing (px) | `10` | Spacing between paragraphs, headings, lists and code blocks (original 40px before headings/code) |
| Composer min height (px) | `110` | Default composer height |
| Composer max height (px) | `320` | Growth limit for long input, scrolls internally beyond it |
| Composer radius (px) | `0` | Use `9999` for the original pill shape |
| User bubble alignment | Left | Left / Right |
| User bubble radius (px) | `0` | Original was 40px |
| User bubble background | Off | Enable and pick any color |
| Chat background | Off | Enable and pick any color for the conversation area |
| Language | Browser default | Browser default / 简体中文 / English |

Changes apply instantly to open Gemini tabs and are stored in extension local storage. Click **Reset** to restore defaults.

If the toolbar popup occasionally does not appear, open the settings via **Extension options** on `edge://extensions` or the extension icon's right-click menu; it opens the same settings page in a normal tab.

### Notes

- Supports both the new Gemini UI and the legacy Angular UI (still served in Brave and some sessions). Selectors rely on public attributes and semantic classes; updates may be needed if Google changes the DOM again.
- Does not modify page DOM or make network requests. `storage` persists settings locally; `fontSettings` is used only to read installed font names for the font picker (never modifies browser font settings).
- The icon is a custom "GC" mark (G top-left, C bottom-right), not a Google logo.
- Publishing to Microsoft Edge Add-ons: see [`docs/PUBLISHING.md`](docs/PUBLISHING.md); store copy is in [`store-assets/listing.md`](store-assets/listing.md); logo/screenshot are in `store-assets/`; run `./scripts/package.sh` to build the upload zip.
- After the first manual listing, add `EDGE_PRODUCT_ID` / `EDGE_CLIENT_ID` / `EDGE_API_KEY` GitHub Secrets; pushing a `v*` tag makes GitHub Actions upload and submit new versions automatically (see section 8 of [`docs/PUBLISHING.md`](docs/PUBLISHING.md)).
- You can also edit the CSS variables at the top of `gemini-compact.css` to change built-in defaults.

### Project layout

```
gemini-compact.css   # Injected styles (defaults + layout rules)
content.js           # Reads settings and overrides CSS variables live
popup.html/css/js    # Settings popup (Chinese & English)
manifest.json        # Manifest V3
_locales/            # Localized extension name/description
icons/               # 16/32/48/128 icons (GC)
store-assets/        # Edge store assets: 300px logo, 1280×800 screenshot, listing copy
docs/PUBLISHING.md   # Edge Add-ons submission guide
scripts/             # Icon generator & packaging script
PRIVACY.md           # Privacy policy (EN/ZH)
```

---

## License

[MIT](LICENSE)
