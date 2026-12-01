# Bing Webmaster Tools 操作与验收指南（jichangwd.world）

> **重要提示：** Bing Webmaster Tools 的登录、所有权验证与数据查看均需要站点管理员本人使用微软（Microsoft）/ Google / GitHub 账号人工授权登录完成，不可自动化代操作。

---

## 一、前提条件（上线后执行）

1. 确保网站已成功部署到生产域名 `https://jichangwd.world`。
2. 确认以下基础 SEO 文件在公网可直接返回 HTTP 200：
   - `https://jichangwd.world/robots.txt`
   - `https://jichangwd.world/sitemap-index.xml`
   - `https://jichangwd.world/sitemap.xml`
   - `https://jichangwd.world/6f8c2a9d4e1b7053c8a4f9d2e6b1307a.txt`

---

## 二、网站验证（Site Verification）

1. **人工登录：** 打开 [Bing Webmaster Tools](https://www.bing.com/webmasters/)，使用你的账号登录。
2. **添加站点：** 输入 `https://jichangwd.world`（建议选 URL 前缀或结合 Cloudflare DNS 自动域验证）。
3. **验证方式（二选一，推荐方式 A）：**
   - **方式 A（Cloudflare DNS TXT 记录，最稳妥）：** 若域名已接入 Cloudflare DNS，Bing 支持一键授权跳转 Cloudflare 自动添加 TXT 验证记录，或手动在 Cloudflare DNS 中添加 Bing 提供的 TXT 记录。
   - **方式 B（XML 文件验证）：** 下载 Bing 提供的 `BingSiteAuth.xml` 放入仓库根目录与 `dist/` 并重新部署上线，点击 Verify。

---

## 三、Sitemap 提交

1. 在 Bing Webmaster Tools 左侧导航进入 **Sitemaps**。
2. 点击 **Submit sitemap**，提交：
   `https://jichangwd.world/sitemap-index.xml`
3. 等待状态变为 **Success**，核对 **Discovered URLs** 数量是否与 `sitemap.xml` 中的 186 个可索引 URL 一致（`404.html` 已被正确排除）。

---

## 四、IndexNow 验证与增量提交

1. 本项目已在根目录及 `dist/` 内置 Key 验证文件：
   `https://jichangwd.world/6f8c2a9d4e1b7053c8a4f9d2e6b1307a.txt`
2. 部署上线后，可先本地验证远程 Key 文件可访问性：
   ```bash
   npm run indexnow -- --verify-key
   ```
3. 日常仅在新增或实质性修改内容后，提交变更 URL（禁止每次构建无差别全量推送）：
   ```bash
   # 提交单个新发布/更新页面
   npm run indexnow -- --url https://jichangwd.world/blog/how-to-choose-airport/

   # 仅提交 git 变更的 HTML 页面
   npm run indexnow -- --changed
   ```
4. 在 Bing Webmaster Tools 的 **IndexNow** 面板查看提交记录。**注意：** IndexNow 返回 HTTP 200 / 202 仅代表 Bing 已收到通知，**不代表已经收录或给予排名**。

---

## 五、URL Inspection（URL 检查）

1. 左侧菜单进入 **URL Inspection**。
2. 优先检查核心着陆页：
   - `https://jichangwd.world/`
   - `https://jichangwd.world/recommend/budget/`
   - `https://jichangwd.world/ranking/value/`
   - `https://jichangwd.world/compare/`
3. 使用 **Live URL** 检查确认 Bingbot 抓取到的标题、Meta Description、Canonical 均为 `https://jichangwd.world/...` 且无 JS 渲染缺失。

---

## 六、Search Performance（搜索表现）

1. 站点收录稳定后，在 **Search Performance** 面板持续追踪主攻关键词曝光与点击率：
   `机场推荐`、`机场节点`、`性价比机场`、`梯子推荐`、`vpn`、`vpn机场`、`vpn节点`、`vpn推荐`。
2. 重点观察曝光高但点击率偏低的页面，优化对应页面的 Title 与 Meta Description 吸引力（保持自然语义，勿堆砌）。

---

## 七、Index Coverage & Crawl Issues（索引覆盖率与抓取问题）

1. 定期查看 **Site Explorer / Index Coverage**：确认核心页面处于 Indexed 状态，排查是否存在误报的 `Excluded` 或重复 Canonical。
2. 查看 **Crawl Control / Crawl Issues**：检查是否出现 4xx/5xx 抓取错误、重定向链或 Cloudflare 防护误拦截 Bingbot（如果开启了高强度 WAF，建议对 Verified Search Engine Bots 放行）。
