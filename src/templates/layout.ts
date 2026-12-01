import { AIRPORTS, SITE_CONFIG, type Airport } from "../data/airports.js";

export interface BreadcrumbItem {
  label: string;
  /** 相对于网站根目录的路径，例如 "index.html" 或 "recommend/index.html" */
  path?: string;
}

export interface PageMeta {
  /** 相对于网站根目录的文件路径，例如 "index.html" 或 "recommend/budget/index.html" */
  filePath: string;
  /** 规范 URL 路径（不含域名），例如 "/" 或 "/recommend/budget/" */
  canonicalPath: string;
  title: string;
  description: string;
  h1: string;
  activeNav: "home" | "recommend" | "ranking" | "review" | "compare" | "guides" | "blog" | "none";
  robots?: string;
  extraScripts?: string[];
  breadcrumbs?: BreadcrumbItem[];
  schemas?: Record<string, unknown>[];
}

export function getDepthPrefix(filePath: string): string {
  const parts = filePath.split("/");
  const depth = parts.length - 1;
  if (depth === 0) return ".";
  return Array(depth).fill("..").join("/");
}

export function rel(filePath: string, targetFromRoot: string): string {
  const prefix = getDepthPrefix(filePath);
  if (prefix === ".") return targetFromRoot;
  return `${prefix}/${targetFromRoot}`;
}

export function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function getMonthlyStarterPlan(ap: Airport) {
  const monthly = ap.plans.filter((p) => p.billingCycle === "monthly" && p.price > 0);
  if (monthly.length === 0) return null;
  return [...monthly].sort((a, b) => a.price - b.price)[0];
}

export function getLowestVerifiedPerGbPlan(ap: Airport) {
  const verified = ap.plans.filter(
    (p) =>
      p.verifiedForValueRanking &&
      p.monthlyEquivalentPrice !== null &&
      p.monthlyEquivalentTrafficGb !== null &&
      p.monthlyEquivalentTrafficGb > 0
  );
  if (verified.length === 0) return null;
  return [...verified].sort(
    (a, b) =>
      a.monthlyEquivalentPrice! / a.monthlyEquivalentTrafficGb! -
      b.monthlyEquivalentPrice! / b.monthlyEquivalentTrafficGb!
  )[0];
}

export function getTransparencyScore(ap: Airport): number {
  const m = ap.transparencyMetrics;
  return m.architectureScore + m.valueClarityScore + m.compatibilityScore;
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    url: `${SITE_CONFIG.baseUrl}/`,
    logo: `${SITE_CONFIG.baseUrl}/assets/favicon.svg`,
    description: "专注机场推荐、VPN 节点参数核验、性价比排行与客户端使用教程的中文技术资讯站点。",
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: `${SITE_CONFIG.baseUrl}/`,
    inLanguage: "zh-CN",
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => {
      const cleanPath =
        item.path === "index.html"
          ? "/"
          : item.path
          ? "/" + item.path.replace(/index\.html$/, "")
          : "/";
      return {
        "@type": "ListItem",
        position: idx + 1,
        name: item.label,
        item: `${SITE_CONFIG.baseUrl}${cleanPath}`,
      };
    }),
  };
}

export function renderBreadcrumbsHtml(filePath: string, items?: BreadcrumbItem[]): string {
  if (!items || items.length === 0) return "";
  const parts = items.map((item, idx) => {
    const isLast = idx === items.length - 1;
    if (isLast || !item.path) {
      return `<span aria-current="page">${escapeHtml(item.label)}</span>`;
    }
    return `<a href="${rel(filePath, item.path)}">${escapeHtml(item.label)}</a>`;
  });
  return `<nav class="breadcrumb container" aria-label="面包屑导航">${parts.join(" <span>/</span> ")}</nav>`;
}

export function renderHeader(filePath: string, activeNav: PageMeta["activeNav"]): string {
  const navItems: { key: PageMeta["activeNav"]; label: string; target: string }[] = [
    { key: "home", label: "首页", target: "index.html" },
    { key: "recommend", label: "机场推荐", target: "recommend/index.html" },
    { key: "ranking", label: "机场排行", target: "ranking/index.html" },
    { key: "review", label: "机场评测", target: "review/index.html" },
    { key: "compare", label: "机场对比", target: "compare/index.html" },
    { key: "guides", label: "使用教程", target: "guides/index.html" },
    { key: "blog", label: "博客文章", target: "blog/index.html" },
  ];

  const navLinks = navItems
    .map(
      (item) =>
        `<a href="${rel(filePath, item.target)}"${
          activeNav === item.key ? ' class="active"' : ""
        }>${item.label}</a>`
    )
    .join("");

  return `<header class="site-header">
  <div class="container header-inner">
    <a class="site-logo" href="${rel(filePath, "index.html")}">
      <span class="logo-mark" aria-hidden="true">度</span>
      <span>
        <span>${SITE_CONFIG.name}</span>
        <span class="logo-sub">JICHANGWD.WORLD</span>
      </span>
    </a>
    <nav id="main-nav" class="main-nav" aria-label="主导航">
      ${navLinks}
    </nav>
    <div class="header-actions">
      <button type="button" id="contact-open-btn" class="btn-icon btn-contact" aria-label="联络我们" aria-haspopup="dialog" aria-controls="contact-modal">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
        <span>联络我们</span>
      </button>
      <button type="button" id="search-open-btn" class="btn-icon" aria-label="站内搜索">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg>
        <span>搜索</span>
      </button>
      <button type="button" id="nav-toggle" class="btn-icon nav-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="展开菜单">菜单</button>
    </div>
  </div>
</header>`;
}

export function renderFooter(filePath: string): string {
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div>
        <h3>${SITE_CONFIG.name} · ${SITE_CONFIG.domain}</h3>
        <p>面向中文用户的机场推荐、VPN 节点资料核验、性价比排行与客户端教程知识库。所有榜单均公开评分依据，严格区分官方公开资料与尚未核实项。</p>
      </div>
      <div>
        <h4>核心栏目</h4>
        <ul class="footer-links">
          <li><a href="${rel(filePath, "recommend/index.html")}">机场推荐专题</a></li>
          <li><a href="${rel(filePath, "ranking/overall/index.html")}">机场综合排行榜</a></li>
          <li><a href="${rel(filePath, "ranking/value/index.html")}">性价比排行榜</a></li>
          <li><a href="${rel(filePath, "compare/index.html")}">机场横向对比工具</a></li>
          <li><a href="${rel(filePath, "review/index.html")}">独立机场评测</a></li>
        </ul>
      </div>
      <div>
        <h4>教程与百科</h4>
        <ul class="footer-links">
          <li><a href="${rel(filePath, "guides/windows/index.html")}">Windows 使用教程</a></li>
          <li><a href="${rel(filePath, "guides/ios/index.html")}">iOS 小火箭教程</a></li>
          <li><a href="${rel(filePath, "guides/android/index.html")}">Android 客户端教程</a></li>
          <li><a href="${rel(filePath, "guides/macos/index.html")}">macOS 配置教程</a></li>
          <li><a href="${rel(filePath, "glossary/index.html")}">机场知识百科</a></li>
        </ul>
      </div>
      <div>
        <h4>信任与规范</h4>
        <ul class="footer-links">
          <li><a href="${rel(filePath, "editorial-policy/index.html")}">编辑政策与评分标准</a></li>
          <li><a href="${rel(filePath, "about/index.html")}">关于我们</a></li>
          <li><a href="${rel(filePath, "contact/index.html")}">联系方式与勘误</a></li>
          <li><a href="${rel(filePath, "privacy-policy/index.html")}">隐私政策</a></li>
          <li><a href="${rel(filePath, "disclaimer/index.html")}">免责声明</a></li>
          <li><a href="${rel(filePath, "sitemap-index.xml")}">站点地图 (Sitemap)</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 ${SITE_CONFIG.name} (${SITE_CONFIG.domain}). 资料最后核验日期：${SITE_CONFIG.lastUpdated}</span>
      <span>提示：本站不提供任何代理服务器或跨境接入服务，所有价格与可用性请以服务商实时页面为准。</span>
    </div>
  </div>
</footer>
<button type="button" id="back-to-top" class="back-to-top" aria-label="返回页面顶部">↑ 顶部</button>
<div id="search-modal" class="search-modal" aria-hidden="true" role="dialog" aria-label="站内搜索">
  <div class="search-panel">
    <div class="search-input-wrap">
      <input type="search" id="site-search-input" placeholder="搜索机场名称、教程（Windows/iOS）、协议或术语..." autocomplete="off">
      <button type="button" id="search-close-btn" class="btn-icon">关闭</button>
    </div>
    <div id="site-search-results" class="search-results"></div>
  </div>
</div>
<div id="contact-modal" class="search-modal contact-modal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
  <div class="search-panel contact-panel">
    <div class="contact-modal-header">
      <div>
        <span class="contact-kicker">OFFICIAL DESK · 编辑部直连通道</span>
        <h3 id="contact-modal-title">联络机场维度（${SITE_CONFIG.domain}）</h3>
        <p>品牌资料收录、套餐价格与折扣码更新、链接失效勘误及商务合作洽谈，欢迎通过以下官方渠道直接联系我们。</p>
      </div>
      <button type="button" id="contact-close-btn" class="btn-icon" aria-label="关闭联络弹窗">关闭</button>
    </div>
    <div class="contact-channels-grid">
      <div class="contact-channel-card">
        <div class="contact-channel-head">
          <span class="badge badge-blue">Gmail 电子邮箱</span>
          <span class="contact-tag">正式函件 / 勘误与商务</span>
        </div>
        <div class="contact-handle">${SITE_CONFIG.contactEmail}</div>
        <p class="contact-desc">适用于品牌参数核验资料提交、长文勘误附件发送及广告/联盟合作正式沟通。</p>
        <div class="contact-card-actions">
          <a class="btn btn-sm btn-gmail" href="mailto:${SITE_CONFIG.contactEmail}?subject=%E3%80%90%E6%9C%BA%E5%9C%BA%E7%BB%B4%E5%BA%A6%E3%80%91%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C%2F%E8%B5%84%E6%96%99%E5%8B%98%E8%AF%AF">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
            <span>Gmail 发信</span>
          </a>
          <button type="button" class="btn btn-sm btn-secondary copy-contact-btn" data-copy="${SITE_CONFIG.contactEmail}">复制邮箱</button>
        </div>
      </div>
      <div class="contact-channel-card">
        <div class="contact-channel-head">
          <span class="badge badge-green">Telegram (TLG)</span>
          <span class="contact-tag">即时对话 / 快速响应</span>
        </div>
        <div class="contact-handle">${SITE_CONFIG.contactTelegram}</div>
        <p class="contact-desc">适用于官网域名紧急切换通知、优惠码时效核对及日常即时交流沟通。</p>
        <div class="contact-card-actions">
          <a class="btn btn-sm btn-tlg" href="${SITE_CONFIG.contactTelegramUrl}" target="_blank" rel="noopener noreferrer">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"></path><path d="M22 2 11 13"></path></svg>
            <span>Telegram 联系</span>
          </a>
          <button type="button" class="btn btn-sm btn-secondary copy-contact-btn" data-copy="${SITE_CONFIG.contactTelegram}">复制账号</button>
        </div>
      </div>
    </div>
    <div class="contact-modal-footer">
      <span>提交信息变更时请附带品牌名称、涉及页面与可核验依据；我们核实后会同步更新数据库与页面核验日期。</span>
      <a href="${rel(filePath, "contact/index.html")}">完整联系说明 →</a>
    </div>
  </div>
</div>`;
}

export function renderPageShell(meta: PageMeta, bodyHtml: string): string {
  const depthPrefix = getDepthPrefix(meta.filePath);
  const canonicalUrl = `${SITE_CONFIG.baseUrl}${meta.canonicalPath}`;
  const robots = meta.robots || "index, follow";
  const allSchemas = [
    buildOrganizationSchema(),
    buildWebsiteSchema(),
    ...(meta.breadcrumbs ? [buildBreadcrumbSchema(meta.breadcrumbs)] : []),
    ...(meta.schemas || []),
  ];
  const schemaTags = allSchemas
    .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join("\n  ");

  const extraScriptTags = (meta.extraScripts || [])
    .map((s) => `<script src="${rel(meta.filePath, s)}" defer></script>`)
    .join("\n  ");

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(meta.title)}</title>
  <meta name="description" content="${escapeHtml(meta.description)}">
  <meta name="robots" content="${robots}">
  <link rel="canonical" href="${canonicalUrl}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${SITE_CONFIG.name}">
  <meta property="og:title" content="${escapeHtml(meta.title)}">
  <meta property="og:description" content="${escapeHtml(meta.description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${escapeHtml(meta.title)}">
  <meta name="twitter:description" content="${escapeHtml(meta.description)}">
  <link rel="icon" type="image/svg+xml" href="${rel(meta.filePath, "assets/favicon.svg")}">
  <link rel="stylesheet" href="${rel(meta.filePath, "css/style.css")}">
  ${schemaTags}
  <script src="${rel(meta.filePath, "js/airports-data.js")}" defer></script>
  <script src="${rel(meta.filePath, "js/main.js")}" defer></script>
  ${extraScriptTags}
</head>
<body data-root="${depthPrefix}">
  <a class="skip-link" href="#main-content">跳到主要内容</a>
  ${renderHeader(meta.filePath, meta.activeNav)}
  ${renderBreadcrumbsHtml(meta.filePath, meta.breadcrumbs)}
  <main id="main-content">
    ${bodyHtml}
  </main>
  ${renderFooter(meta.filePath)}
</body>
</html>
`;
}

export function renderAirportCard(filePath: string, ap: Airport): string {
  const starter = getMonthlyStarterPlan(ap);
  const priceLabel = starter
    ? `¥${starter.price}/月起`
    : ap.startingPrice
    ? `约 ¥${ap.startingPrice}/月起`
    : "尚未核实";
  const trafficLabel = starter
    ? `${starter.trafficGb} GB/月`
    : ap.plans[0]
    ? `${ap.plans[0].trafficGb} GB/月`
    : "尚未核实";
  const couponBadge = ap.couponCode
    ? `<span class="badge badge-green">优惠码：${escapeHtml(ap.couponCode)}</span>`
    : "";
  return `<article class="card">
  <div class="airport-card-top">
    <div>
      <h3 class="card-title"><a href="${rel(filePath, `airport/${ap.slug}/index.html`)}">${escapeHtml(ap.name)}</a></h3>
      <div style="display:flex;flex-wrap:wrap;gap:0.35rem;">
        <span class="badge badge-warn">${escapeHtml(ap.testStatusLabel)}</span>
        ${couponBadge}
      </div>
    </div>
    <div class="airport-price">${escapeHtml(priceLabel)}</div>
  </div>
  <p style="font-size:0.92rem;">${escapeHtml(ap.tagline)}</p>
  <ul class="spec-list">
    <li><span class="spec-label">适合人群</span><span class="spec-val">${escapeHtml(ap.suitableFor.slice(0, 2).join(" / "))}</span></li>
    <li><span class="spec-label">入门流量</span><span class="spec-val">${escapeHtml(trafficLabel)}</span></li>
    <li><span class="spec-label">线路类型</span><span class="spec-val">${escapeHtml(ap.lineType)}</span></li>
    <li><span class="spec-label">并发设备</span><span class="spec-val">${escapeHtml(ap.deviceLimit)}</span></li>
  </ul>
  <div class="pros-cons-mini">
    <p><strong>优点：</strong>${escapeHtml(ap.advantages[0])}</p>
    <p><strong>注意：</strong>${escapeHtml(ap.disadvantages[0])}</p>
  </div>
  <div class="card-footer-actions">
    <a class="btn btn-sm btn-primary" href="${escapeHtml(ap.affiliateUrl)}" target="_blank" rel="sponsored noopener noreferrer">直达官网</a>
    <a class="btn btn-sm btn-secondary" href="${rel(filePath, `review/${ap.slug}/index.html`)}">独立评测</a>
    <a class="btn btn-sm btn-secondary" href="${rel(filePath, `airport/${ap.slug}/index.html`)}">资料</a>
  </div>
</article>`;
}

export function renderSidebar(
  filePath: string,
  toc: { id: string; label: string }[],
  relatedLinks: { label: string; path: string }[]
): string {
  const tocHtml =
    toc.length > 0
      ? `<div class="sidebar-box">
    <h3>本页目录</h3>
    <ul class="sidebar-links">
      ${toc.map((t) => `<li><a href="#${t.id}">${escapeHtml(t.label)}</a></li>`).join("")}
    </ul>
  </div>`
      : "";

  const relatedHtml = `<div class="sidebar-box">
    <h3>相关专题与工具</h3>
    <ul class="sidebar-links">
      ${relatedLinks
        .map((l) => `<li><a href="${rel(filePath, l.path)}">${escapeHtml(l.label)}</a></li>`)
        .join("")}
    </ul>
  </div>`;

  const latestHtml = `<div class="sidebar-box">
    <h3>核验与最新更新</h3>
    <p style="font-size:0.86rem;margin-bottom:0.6rem;">最近资料核验：${SITE_CONFIG.lastUpdated}</p>
    <ul class="sidebar-links">
      <li><a href="${rel(filePath, "ranking/value/index.html")}">每 GB 性价比排行榜</a></li>
      <li><a href="${rel(filePath, "compare/index.html")}">机场参数横向比较</a></li>
      <li><a href="${rel(filePath, "editorial-policy/index.html")}">查看编辑政策与评分标准</a></li>
    </ul>
  </div>`;

  return `<aside class="article-sidebar">
  ${tocHtml}
  ${relatedHtml}
  ${latestHtml}
</aside>`;
}

export interface PagerLink {
  dirLabel: string;
  title: string;
  path: string;
}

export function renderPrevNextPager(
  filePath: string,
  prev: PagerLink,
  next: PagerLink,
  hub: { label: string; path: string },
  extraCta?: { label: string; path: string }
): string {
  return `<nav class="article-pager" aria-label="上下篇导航">
  <a class="pager-card" href="${rel(filePath, prev.path)}">
    <span class="pager-dir">← ${escapeHtml(prev.dirLabel)}</span>
    <span class="pager-title">${escapeHtml(prev.title)}</span>
  </a>
  <a class="pager-card pager-card-next" href="${rel(filePath, next.path)}">
    <span class="pager-dir">${escapeHtml(next.dirLabel)} →</span>
    <span class="pager-title">${escapeHtml(next.title)}</span>
  </a>
</nav>
<div class="pager-hub-bar">
  <a class="btn btn-sm btn-secondary" href="${rel(filePath, hub.path)}">${escapeHtml(hub.label)}</a>
  ${extraCta ? `<a class="btn btn-sm btn-secondary" href="${rel(filePath, extraCta.path)}">${escapeHtml(extraCta.label)}</a>` : ""}
  <a class="btn btn-sm btn-secondary" href="${rel(filePath, "compare/index.html")}">打开 2–4 家对比工具</a>
</div>`;
}

export function getAllAirports() {
  return AIRPORTS;
}
