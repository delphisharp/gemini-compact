# 发布到 Microsoft Edge 加载项商店 / Publish to Microsoft Edge Add-ons

发布是免费的，流程是：打包 → 注册 Partner Center → 创建提交 → 填写商店信息 → 提交认证。

## 1. 打包

在项目根目录运行：

```bash
./scripts/package.sh
```

会生成 `dist/gemini-compact-v<版本号>.zip`，压缩包根目录直接是 `manifest.json`（这是上传要求），不包含 `store-assets/`、`docs/`、`scripts/` 和 README。

上传前检查：

- `manifest.json` 的 `version` 已递增（目前 `1.2.6`）
- `icons/icon16/32/48/128.png` 和 `action.default_icon` 已配置
- `manifest.json` 中 `name` / `description` 使用 `__MSG_*__` 并通过 `_locales/en`、`_locales/zh_CN` 提供中英文

## 2. 注册开发者账号

1. 打开 <https://partner.microsoft.com/dashboard/microsoftedge/overview>
2. 使用 Microsoft 账号登录
3. 按提示注册为 **Edge 扩展开发人员**（免费，可能需要完成账号/邮箱验证）

## 3. 创建提交

1. 在 Partner Center 进入 **Microsoft Edge** → **Overview** → **New submission**（或 Extensions → Create new extension）
2. 上传第 1 步生成的 zip 包
3. 等待包校验通过（会检查 manifest、图标、权限等）

## 4. 填写商店信息（Store listing）

可直接复制 `store-assets/listing.md` 中的中英文文案。需要准备：

| 项目 | 素材 / 说明 |
| --- | --- |
| 扩展名称 | `Compact Gemini` / `Gemini 紧凑布局 (Compact Gemini)`（manifest 已按浏览器语言本地化） |
| 简短描述 | 见 `store-assets/listing.md`（控制在 132 字符内） |
| 详细描述 | 中英文各一份，见 `store-assets/listing.md` |
| 商店 Logo 300×300 | `store-assets/logo-300.png` |
| 截图（至少 1 张，1280×800） | `store-assets/screenshot-1280x800.png`（已在隐藏侧边栏的干净页面上生成，可自行替换） |
| 隐私政策 URL | 发布仓库后可用 `https://github.com/delphisharp/gemini-compact/blob/main/PRIVACY.md` |
| 支持/主页 URL | `https://github.com/delphisharp/gemini-compact` |
| 分类 | Productivity（效率） |
| 搜索关键词 | gemini, compact, font size, theme, layout, 紧凑, 字号 |
| 语言 | 添加 English 与 简体中文 两个语言版本 |

### 权限与合规声明（认证时会问）

- **Single purpose**：把 `gemini.google.com` 的页面样式调整为紧凑布局并保存显示偏好。
- **permissions 说明**：`storage` 用于在本地保存用户设置（字号、行高、颜色、语言等）；`fontSettings` 仅用于调用 `getFontList()` 读取系统已安装字体列表，供字体下拉候选使用，不修改浏览器字体设置。
- **Host permission 说明**：内容脚本仅匹配 `https://gemini.google.com/*`，用于注入 CSS 并应用设置。
- **Remote code**：未使用远程代码、eval 或外部脚本，全部资源随包提供。
- **Data collection**：不收集、不上传任何数据；设置仅存本地。隐私政策见 `PRIVACY.md`。

## 5. 测试说明（Notes for certification）

提交表单里可填写：

> No login or special account is required. After installing, open https://gemini.google.com (a conversation or a new chat), then click the extension icon to open the settings popup. Change font size, line height, input height/radius, alignment, or colors: changes apply immediately and persist after reloading the page. Reload the extension/page to verify persistence. The extension only injects CSS on gemini.google.com and stores settings locally.

中文版：

> 无需登录或特殊账号。安装后打开 https://gemini.google.com（任意对话或新对话），点击工具栏扩展图标打开设置面板。修改字号、行高、输入框高度/圆角、对齐方式或颜色后立即生效，刷新页面后设置仍保留。扩展仅在 gemini.google.com 注入 CSS，并在本地保存设置。

## 5.1 已发布记录（v1.2.5 已上架）

- 商店链接：<https://microsoftedge.microsoft.com/addons/detail/lnekclhkahdfjcgafihplplfjdlbffdm>
- Store ID：`0RDCKDWDJT7F`
- Product ID：`cdeae80f-896f-4b03-8c45-b7a36aade4e3`
- CRX ID：`lnekclhkahdfjcgafihplplfjdlbffdm`
- Public key（公开，不是 API 密钥）：

  ```text
  MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAkRUBxAZKyzvJETeE3tx6QFhU9rViIc2lmFDCNvPanmJNLXgQsVNvUOPi2MedpGeDKSx24eBp/2FwDNYWr5sqbHVaww/R7wZR+950GC+jLRhjVpF2S/9suyx3waCbvKjaMHRr8OhJE2tvk/zgVdz/hGhH3hfmQ1+kL23M6d5HxzIWqAdvkORqSSsL2zvSM/ruwXQVl35Ihf9Z/6ZUQUzyfxmGJunQh7dD3GHYAdo1PpJcgqupfRzpGDkwPTtaWMAZ7P4EjfGVjh7W/k6Ko9WkZhbVGBIyFIFw246crlbspCkOV/H/M6rupMNGciHKHy5ixGDV5NUvYLuIiw7Nbwt8EwIDAQAB
  ```

- 状态：v1.2.5 已通过审核并上架（Live）；v1.2.6 已于 2026-12-18 通过 GitHub Actions 自动上传并提交认证（In review）

以后配置 GitHub Actions 自动发布时，`EDGE_PRODUCT_ID` 直接填上面的 Product ID。仓库的 `.env`（本地、已忽略）与 `.env.example` 已记录上述公开标识；`EDGE_CLIENT_ID` / `EDGE_API_KEY` 只保存在本地 `.env` 和 GitHub Actions Secrets 中。

### 凭证分类与安全

- `EDGE_PRODUCT_ID`、`EDGE_STORE_ID`、`EDGE_CRX_ID` 都是**公开标识**：会出现在商店 URL、扩展页面或 Partner Center 地址里，放进仓库文档不会带来安全风险，别人拿到也不能调用发布 API。
- `EDGE_CLIENT_ID` 和 `EDGE_API_KEY` 属于**敏感凭证**，绝对不能提交到 GitHub；GitHub Actions 中放到仓库 Settings → Secrets and variables → Actions，本地脚本使用被 `.gitignore` 忽略的 `.env`（模板见 `.env.example`）。
- `EDGE_API_KEY` 约 72 天过期，请定期在 Partner Center 轮换并更新 Secret。


## 6. 提交审核与发布

1. 点击 **Publish** 提交认证
2. 认证通常需要几个工作日；如需补充材料会收到 Partner Center 邮件/站内通知
3. 通过后会获得类似 `https://microsoftedge.microsoft.com/addons/detail/<id>` 的商店链接
4. 可把徽章和链接补充到 GitHub README，并创建 GitHub Release 上传 zip 包

## 7. 更新版本

每次更新：修改代码 → 递增 `manifest.json` 的 `version` → 重新运行 `./scripts/package.sh` → Partner Center 选择 **Update** 上传新 zip → 填写更新说明 → 提交。

## 8. 用 GitHub Actions 自动发布后续版本

**可以，但只能自动发布「已上架扩展的更新」**：

- 首次创建商店条目、首次提交、修改商店元数据（名称、描述、截图等）仍必须在 Partner Center 手动完成。
- 扩展首次发布后，后续的「上传新版本 zip → 提交认证」可以通过 **Microsoft Edge Add-ons Update REST API（v1.1）** 全自动，认证仍由微软人工/自动审核（可能需要几个工作日）。

仓库已经内置工作流：`.github/workflows/publish-edge.yml`，在推送 `v*` tag 或手动 `workflow_dispatch` 时触发。

### 一次性配置

1. 首次在 Partner Center 发布扩展并等待上架
2. 在 Partner Center 的扩展概览页复制 **Product ID**（形如 `d34f98f5-...` 的 GUID）
3. 进入 **Microsoft Edge → Publish API**，如提示旧版界面先点 Enable，然后点 **Create API credentials**，得到 **Client ID** 和 **API key**
4. 在 GitHub 仓库打开 **Settings → Secrets and variables → Actions**，添加 3 个 Repository secrets：
   - `EDGE_PRODUCT_ID`：第 2 步的 Product ID
   - `EDGE_CLIENT_ID`：第 3 步的 Client ID
   - `EDGE_API_KEY`：第 3 步的 API key

> 注意：Edge 的 API key **约 72 天后过期**，Partner Center 会提前发邮件提醒；到期前在 Publish API 页重新生成（或轮换）并更新 GitHub secret，否则自动发布会在 401 失败。

### 后续发版

只需改代码、把 `manifest.json` 的 `version` 递增，然后：

```bash
git commit -am "v1.2.2"
git tag v1.2.2
git push origin main --tags
```

工作流会：

1. 运行 `./scripts/package.sh` 生成 zip
2. 创建/更新 GitHub Release 并附上 zip
3. 调用 Edge API：`POST /v1/products/{productId}/submissions/draft/package` 上传 zip → 轮询 `…/draft/package/operations/{operationId}` → `POST /v1/products/{productId}/submissions` 提交认证 → 轮询 `…/submissions/operations/{operationId}`

也可以在 GitHub Actions 页面手动运行 **Publish to Edge Add-ons** 并填写审核备注。没配置 Secrets 时，工作流会自动跳过 Edge 上传，只发 GitHub Release。

参考文档：<https://learn.microsoft.com/en-us/microsoft-edge/extensions/update/api/using-addons-api>

