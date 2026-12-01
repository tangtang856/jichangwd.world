import { AIRPORTS, SITE_CONFIG, type Airport } from "../data/airports.js";
import { BRAND_PROFILES_PART_1, type BrandDeepContent } from "../data/brand-profiles-1.js";
import { BRAND_PROFILES_PART_2 } from "../data/brand-profiles-2.js";
import {
  escapeHtml,
  getMonthlyStarterPlan,
  getTransparencyScore,
  rel,
  renderPageShell,
  renderPrevNextPager,
  renderSidebar,
  type PageMeta,
} from "../templates/layout.js";
import type { GeneratedPage } from "./home-and-topics.js";

const BRAND_PROFILES: Record<string, BrandDeepContent> = {
  ...BRAND_PROFILES_PART_1,
  ...BRAND_PROFILES_PART_2,
};

function renderParagraphs(paragraphs: string[]): string {
  return paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n      ");
}

function renderClientsMatrix(
  filePath: string,
  clients: BrandDeepContent["recommendedClients"]
): string {
  return `
    <div class="table-wrap" style="margin-bottom:1.25rem;">
      <table>
        <thead>
          <tr>
            <th>平台</th>
            <th>推荐客户端</th>
            <th>适配建议与协议要点</th>
            <th>配套教程</th>
          </tr>
        </thead>
        <tbody>
          ${clients
            .map(
              (c) => `
          <tr>
            <td><strong>${escapeHtml(c.platform)}</strong></td>
            <td>${escapeHtml(c.client)}</td>
            <td>${escapeHtml(c.note)}</td>
            <td><a href="${rel(filePath, c.guidePath)}">配置教程</a></td>
          </tr>`
            )
            .join("")}
        </tbody>
      </table>
    </div>`;
}

function renderPlansTable(ap: Airport): string {
  const rows = ap.plans
    .map((p) => {
      const priceCell = p.price > 0 ? `¥${p.price}` : "尚未核实";
      const trafficCell = p.trafficGb > 0 ? `${p.trafficGb} GB` : "尚未核实";
      const perGbCell =
        p.verifiedForValueRanking &&
        p.monthlyEquivalentPrice !== null &&
        p.monthlyEquivalentTrafficGb !== null &&
        p.monthlyEquivalentTrafficGb > 0
          ? `¥${(p.monthlyEquivalentPrice / p.monthlyEquivalentTrafficGb).toFixed(3)} / GB`
          : "不适用 / 尚未核实";
      return `<tr>
  <td><strong>${escapeHtml(p.name)}</strong></td>
  <td>${escapeHtml(p.billingLabel)}</td>
  <td>${escapeHtml(priceCell)}</td>
  <td>${escapeHtml(trafficCell)}</td>
  <td>${escapeHtml(p.multiplierNote)}</td>
  <td>${escapeHtml(perGbCell)}</td>
</tr>`;
    })
    .join("\n");

  return `<div class="table-wrap" style="margin-bottom:1.25rem;">
  <table>
    <thead>
      <tr>
        <th>套餐名称</th>
        <th>计费周期（公开参考）</th>
        <th>参考价格</th>
        <th>标称流量</th>
        <th>倍率说明</th>
        <th>折算每 GB 成本</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>
</div>`;
}

export function buildAirportAndReviewPages(): GeneratedPage[] {
  const pages: GeneratedPage[] = [];

  // =========================================================================
  // 1. 评测中心总览 (review/index.html)
  // =========================================================================
  {
    const filePath = "review/index.html";
    const meta: PageMeta = {
      filePath,
      canonicalPath: "/review/",
      title: "独立机场评测中心：区分官方公开资料与实测状态 - 机场维度",
      description:
        "机场维度独立评测汇总：按照 17 项标准模板整理微风网络、暮光网络、飞猫云、无忧、灵猫、闪跃、萤火虫、跨界、隐形人、飞V、梯子云、浪网、灵动云与全球云的套餐与风险核验。",
      h1: "独立机场评测与资料核验汇总",
      activeNav: "review",
      breadcrumbs: [
        { label: "首页", path: "index.html" },
        { label: "机场评测" },
      ],
    };

    const bodyHtml = `
<section class="section">
  <div class="container">
    <h1>${escapeHtml(meta.h1)}</h1>
    <p class="hero-lead">每篇独立评测均严格遵循 17 项结构化核验模板，明确标注“官方公开资料”“编辑整理资料”“实际测试结果（当前未含实测）”与“尚未核实资料”，绝不把商家宣传语当作真实测速结论。</p>
    <div class="grid-3">
      ${AIRPORTS.map((ap) => {
        const starter = getMonthlyStarterPlan(ap);
        return `<article class="card">
        <div class="card-meta"><span class="badge badge-warn">${escapeHtml(ap.testStatusLabel)}</span></div>
        <h2 class="card-title"><a href="${rel(filePath, `review/${ap.slug}/index.html`)}">${escapeHtml(ap.name)} 深度评测</a></h2>
        <p style="font-size:0.92rem;">${escapeHtml(ap.tagline)}</p>
        <p style="font-size:0.88rem;color:#64748b;">月付参考：${starter ? `¥${starter.price}/月 (${starter.trafficGb}GB)` : "尚未核实"} · 线路：${escapeHtml(ap.lineType)}</p>
        <div class="card-footer-actions">
          <a class="btn btn-sm btn-primary" href="${rel(filePath, `review/${ap.slug}/index.html`)}">阅读 17 项评测</a>
          <a class="btn btn-sm btn-secondary" href="${rel(filePath, `airport/${ap.slug}/index.html`)}">品牌资料</a>
        </div>
      </article>`;
      }).join("\n")}
    </div>
  </div>
</section>`;

    pages.push({
      filePath,
      canonicalPath: "/review/",
      lastmod: SITE_CONFIG.lastUpdated,
      title: meta.title,
      description: meta.description,
      html: renderPageShell(meta, bodyHtml),
      searchKeywords: "机场评测 独立评测 核验报告 机场怎么样",
      featuredInSearch: true,
    });
  }

  // =========================================================================
  // 2. 14 个品牌资料页 (airport/[slug]/index.html) & 14 篇独立评测 (review/[slug]/index.html)
  // =========================================================================
  const catNameMap: Record<string, string> = {
    budget: "低预算性价比机场专题",
    premium: "高端专线机场专题",
    beginner: "新手入门机场专题",
    stable: "稳定性优先机场专题",
    ai: "AI 服务专用机场专题",
    streaming: "流媒体解锁机场专题",
  };

  AIRPORTS.forEach((ap, idx) => {
    const starter = getMonthlyStarterPlan(ap);
    const otherAirports = AIRPORTS.filter((x) => x.id !== ap.id).slice(0, 3);
    const prevAp = AIRPORTS[(idx - 1 + AIRPORTS.length) % AIRPORTS.length];
    const nextAp = AIRPORTS[(idx + 1) % AIRPORTS.length];
    const topicLinks = ap.categories.slice(0, 3).map((cat) => ({
      label: catNameMap[cat] || cat,
      path: `recommend/${cat}/index.html`,
    }));

    // 2.1 品牌资料页 (airport/[slug]/index.html)
    {
      const filePath = `airport/${ap.slug}/index.html`;
      const meta: PageMeta = {
        filePath,
        canonicalPath: `/airport/${ap.slug}/`,
        title: `${ap.name} 机场资料页：套餐价格、协议与节点参数整理 - 机场维度`,
        description: `${ap.name} 结构化资料档案：收录公开套餐价格（${starter ? `¥${starter.price}/月起` : "尚未核实"}）、${ap.lineType}、支持协议与尚未核实事项。`,
        h1: `${ap.name} 机场基础资料与公开套餐`,
        activeNav: "recommend",
        breadcrumbs: [
          { label: "首页", path: "index.html" },
          { label: "机场推荐", path: "recommend/index.html" },
          { label: ap.name },
        ],
      };

      const deepProfile = BRAND_PROFILES[ap.slug];
      const sidebar = renderSidebar(
        filePath,
        [
          { id: "overview", label: "基础资料与定位" },
          { id: "plans", label: "公开套餐深度拆解" },
          { id: "specs", label: "协议、客户端与地区" },
          { id: "pairing", label: "选区与双线备份策略" },
          { id: "unverified", label: "尚未核实清单" },
        ],
        [
          { label: `${ap.name} 17 项深度独立评测`, path: `review/${ap.slug}/index.html` },
          { label: "放入横向对比工具比较", path: "compare/index.html" },
          { label: "查看性价比排行榜", path: "ranking/value/index.html" },
        ]
      );

      const bodyHtml = `
<div class="container">
  <div class="article-layout">
    <article class="article-main">
      <h1>${escapeHtml(meta.h1)}</h1>
      <div class="article-meta-bar">
        <span>核验状态：<span class="badge badge-warn">${escapeHtml(ap.testStatusLabel)}</span></span>
        <span>最后核验：${escapeHtml(ap.lastVerified || SITE_CONFIG.lastUpdated)}</span>
        <span>公开维度参考分：${getTransparencyScore(ap)} / 100</span>
      </div>

      <h2 id="overview">基础资料概览与品牌定位</h2>
      <p>${escapeHtml(ap.description)}</p>
      ${deepProfile ? renderParagraphs(deepProfile.editorialOverview) : ""}
      <div class="callout callout-info">
        <strong>官方入口与优惠说明：</strong>${escapeHtml(ap.officialUrlNote)}。${ap.couponCode ? `参考优惠码：<code>${escapeHtml(ap.couponCode)}</code>（实际折扣以官网结算页为准）。` : ""}购买前请核对真实页面条款与退款规则。
      </div>
      <div class="hero-actions" style="margin-bottom:1.25rem;">
        <a class="btn btn-primary" href="${escapeHtml(ap.affiliateUrl)}" target="_blank" rel="sponsored noopener noreferrer">直达 ${escapeHtml(ap.name)} 官网注册 / 查看套餐</a>
        <a class="btn btn-secondary" href="${rel(filePath, `review/${ap.slug}/index.html`)}">阅读 17 项深度独立评测</a>
      </div>

      <h2 id="plans">公开参考套餐与单价拆解</h2>
      ${renderPlansTable(ap)}
      ${deepProfile ? renderParagraphs(deepProfile.planDeepDive) : ""}

      <h2 id="specs">线路架构、协议栈与客户端推荐</h2>
      <ul class="spec-list" style="margin-bottom:1.25rem;">
        <li><span class="spec-label">线路架构</span><span class="spec-val">${escapeHtml(ap.lineType)}</span></li>
        <li><span class="spec-label">支持协议</span><span class="spec-val">${escapeHtml(ap.protocols.join(" / "))}</span></li>
        <li><span class="spec-label">节点地区</span><span class="spec-val">${escapeHtml(ap.regions.join("、"))}</span></li>
        <li><span class="spec-label">在线设备限制</span><span class="spec-val">${escapeHtml(ap.deviceLimit || "尚未核实")}</span></li>
        <li><span class="spec-label">AI 服务（参考提及）</span><span class="spec-val">${escapeHtml((ap.aiSupport || ["尚未核实"]).join("、"))}</span></li>
        <li><span class="spec-label">流媒体（参考提及）</span><span class="spec-val">${escapeHtml((ap.streamingSupport || ["尚未核实"]).join("、"))}</span></li>
        <li><span class="spec-label">适合人群</span><span class="spec-val">${escapeHtml(ap.suitableFor.join("、"))}</span></li>
      </ul>
      ${deepProfile ? renderClientsMatrix(filePath, deepProfile.recommendedClients) : ""}

      <h2 id="pairing">节点选区与双机场互补策略</h2>
      ${deepProfile ? renderParagraphs(deepProfile.regionStrategy) : ""}
      ${deepProfile ? renderParagraphs(deepProfile.backupAndPairing) : ""}

      <h2 id="unverified">尚未核实与数据来源</h2>
      <div class="callout callout-warn">
        <strong>以下资料当前标注为“尚未核实”：</strong>
        <ul style="margin-top:0.45rem;margin-bottom:0;">
          ${ap.unverifiedFields.map((f) => `<li>${escapeHtml(f)}</li>`).join("\n")}
        </ul>
      </div>
      <p><strong>数据来源：</strong>${escapeHtml(ap.sources.join("；"))}</p>
      <div class="hero-actions" style="margin-top:1.25rem;margin-bottom:0;">
        <a class="btn btn-primary" href="${rel(filePath, `review/${ap.slug}/index.html`)}">阅读 ${escapeHtml(ap.name)} 完整独立评测</a>
        <a class="btn btn-secondary" href="${rel(filePath, "compare/index.html")}">前往横向对比工具</a>
      </div>
      <section class="related-reading-box" aria-label="所属专题与教程">
        <h2>所属推荐专题、深度对比与配套教程</h2>
        <ul class="related-reading-grid">
          ${topicLinks
            .map((t) => `<li><a href="${rel(filePath, t.path)}">${escapeHtml(t.label)}</a></li>`)
            .join("\n          ")}
          ${deepProfile ? deepProfile.relatedArticles.map((a) => `<li><a href="${rel(filePath, a.path)}">${escapeHtml(a.label)}</a></li>`).join("\n          ") : ""}
          <li><a href="${rel(filePath, "guides/windows/index.html")}">Windows Clash Verge Rev 使用教程</a></li>
          <li><a href="${rel(filePath, "guides/ios/index.html")}">iOS 小火箭（Shadowrocket）配置教程</a></li>
          <li><a href="${rel(filePath, "blog/how-to-choose-airport/index.html")}">购买机场前必查的 6 个维度</a></li>
        </ul>
      </section>
      ${renderPrevNextPager(
        filePath,
        {
          dirLabel: `上一家品牌（${idx === 0 ? AIRPORTS.length : idx}/${AIRPORTS.length}）`,
          title: `${prevAp.name} 资料页`,
          path: `airport/${prevAp.slug}/index.html`,
        },
        {
          dirLabel: `下一家品牌（${idx === AIRPORTS.length - 1 ? 1 : idx + 2}/${AIRPORTS.length}）`,
          title: `${nextAp.name} 资料页`,
          path: `airport/${nextAp.slug}/index.html`,
        },
        { label: "返回综合排行榜（1–14 名）", path: "ranking/overall/index.html" },
        { label: "查看 14 篇独立评测", path: "review/index.html" }
      )}
    </article>
    ${sidebar}
  </div>
</div>`;

      pages.push({
        filePath,
        canonicalPath: `/airport/${ap.slug}/`,
        lastmod: ap.lastVerified || SITE_CONFIG.lastUpdated,
        title: meta.title,
        description: meta.description,
        html: renderPageShell(meta, bodyHtml),
        searchKeywords: `${ap.name} ${ap.slug} 资料 套餐 价格 ${ap.protocols.join(" ")}`,
      });
    }

    // 2.2 独立机场评测页 (review/[slug]/index.html) - 严格包含 Section 10 的全部 17 项！
    {
      const filePath = `review/${ap.slug}/index.html`;
      const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: `${ap.name} 独立评测与资料核验报告`,
        datePublished: "2026-12-01",
        dateModified: ap.lastVerified || SITE_CONFIG.lastUpdated,
        author: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
        },
        publisher: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
          url: `${SITE_CONFIG.baseUrl}/`,
        },
        mainEntityOfPage: `${SITE_CONFIG.baseUrl}/review/${ap.slug}/`,
      };

      const meta: PageMeta = {
        filePath,
        canonicalPath: `/review/${ap.slug}/`,
        title: `${ap.name} 深度评测与核验报告：套餐、线路与注意事项 - 机场维度`,
        description: `${ap.name} 独立评测：严格区分官方公开资料与尚未核实项，拆解月付成本、${ap.lineType}、客户端支持与购买前检查要点。`,
        h1: `${ap.name} 独立评测与资料核验报告`,
        activeNav: "review",
        schemas: [articleSchema],
        breadcrumbs: [
          { label: "首页", path: "index.html" },
          { label: "机场评测", path: "review/index.html" },
          { label: `${ap.name} 评测` },
        ],
      };

      const sidebar = renderSidebar(
        filePath,
        [
          { id: "verdict", label: "4. 一句话结论" },
          { id: "intro", label: "5. 机场基本介绍" },
          { id: "pricing", label: "6. 套餐价格表" },
          { id: "network", label: "7. 节点与线路资料" },
          { id: "clients", label: "8. 客户端支持" },
          { id: "ai-stream", label: "9. AI 与流媒体支持" },
          { id: "pros-cons", label: "10–11. 优缺点分析" },
          { id: "audience", label: "12–13. 适合人群与注意事项" },
          { id: "faq", label: "14. 常见问题 FAQ" },
          { id: "compare-links", label: "15–17. 相关对比与来源" },
        ],
        [
          { label: `${ap.name} 资料档案页`, path: `airport/${ap.slug}/index.html` },
          { label: "进入 2–4 家对比工具", path: "compare/index.html" },
          { label: "查看 Windows 客户端教程", path: "guides/windows/index.html" },
          { label: "查看 iOS 小火箭教程", path: "guides/ios/index.html" },
        ]
      );

      const bodyHtml = `
<div class="container">
  <div class="article-layout">
    <article class="article-main">
      <h1>${escapeHtml(meta.h1)}</h1>
      <div class="article-meta-bar">
        <span>资料性质：<span class="badge badge-warn">${escapeHtml(ap.testStatusLabel)}</span></span>
        <span>发布日期：2026-12-01</span>
        <span>最后核验日期：${escapeHtml(ap.lastVerified || SITE_CONFIG.lastUpdated)}</span>
      </div>

      <div class="callout callout-warn">
        <strong>资料分级声明（透明披露）：</strong>
        <ul style="margin-top:0.45rem;margin-bottom:0;">
          <li><strong>官方公开资料：</strong>套餐档位、标称流量与公开协议/线路架构描述。</li>
          <li><strong>编辑整理资料：</strong>按公式折算的每 GB 参考单价、客户端兼容指引与风控建议。</li>
          <li><strong>实际测试结果：</strong>本站当前未在本地多运营商网络环境下对该品牌执行连续测速与流媒体探针测试，<strong>无实测速度结果</strong>。</li>
          <li><strong>尚未核实资料：</strong>${escapeHtml(ap.unverifiedFields.join("；"))}。</li>
        </ul>
      </div>

      <h2 id="verdict">一句话结论</h2>
      <div class="callout callout-info">
        <p style="margin-bottom:0;"><strong>${escapeHtml(ap.name)}</strong>：${escapeHtml(ap.tagline)}。月付参考起步为 ${starter ? `¥${starter.price}/月（${starter.trafficGb}GB）` : "尚未核实"}；在未完成本地宽带实测前，建议仅从月付/季付入门档开始验证，不要直接重仓年付。</p>
      </div>

      <h2 id="intro">机场基本介绍与深度定位</h2>
      <p>${escapeHtml(ap.description)}</p>
      ${BRAND_PROFILES[ap.slug] ? renderParagraphs(BRAND_PROFILES[ap.slug].editorialOverview) : ""}
      <p><strong>官网入口状态：</strong>${escapeHtml(ap.officialUrlNote)}。${ap.couponCode ? `（参考优惠码：<code>${escapeHtml(ap.couponCode)}</code>）` : ""}</p>
      <div class="hero-actions" style="margin-bottom:1.25rem;">
        <a class="btn btn-primary" href="${escapeHtml(ap.affiliateUrl)}" target="_blank" rel="sponsored noopener noreferrer">前往 ${escapeHtml(ap.name)} 官网（推广直达）</a>
        <a class="btn btn-secondary" href="${rel(filePath, `airport/${ap.slug}/index.html`)}">查看基础资料档案</a>
      </div>

      <h2 id="pricing">套餐价格表与成本精算</h2>
      <p>以下数据整理自统一数据库，折算每 GB 成本仅用于横向参考，购买前请以商家面板实时标价为准：</p>
      ${renderPlansTable(ap)}
      ${BRAND_PROFILES[ap.slug] ? renderParagraphs(BRAND_PROFILES[ap.slug].planDeepDive) : ""}

      <h2 id="network">节点与线路技术剖析</h2>
      <ul>
        <li><strong>公开线路架构：</strong>${escapeHtml(ap.lineType)}</li>
        <li><strong>主要覆盖地区：</strong>${escapeHtml(ap.regions.join("、"))}</li>
        <li><strong>在线设备并发限制：</strong>${escapeHtml(ap.deviceLimit || "尚未核实")}</li>
        <li><strong>实际晚高峰速率与丢包：</strong>尚未核实（本站未宣称任何未测得的速度数值）。</li>
      </ul>
      ${BRAND_PROFILES[ap.slug] ? renderParagraphs(BRAND_PROFILES[ap.slug].networkAndProtocolAnalysis) : ""}
      ${BRAND_PROFILES[ap.slug] ? renderParagraphs(BRAND_PROFILES[ap.slug].regionStrategy) : ""}

      <h2 id="clients">客户端支持与终端适配表</h2>
      <p><strong>公开支持协议：</strong>${escapeHtml(ap.protocols.join(" / "))}。</p>
      ${BRAND_PROFILES[ap.slug] ? renderClientsMatrix(filePath, BRAND_PROFILES[ap.slug].recommendedClients) : ""}
      <p>若采用通用标准协议（如 Trojan、Shadowsocks 或 V2Ray），通常可直接在 <a href="${rel(filePath, "guides/windows/index.html")}">Windows Clash Verge Rev / v2rayN</a>、<a href="${rel(filePath, "guides/ios/index.html")}">iOS Shadowrocket</a>、<a href="${rel(filePath, "guides/android/index.html")}">Android Clash Meta / v2rayNG</a> 与 <a href="${rel(filePath, "guides/macos/index.html")}">macOS 客户端</a> 中导入订阅使用；如涉及定制客户端，建议确认是否同时开放标准订阅链接。</p>

      <h2 id="ai-stream">AI 与流媒体支持</h2>
      <ul>
        <li><strong>AI 服务（公开参考提及）：</strong>${escapeHtml((ap.aiSupport || ["尚未核实"]).join("、"))}</li>
        <li><strong>流媒体平台（公开参考提及）：</strong>${escapeHtml((ap.streamingSupport || ["尚未核实"]).join("、"))}</li>
        <li><strong>编辑核验提示：</strong>流媒体与 AI 解锁属于服务商宣传与参考整理维度，受上游 IP 池波动影响较大，购买后请在客户端分流组内自行验证日本/新加坡/美国等节点可用性。</li>
      </ul>

      <h2 id="pros-cons">优点分析与缺点分析</h2>
      <div class="grid-2" style="margin-bottom:1.25rem;">
        <div class="card" style="background:#f0fdf4;border-color:#bbf7d0;">
          <h3>优点分析</h3>
          <ul style="margin-bottom:0;">
            ${ap.advantages.map((a) => `<li>${escapeHtml(a)}</li>`).join("\n")}
          </ul>
        </div>
        <div class="card" style="background:#fffbeb;border-color:#fde68a;">
          <h3>缺点与不足</h3>
          <ul style="margin-bottom:0;">
            ${ap.disadvantages.map((d) => `<li>${escapeHtml(d)}</li>`).join("\n")}
          </ul>
        </div>
      </div>

      <h2 id="audience">适合人群、双线搭配与购买前注意事项</h2>
      <p><strong>适合人群：</strong>${escapeHtml(ap.suitableFor.join("、"))}。</p>
      ${BRAND_PROFILES[ap.slug] ? renderParagraphs(BRAND_PROFILES[ap.slug].backupAndPairing) : ""}
      <h3>购买前注意事项</h3>
      <ul>
        ${ap.precautions.map((p) => `<li>${escapeHtml(p)}</li>`).join("\n")}
      </ul>

      <h2 id="faq">常见问题（FAQ）</h2>
      <div class="faq-list" style="margin-bottom:1.5rem;">
        ${
          BRAND_PROFILES[ap.slug]
            ? BRAND_PROFILES[ap.slug].brandFaq
                .map(
                  (item) => `<div class="faq-item">
          <h3>${escapeHtml(item.q)}</h3>
          <p>${escapeHtml(item.a)}</p>
        </div>`
                )
                .join("\n        ")
            : ""
        }
        <div class="faq-item">
          <h3>${escapeHtml(ap.name)} 值得直接购买年付套餐吗？</h3>
          <p>不建议初次体验直接购买年付。无论历史口碑如何，机场行业均存在线路波动和域名变更可能，先通过月付验证本地运营商适配性更为安全。</p>
        </div>
        <div class="faq-item">
          <h3>为什么这篇评测没有给出具体测速 Mbps 截图？</h3>
          <p>本站遵循严格的内容核验规范，在未进行多城市多宽带连续实测前，不生成或引用无法溯源的测速截图，所有未实测参数统一标为“尚未核实”。</p>
        </div>
      </div>

      <h2 id="compare-links">相关机场比较、数据来源与核验日期</h2>
      <p>你可以将 <strong>${escapeHtml(ap.name)}</strong> 与其他同类品牌放入 <a href="${rel(filePath, "compare/index.html")}">机场横向对比工具</a>，或直接查看以下相关品牌评测：</p>
      <ul>
        ${otherAirports
          .map(
            (o) =>
              `<li><a href="${rel(filePath, `review/${o.slug}/index.html`)}">${escapeHtml(o.name)} 独立评测</a>（${escapeHtml(o.lineType)}）</li>`
          )
          .join("\n")}
      </ul>
      <p><strong>数据来源：</strong>${escapeHtml(ap.sources.join("；"))}</p>
      <p style="margin-bottom:0;"><strong>最后核验日期：</strong>${escapeHtml(ap.lastVerified || SITE_CONFIG.lastUpdated)}</p>
      <section class="related-reading-box" aria-label="延伸专题与阅读">
        <h2>相关推荐专题、品牌对比与选型指南</h2>
        <ul class="related-reading-grid">
          ${topicLinks
            .map((t) => `<li><a href="${rel(filePath, t.path)}">${escapeHtml(t.label)}</a></li>`)
            .join("\n          ")}
          ${
            BRAND_PROFILES[ap.slug]
              ? BRAND_PROFILES[ap.slug].relatedArticles
                  .map((a) => `<li><a href="${rel(filePath, a.path)}">${escapeHtml(a.label)}</a></li>`)
                  .join("\n          ")
              : ""
          }
          <li><a href="${rel(filePath, "ranking/value/index.html")}">每 GB 性价比排行榜</a></li>
          <li><a href="${rel(filePath, "blog/how-to-read-airport-reviews/index.html")}">如何客观阅读机场评测文章</a></li>
          <li><a href="${rel(filePath, "guides/index.html")}">客户端安装与订阅导入教程（30 篇）</a></li>
        </ul>
      </section>
      ${renderPrevNextPager(
        filePath,
        {
          dirLabel: `上一篇评测（${idx === 0 ? AIRPORTS.length : idx}/${AIRPORTS.length}）`,
          title: `${prevAp.name} 独立评测`,
          path: `review/${prevAp.slug}/index.html`,
        },
        {
          dirLabel: `下一篇评测（${idx === AIRPORTS.length - 1 ? 1 : idx + 2}/${AIRPORTS.length}）`,
          title: `${nextAp.name} 独立评测`,
          path: `review/${nextAp.slug}/index.html`,
        },
        { label: "返回评测中心总览", path: "review/index.html" },
        { label: "查看基础资料页", path: `airport/${ap.slug}/index.html` }
      )}
    </article>
    ${sidebar}
  </div>
</div>`;

      pages.push({
        filePath,
        canonicalPath: `/review/${ap.slug}/`,
        lastmod: ap.lastVerified || SITE_CONFIG.lastUpdated,
        title: meta.title,
        description: meta.description,
        html: renderPageShell(meta, bodyHtml),
        searchKeywords: `${ap.name} 评测 怎么样 价格 套餐 ${ap.lineType}`,
      });
    }
  });

  return pages;
}
