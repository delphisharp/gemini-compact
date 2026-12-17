# Privacy Policy · 隐私政策

**Compact Gemini / Gemini 紧凑布局** — Last updated / 更新日期：2026-01-01

## English

Compact Gemini does **not** collect, store, transmit, sell, or share any personal data.

- **No data collection**: The extension does not read, copy, or upload page content, messages, or browsing history.
- **No network requests**: It contains no analytics, ads, trackers, or remote code, and makes no requests to any server.
- **Local settings only**: Your preferences (font size, colors, language, etc.) are saved locally in the browser via `chrome.storage.local` and never leave your device.
- **Host access**: The content script only matches `https://gemini.google.com/*` to inject CSS and apply your local display settings.
- **Permissions**: `storage` remembers your settings locally. `fontSettings` is only used to read the list of installed system font names (via `chrome.fontSettings.getFontList()`) so the font picker can show your real system fonts; the extension never modifies browser font settings and never sends this list anywhere.

If you have questions, please open an issue at
<https://github.com/delphisharp/gemini-compact/issues>.

## 简体中文

Gemini 紧凑布局**不会**收集、存储、传输、出售或共享任何个人数据。

- **不收集数据**：扩展不会读取、复制或上传页面内容、聊天记录或浏览历史。
- **不发起网络请求**：不包含统计、广告、追踪或远程代码，不会向任何服务器发送请求。
- **设置仅存本地**：字号、颜色、语言等偏好通过 `chrome.storage.local` 保存在浏览器本地，不会离开你的设备。
- **站点权限**：内容脚本仅匹配 `https://gemini.google.com/*`，用于注入 CSS 并应用本地显示设置。
- **权限说明**：`storage` 仅用于本地保存设置；`fontSettings` 仅用于调用 `chrome.fontSettings.getFontList()` 读取系统已安装字体名称，填充字体下拉候选，不会修改浏览器字体设置，也不会上传该列表。

如有问题，请在 <https://github.com/delphisharp/gemini-compact/issues> 提交 issue。
