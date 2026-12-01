# GitHub 与 Cloudflare Pages 正式部署指南（jichangwd.world）

## 一、项目结构与技术特性

- **技术架构：** 纯静态 HTML5 + 原生 CSS（`css/style.css`）+ 轻量原生 JS（`js/main.js`、`js/compare.js`、`js/airports-data.js`），无任何外部重型 JS 框架或运行时依赖。
- **路径规范：** 全站所有 CSS、JS、SVG 图标与站内页面链接严格使用相对路径（如 `css/style.css`、`../../css/style.css`、`recommend/budget/index.html`），既支持本地双击 `index.html`（`file://` 协议）直接预览，也支持线上 HTTPS 部署。
- **统一数据源：** `src/data/airports.ts` 为机场资料唯一权威数据源；如有修改，执行 `npx tsx scripts/sync-pages.ts` 同步更新静态 HTML 与 `js/airports-data.js`。

---

## 二、本地构建与上线前 QA 检查

```bash
# 1. 如果修改了 src/data/airports.ts 或页面模板，同步生成纯静态页面
npx tsx scripts/sync-pages.ts

# 2. 执行 SEO、内链与内容合规自动化检查
npm run qa

# 3. 执行生产构建（输出到 dist/ 目录）
npm run build
```

---

## 三、GitHub 远程仓库推送

本仓库已关联目标远程仓库：`https://github.com/tangtang856/jichangwd.world`

```bash
git status
git add .
git commit -m "feat: build jichangwd.world static site with Bing SEO and QA suite"
git push -u origin main
```

---

## 四、Cloudflare Pages 部署步骤（需人工登录操作）

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)。
2. 进入 **Workers & Pages → Create → Pages → Connect to Git**。
3. 授权并选择 GitHub 仓库：`tangtang856/jichangwd.world`，分支选择 `main`。
4. **构建配置（Build settings）：**
   - **Framework preset：** `None`
   - **Build command：** `npm run build`
   - **Build output directory：** `dist`
5. 点击 **Save and Deploy** 完成首次构建。
6. **绑定自定义域名：**
   - 在项目的 **Custom domains** 中添加 `jichangwd.world`（如有需要可同时绑定 `www.jichangwd.world` 并将其 301 重定向至 `https://jichangwd.world` 以统一 Canonical）。
   - 确保 Cloudflare SSL/TLS 设为 **Full (strict)**，开启 **Always Use HTTPS**。
7. **防爬虫误封检查：**
   - 在 Cloudflare Security / Bot Fight Mode 设置中，确认未拦截正常搜索引擎爬虫（Bingbot），且允许访问 `/robots.txt`、`/sitemap-index.xml` 及 IndexNow Key 文件。
