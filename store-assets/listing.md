# Edge Add-ons Store Listing Copy / 商店文案

## English

**Name**: Compact Gemini

**Short description (≤132 chars)**:
Make Gemini compact: smaller fonts, left-aligned content, taller composer, custom colors, Chinese/English UI.

**Detailed description**:

Compact Gemini makes the Gemini web app denser and closer to a terminal-style reading layout.

Features:
- Master Enabled switch in the popup to temporarily turn the extension off and compare with the original layout
- Adjustable font size (default 14px) and line height (default 0 = tightest)
- Removes the centered narrow column: content is left-aligned and fills the available width, with adjustable left padding (default 12px)
- Uniform adjustable spacing between paragraphs, headings, lists and code blocks (default 10px)
- Full-width composer with adjustable min/max height (default 110px / 320px) and border radius (default 0)
- User prompt bubbles: adjustable left/right alignment and border radius (default 0), optional custom background color
- Optional custom background color for the whole conversation area
- Font family picker populated dynamically from installed system fonts (with incremental filtering)
- Interface language: Browser default / 简体中文 / English
- Changes apply instantly to open Gemini tabs and are saved locally
- One-click Reset to defaults

Privacy:
- No data collection, no analytics, no network requests, no remote code
- Settings are stored locally in the browser
- Only applies on the Gemini web app

Permissions:
- storage: save your display preferences locally
- fontSettings: only read the installed system font list for the font picker (does not modify browser font settings)

**Permissions**:
- storage: save your display preferences locally
- fontSettings: only read the installed system font list for the font picker (does not modify browser font settings)

**Category**: Productivity

**Search keywords**: gemini, compact, font size, line height, theme, background color, layout, productivity

---

## 简体中文

**名称**：Gemini 紧凑布局 (Compact Gemini)

**简短描述（≤132 字符）**：
缩小 Gemini 字号、内容左对齐、放大输入框，可自定义颜色与中英文界面。

**详细描述**：

让 Gemini 网页更紧凑、更接近终端阅读习惯。

功能：
- 设置面板顶部「启用」总开关：临时关闭插件效果，方便与原版对比
- 正文字号（默认 14）与行高可调
- 取消居中窄栏：对话内容左对齐并铺满可用宽度，左留白可调（默认 12px）
- 段落、标题、列表、代码块之间的间距统一可调（默认 10px）
- 输入框拉宽到整行，最小/最大高度（默认 110px / 320px）与圆角可调
- 用户提问气泡：左/右对齐、圆角可调，可选自定义背景色
- 可选自定义整个会话区域背景色
- 字体族下拉候选动态读取系统已安装字体，支持输入增量筛选
- 界面语言：跟随浏览器 / 简体中文 / English
- 修改立即生效于已打开的 Gemini 标签页，并在本地保存
- 一键恢复默认

隐私：
- 不收集数据、无统计、无网络请求、无远程代码
- 设置仅保存在浏览器本地存储中
- 仅在 Gemini 网页上生效

权限说明：
- storage：仅用于本地保存显示偏好设置
- fontSettings：仅用于读取系统已安装字体列表以填充字体下拉候选（不会修改浏览器字体设置）

**权限说明**：
- storage：仅用于本地保存显示偏好设置
- fontSettings：仅用于读取系统已安装字体列表以填充字体下拉候选（不会修改浏览器字体设置）

**分类**：效率 (Productivity)

**搜索关键词**：gemini, 紧凑, 字号, 行高, 主题, 背景色, 布局, 效率

---

## Assets / 素材清单

| Asset | File | Notes |
| --- | --- | --- |
| Store logo 300×300 PNG | `store-assets/logo-300.png` | G top-left, C bottom-right |
| Screenshot 1280×800 PNG | `store-assets/screenshot-1280x800.png` | Clean Gemini page, sidebar hidden |
| Package zip | `dist/gemini-compact-v1.2.6.zip` | Built by `./scripts/package.sh` |
| Privacy policy URL | `https://github.com/delphisharp/gemini-compact/blob/main/PRIVACY.md` | |
