import { AIRPORTS, SITE_CONFIG, type Airport, type Plan } from "../data/airports.js";
import {
  escapeHtml,
  getLowestVerifiedPerGbPlan,
  getMonthlyStarterPlan,
  getTransparencyScore,
  rel,
  renderAirportCard,
  renderPageShell,
  renderSidebar,
  type PageMeta,
} from "../templates/layout.js";

export interface GeneratedPage {
  filePath: string;
  canonicalPath: string;
  lastmod: string;
  robots?: string;
  title: string;
  description: string;
  html: string;
  searchKeywords: string;
  featuredInSearch?: boolean;
}

function getSortedOverallAirports(): Airport[] {
  return [...AIRPORTS];
}

interface ValueRow {
  airport: Airport;
  plan: Plan;
  perGb: number;
}

function getSortedValueRows(): ValueRow[] {
  const rows: ValueRow[] = [];
  for (const ap of AIRPORTS) {
    for (const p of ap.plans) {
      if (
        p.verifiedForValueRanking &&
        p.monthlyEquivalentPrice !== null &&
        p.monthlyEquivalentTrafficGb !== null &&
        p.monthlyEquivalentTrafficGb > 0
      ) {
        rows.push({
          airport: ap,
          plan: p,
          perGb: p.monthlyEquivalentPrice / p.monthlyEquivalentTrafficGb,
        });
      }
    }
  }
  return rows.sort((a, b) => a.perGb - b.perGb);
}

export function buildHomeAndTopicPages(): GeneratedPage[] {
  const pages: GeneratedPage[] = [];

  // =========================================================================
  // 1. 首页 (index.html) - 严格按 Section 5.1 的 13 个板块顺序构建
  // =========================================================================
  {
    const filePath = "index.html";
    const overallSorted = getSortedOverallAirports();

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "新手选择 VPN 机场和梯子推荐优先看哪些指标？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "新手应优先关注三项可核验指标：一是是否支持按月付费（降低失联风险），二是是否提供标准协议（Trojan、Shadowsocks、VLESS）以适配 Clash Verge Rev 或 Shadowrocket，三是节点倍率与套餐可用流量是否清晰透明。",
          },
        },
        {
          "@type": "Question",
          name: "为什么机场推荐中很少建议直接购买年付套餐？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "跨境代理服务属于高度动态行业，域名切换、上游线路调整甚至停止服务的情况客观存在。先通过月付或小额季付验证本地宽带晚高峰连通性，再结合至少两家不同团队的服务作为备用，是更稳妥的策略。",
          },
        },
        {
          "@type": "Question",
          name: "性价比机场的每 GB 单价应该怎么计算？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "每 GB 成本等于月均套餐价格除以折算倍率后的实际可用月流量。计算时必须把月付与年付分开比较，并将不限时按量流量包单独归类，避免把高倍率节点算作同等有效流量。",
          },
        },
        {
          "@type": "Question",
          name: "传统 VPN 与机场节点有什么核心区别？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "传统 VPN 通常提供单一官方客户端与固定加密隧道，适合跨区基础保护；而机场服务基于订阅链接和轻量代理协议（如 Trojan、Shadowsocks、VLESS），配合分流规则后国内外网站互不干扰，国内访问延迟通常更低。",
          },
        },
      ],
    };

    const itemListSchema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "2026 机场推荐与综合排行",
      itemListElement: overallSorted.map((ap, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: ap.name,
        url: `${SITE_CONFIG.baseUrl}/airport/${ap.slug}/`,
      })),
    };

    const cardsHtml = AIRPORTS.map((ap) => renderAirportCard(filePath, ap)).join("\n");
    const rankingRowsHtml = overallSorted
      .map((ap, index) => {
        const starter = getMonthlyStarterPlan(ap);
        const priceTxt = starter ? `¥${starter.price}/月` : "尚未核实";
        const trafficTxt = starter ? `${starter.trafficGb} GB/月` : "尚未核实";
        return `<tr>
  <td><span class="rank-num">${index + 1}</span></td>
  <td><strong><a href="${rel(filePath, `airport/${ap.slug}/index.html`)}">${escapeHtml(ap.name)}</a></strong><br><small style="color:#64748b;">${escapeHtml(ap.testStatusLabel)}</small></td>
  <td>${escapeHtml(priceTxt)}</td>
  <td>${escapeHtml(trafficTxt)}</td>
  <td>${escapeHtml(ap.lineType)}</td>
  <td>${escapeHtml(ap.suitableFor.slice(0, 2).join("、"))}</td>
  <td style="white-space:nowrap;"><a class="btn btn-sm btn-primary" href="${escapeHtml(ap.affiliateUrl)}" target="_blank" rel="sponsored noopener noreferrer">直达官网</a> <a href="${rel(filePath, `review/${ap.slug}/index.html`)}" style="margin-left:0.4rem;">评测</a> · <a href="${rel(filePath, `airport/${ap.slug}/index.html`)}">资料</a></td>
</tr>`;
      })
      .join("\n");

    const meta: PageMeta = {
      filePath,
      canonicalPath: "/",
      title: "机场推荐与 VPN 节点选购指南（2026）：性价比梯子排行、评测与对比 - 机场维度",
      description:
        "机场维度专注中文用户的机场推荐与 VPN 节点参数核验，提供性价比机场排行、独立评测、多品牌横向对比、Windows/iOS/Android 客户端教程及知识百科。",
      h1: "2026 机场推荐与 VPN 节点选购指南：结构化核验、排行与对比",
      activeNav: "home",
      schemas: [itemListSchema, faqSchema],
    };

    const bodyHtml = `
<!-- Section 2: Hero -->
<section class="hero">
  <div class="container">
    <span class="hero-badge">信息透明度优先 · 公开数据核验日期 ${SITE_CONFIG.lastUpdated}</span>
    <h1>${escapeHtml(meta.h1)}</h1>
    <p class="hero-lead">寻找靠谱的<strong>机场推荐</strong>、稳定<strong>机场节点</strong>或高<strong>性价比机场</strong>，核心不在于盲目对比宣传速度，而在于核对套餐折算单价、传输协议兼容性、线路架构以及月付试错成本。本站整理主流 <strong>VPN 机场</strong>公开参数，助你直接做出更稳妥的<strong>梯子推荐</strong>与<strong>VPN 推荐</strong>决策。</p>
    <div class="hero-actions">
      <a class="btn btn-primary" href="${rel(filePath, "recommend/index.html")}">按需求查看机场推荐专题</a>
      <a class="btn btn-secondary" href="${rel(filePath, "ranking/value/index.html")}">查看每 GB 性价比排行</a>
      <a class="btn btn-secondary" href="${rel(filePath, "compare/index.html")}">打开 2–4 家横向比较工具</a>
    </div>
    <div class="hero-note">核验声明：本站严格区分“官方公开资料”与“实测结果”。当前数据库中的价格与线路参数均来源于公开参考整理，未实测的晚高峰速率与并发限制均标注为“尚未核实”。</div>
  </div>
</section>

<!-- Section 3: 快速答案 -->
<section class="section">
  <div class="container">
    <div class="section-header">
      <h2>快速答案：选机场前先看这 4 条结论</h2>
      <p>直接回答搜索用户最关心的核心选购问题</p>
    </div>
    <div class="grid-4">
      <div class="card">
        <h3 class="card-title">新手应该如何选择？</h3>
        <p style="font-size:0.92rem;margin-bottom:0;">优先选择支持 <strong>Trojan / VLESS / Shadowsocks</strong> 标准协议、提供 <strong>¥4.9–¥25 月付起步</strong>的机场，搭配 Clash Verge Rev 或 Shadowrocket，切忌首单直接年付。</p>
      </div>
      <div class="card">
        <h3 class="card-title">哪些因素最值得关注？</h3>
        <p style="font-size:0.92rem;margin-bottom:0;">重点核查四项：计费周期灵活性、节点地区（港/日/新/美）、是否标注倍率（1x 最直观），以及并发设备上限与优惠券条款。</p>
      </div>
      <div class="card">
        <h3 class="card-title">如何判断套餐是否划算？</h3>
        <p style="font-size:0.92rem;margin-bottom:0;">用 <code>月均价格 ÷ 实际可用流量</code> 计算每 GB 成本。常规专线与中转月付区间约 ¥0.04–¥0.20/GB；注意区分年付折算价与不限时流量包。</p>
      </div>
      <div class="card">
        <h3 class="card-title">购买前应该检查什么？</h3>
        <p style="font-size:0.92rem;margin-bottom:0;">确认支付方式安全性、在线设备数上限、是否需要强绑自研客户端，并准备至少两家不同团队的 <strong>VPN 节点</strong>互为备用。</p>
      </div>
    </div>
  </div>
</section>

<!-- Section 4: 精选推荐 -->
<section class="section section-muted">
  <div class="container">
    <div class="section-header">
      <div>
        <h2>精选推荐：统一数据库收录品牌</h2>
        <p>所有价格、协议与核验状态均直接读取自结构化数据库，无虚构测速跑分</p>
      </div>
      <a class="more-link" href="${rel(filePath, "recommend/index.html")}">查看全部推荐专题 →</a>
    </div>
    <div class="grid-3">
      ${cardsHtml}
    </div>
  </div>
</section>

<!-- Section 5: 综合排行榜 -->
<section class="section">
  <div class="container">
    <div class="section-header">
      <div>
        <h2>综合排行榜（按编辑部推荐顺位）</h2>
        <p>排序依据：结合公开架构、价格门槛、协议兼容及站内推荐优先级排序（<a href="${rel(filePath, "editorial-policy/index.html")}">查看编辑政策与评分规则</a>）</p>
      </div>
      <a class="more-link" href="${rel(filePath, "ranking/overall/index.html")}">完整综合榜与分榜 →</a>
    </div>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>排名</th>
            <th>品牌与状态</th>
            <th>月付起步参考</th>
            <th>入门月流量</th>
            <th>线路架构</th>
            <th>适合人群</th>
            <th>详情与官网</th>
          </tr>
        </thead>
        <tbody>
          ${rankingRowsHtml}
        </tbody>
      </table>
    </div>
  </div>
</section>

<!-- Section 6: 按需求选择 -->
<section class="section section-muted">
  <div class="container">
    <div class="section-header">
      <div>
        <h2>按需求选择：六大核心专题入口</h2>
        <p>针对不同预算与使用场景匹配对应的机场节点与套餐策略</p>
      </div>
      <a class="more-link" href="${rel(filePath, "recommend/index.html")}">专题总览 →</a>
    </div>
    <div class="grid-3">
      <div class="card">
        <h3 class="card-title"><a href="${rel(filePath, "recommend/budget/index.html")}">低预算与高性价比</a></h3>
        <p style="font-size:0.92rem;margin-bottom:0;">汇总月付 ¥15–¥25 入门与每 GB 成本较低的梯子方案，适合学生党与日常轻中度浏览。</p>
      </div>
      <div class="card">
        <h3 class="card-title"><a href="${rel(filePath, "recommend/premium/index.html")}">高端 IPLC / IEPL 专线</a></h3>
        <p style="font-size:0.92rem;margin-bottom:0;">聚焦多线 BGP 接入与过境专线，适合跨境外贸、远程开发与高可靠性要求场景。</p>
      </div>
      <div class="card">
        <h3 class="card-title"><a href="${rel(filePath, "recommend/beginner/index.html")}">新手入门零门槛</a></h3>
        <p style="font-size:0.92rem;margin-bottom:0;">优先标准订阅与清晰客户端引导，配合图文教程快速完成电脑和手机连接。</p>
      </div>
      <div class="card">
        <h3 class="card-title"><a href="${rel(filePath, "recommend/stable/index.html")}">稳定性优先策略</a></h3>
        <p style="font-size:0.92rem;margin-bottom:0;">从运营周期、多线冗余与“主用 + 备用”组合角度分析如何降低断连与失联风险。</p>
      </div>
      <div class="card">
        <h3 class="card-title"><a href="${rel(filePath, "recommend/ai/index.html")}">AI 服务专用（ChatGPT / Claude）</a></h3>
        <p style="font-size:0.92rem;margin-bottom:0;">解析 AI 风控对节点纯净度与地区的要求，避免频繁验证码或账号异常触发。</p>
      </div>
      <div class="card">
        <h3 class="card-title"><a href="${rel(filePath, "recommend/streaming/index.html")}">流媒体解锁（Netflix / TikTok）</a></h3>
        <p style="font-size:0.92rem;margin-bottom:0;">介绍原生 IP 与 DNS 解锁原理，以及高倍率节点对 4K 视频流量的消耗影响。</p>
      </div>
    </div>
  </div>
</section>

<!-- Section 7: 机场比较 -->
<section class="section">
  <div class="container">
    <div class="callout callout-info" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1.25rem;">
      <div style="max-width:740px;">
        <h2 style="margin-bottom:0.45rem;">机场参数横向比较工具（支持 2–4 家并排对比）</h2>
        <p style="margin-bottom:0;">不确定在微风网络、隐形人、无忧、飞猫云、灵猫或暮光网络等 14 家品牌之间怎么选？使用交互式对比工具，直接对比价格、流量、每 GB 成本、协议、地区、优惠码与尚未核实项。</p>
      </div>
      <a class="btn btn-primary" href="${rel(filePath, "compare/index.html")}">进入横向对比工具</a>
    </div>
  </div>
</section>

<!-- Section 8: 最新深度评测 -->
<section class="section section-muted">
  <div class="container">
    <div class="section-header">
      <div>
        <h2>最新独立机场评测</h2>
        <p>每篇评测均遵循 17 项标准模板，严格标注公开资料与未核实字段</p>
      </div>
      <a class="more-link" href="${rel(filePath, "review/index.html")}">查看评测中心 →</a>
    </div>
    <div class="grid-3">
      ${AIRPORTS.slice(0, 3)
        .map(
          (ap) => `<article class="card">
        <div class="card-meta"><span class="badge badge-blue">独立评测</span><span>核验：${ap.lastVerified}</span></div>
        <h3 class="card-title"><a href="${rel(filePath, `review/${ap.slug}/index.html`)}">${escapeHtml(ap.name)} 深度评测与核验</a></h3>
        <p style="font-size:0.92rem;">${escapeHtml(ap.description)}</p>
        <a class="more-link" style="margin-top:auto;" href="${rel(filePath, `review/${ap.slug}/index.html`)}">阅读完整 17 项评测 →</a>
      </article>`
        )
        .join("\n")}
    </div>
  </div>
</section>

<!-- Section 9: 教程中心 -->
<section class="section">
  <div class="container">
    <div class="section-header">
      <div>
        <h2>新手客户端使用教程中心</h2>
        <p>覆盖 Windows、Android、iOS 与 macOS 主流开源及成熟客户端</p>
      </div>
      <a class="more-link" href="${rel(filePath, "guides/index.html")}">全部客户端教程 →</a>
    </div>
    <div class="grid-4">
      <article class="card">
        <h3 class="card-title"><a href="${rel(filePath, "guides/windows/index.html")}">Windows 教程</a></h3>
        <p style="font-size:0.9rem;margin-bottom:0;">Clash Verge Rev 与 v2rayN 下载、订阅导入及 TUN 模式配置。</p>
      </article>
      <article class="card">
        <h3 class="card-title"><a href="${rel(filePath, "guides/android/index.html")}">Android 教程</a></h3>
        <p style="font-size:0.9rem;margin-bottom:0;">Clash Meta for Android 与 v2rayNG 分流设置与省电优化。</p>
      </article>
      <article class="card">
        <h3 class="card-title"><a href="${rel(filePath, "guides/ios/index.html")}">iOS 小火箭教程</a></h3>
        <p style="font-size:0.9rem;margin-bottom:0;">Shadowrocket 下载准备、订阅拉取及智能分流规则设置。</p>
      </article>
      <article class="card">
        <h3 class="card-title"><a href="${rel(filePath, "guides/macos/index.html")}">macOS 教程</a></h3>
        <p style="font-size:0.9rem;margin-bottom:0;">Mac 上安装 Clash Verge Rev、授予 Helper 权限与命令行代理。</p>
      </article>
    </div>
  </div>
</section>

<!-- Section 10: 知识百科 -->
<section class="section section-muted">
  <div class="container">
    <div class="section-header">
      <div>
        <h2>知识百科：读懂机场参数背后的技术含义</h2>
        <p>搞清楚专线、协议、倍率和原生 IP，避免被商家营销术语误导</p>
      </div>
      <a class="more-link" href="${rel(filePath, "glossary/index.html")}">进入知识百科 →</a>
    </div>
    <div class="grid-3">
      <article class="card">
        <h3 class="card-title"><a href="${rel(filePath, "glossary/iplc-iepl/index.html")}">什么是 IPLC 与 IEPL 专线？</a></h3>
        <p style="font-size:0.9rem;margin-bottom:0;">解析内网过境专线与普通公网直连、BGP 中继的延迟及稳定性差异。</p>
      </article>
      <article class="card">
        <h3 class="card-title"><a href="${rel(filePath, "glossary/protocols-ss-trojan-vless/index.html")}">SS / Trojan / VLESS / Hy2 区别</a></h3>
        <p style="font-size:0.9rem;margin-bottom:0;">对比主流传输协议的伪装特性、客户端兼容度与适用场景。</p>
      </article>
      <article class="card">
        <h3 class="card-title"><a href="${rel(filePath, "glossary/traffic-multiplier/index.html")}">什么是节点倍率与流量折算？</a></h3>
        <p style="font-size:0.9rem;margin-bottom:0;">为什么 100GB 套餐在 2x 节点下只能当 50GB 用？看懂倍率计费。</p>
      </article>
    </div>
  </div>
</section>

<!-- Section 11: 最新文章 -->
<section class="section">
  <div class="container">
    <div class="section-header">
      <div>
        <h2>最新选购指南与深度文章</h2>
        <p>围绕真实购买痛点编写的避坑与决策指南</p>
      </div>
      <a class="more-link" href="${rel(filePath, "blog/index.html")}">查看全部文章 →</a>
    </div>
    <div class="grid-3">
      <article class="card">
        <div class="card-meta"><span class="badge badge-gray">选购指南</span><span>${SITE_CONFIG.lastUpdated}</span></div>
        <h3 class="card-title"><a href="${rel(filePath, "blog/how-to-choose-airport/index.html")}">如何挑选靠谱的机场？购买前必查的 6 个核心维度</a></h3>
        <p style="font-size:0.9rem;margin-bottom:0;">不看虚假跑分图，从协议、线路、计费与备用策略拆解选型流程。</p>
      </article>
      <article class="card">
        <div class="card-meta"><span class="badge badge-gray">概念对比</span><span>${SITE_CONFIG.lastUpdated}</span></div>
        <h3 class="card-title"><a href="${rel(filePath, "blog/vpn-vs-airport/index.html")}">传统 VPN 与机场有什么区别？普通用户该如何选</a></h3>
        <p style="font-size:0.9rem;margin-bottom:0;">从协议架构、分流体验、多端兼容与成本维度全面比较两类工具。</p>
      </article>
      <article class="card">
        <div class="card-meta"><span class="badge badge-gray">性价比核算</span><span>${SITE_CONFIG.lastUpdated}</span></div>
        <h3 class="card-title"><a href="${rel(filePath, "blog/how-to-calculate-value/index.html")}">如何判断机场套餐是否划算？每 GB 单价与倍率核算公式</a></h3>
        <p style="font-size:0.9rem;margin-bottom:0;">识别“低价大流量”里的倍率陷阱与年付风险，算出真实使用成本。</p>
      </article>
    </div>
  </div>
</section>

<!-- Section 12: FAQ -->
<section class="section section-muted">
  <div class="container">
    <div class="section-header">
      <h2>常见问题解答（FAQ）</h2>
      <p>围绕机场推荐、VPN 节点与套餐选择的常见疑问</p>
    </div>
    <div class="faq-list">
      <div class="faq-item">
        <h3>1. 新手选择 VPN 机场和梯子推荐优先看哪些指标？</h3>
        <p>优先检查三点：第一，支持按月付费以便试错；第二，支持 Trojan、Shadowsocks 或 VLESS 等标准协议，能使用 Clash Verge Rev 或 Shadowrocket 等开源/主流客户端；第三，套餐流量与节点倍率标注清晰。</p>
      </div>
      <div class="faq-item">
        <h3>2. 为什么机场推荐中很少建议直接购买年付套餐？</h3>
        <p>任何机场服务都存在政策、线路上游或运维变动风险。先买 1 个月观察本地宽带晚高峰（20:00–23:00）稳定性，确认符合预期后再决定续费，并且常备 2 家不同团队的服务更稳妥。</p>
      </div>
      <div class="faq-item">
        <h3>3. 性价比机场的每 GB 单价应该怎么计算？</h3>
        <p>公式为：<code>月均费用 ÷ (标称月流量 ÷ 常用节点倍率)</code>。本站<a href="${rel(filePath, "ranking/value/index.html")}">性价比排行榜</a>严格区分月付、季付与年付，且不把不限时按量包混入月付排行。</p>
      </div>
      <div class="faq-item">
        <h3>4. 为什么本站不展示“跑分测速截图”或虚假用户评分？</h3>
        <p>不同城市、不同运营商（电信/联通/移动）在跨网晚高峰下的速度差异极大，单张截图往往不具普遍参考价值。按照我们的<a href="${rel(filePath, "editorial-policy/index.html")}">编辑政策</a>，未在本站环境实际连续测试的项目一律标为“尚未核实”。</p>
      </div>
    </div>
  </div>
</section>
`;

    pages.push({
      filePath,
      canonicalPath: "/",
      lastmod: SITE_CONFIG.lastUpdated,
      title: meta.title,
      description: meta.description,
      html: renderPageShell(meta, bodyHtml),
      searchKeywords: "机场推荐 机场节点 性价比机场 梯子推荐 vpn vpn机场 vpn节点 vpn推荐 首页",
      featuredInSearch: true,
    });
  }

  // =========================================================================
  // 2. 推荐专题总览 & 六大场景专题 (recommend/*)
  // =========================================================================
  {
    const filePath = "recommend/index.html";
    const meta: PageMeta = {
      filePath,
      canonicalPath: "/recommend/",
      title: "机场推荐专题分类：按预算、专线稳定性、AI 与流媒体需求筛选 - 机场维度",
      description:
        "按低预算、高端 IPLC/IEPL 专线、新手入门、稳定性优先、AI 服务（ChatGPT/Claude）与流媒体解锁六大场景筛选机场推荐方案。",
      h1: "按使用场景选择机场推荐方案",
      activeNav: "recommend",
      breadcrumbs: [
        { label: "首页", path: "index.html" },
        { label: "机场推荐" },
      ],
    };
    const bodyHtml = `
<section class="section">
  <div class="container">
    <h1>${escapeHtml(meta.h1)}</h1>
    <p class="hero-lead">没有一款机场能同时满足“极低价格”“顶级专线”“无限流量”和“全平台原生解锁”。先明确你的第一需求，再进入对应专题查看可核验的方案与避坑要点。</p>
    <div class="grid-3">
      <article class="card">
        <h2 class="card-title"><a href="${rel(filePath, "recommend/budget/index.html")}">低预算与高性价比专题</a></h2>
        <p>适合月预算 ¥15–¥25 的用户，重点对比入门门槛与每 GB 成本核算。</p>
        <a class="more-link" href="${rel(filePath, "recommend/budget/index.html")}">进入专题 →</a>
      </article>
      <article class="card">
        <h2 class="card-title"><a href="${rel(filePath, "recommend/premium/index.html")}">高端专线机场专题</a></h2>
        <p>面向跨境办公与高可靠性需求，聚焦 IPLC/IEPL 与多线 BGP 专线品牌。</p>
        <a class="more-link" href="${rel(filePath, "recommend/premium/index.html")}">进入专题 →</a>
      </article>
      <article class="card">
        <h2 class="card-title"><a href="${rel(filePath, "recommend/beginner/index.html")}">新手入门梯子专题</a></h2>
        <p>注重客户端开箱即用与通用订阅教程，帮助零基础用户快速上手。</p>
        <a class="more-link" href="${rel(filePath, "recommend/beginner/index.html")}">进入专题 →</a>
      </article>
      <article class="card">
        <h2 class="card-title"><a href="${rel(filePath, "recommend/stable/index.html")}">稳定性优先专题</a></h2>
        <p>关注运营年限、架构冗余以及如何构建“主用 + 备用”防失联组合。</p>
        <a class="more-link" href="${rel(filePath, "recommend/stable/index.html")}">进入专题 →</a>
      </article>
      <article class="card">
        <h2 class="card-title"><a href="${rel(filePath, "recommend/ai/index.html")}">AI 服务专用机场专题</a></h2>
        <p>针对 ChatGPT、Claude、Gemini 等工具挑选合适地区与风控风险较低的节点。</p>
        <a class="more-link" href="${rel(filePath, "recommend/ai/index.html")}">进入专题 →</a>
      </article>
      <article class="card">
        <h2 class="card-title"><a href="${rel(filePath, "recommend/streaming/index.html")}">流媒体解锁专题</a></h2>
        <p>梳理 Netflix、Disney+、TikTok 等平台对原生 IP 与流量消耗的实际要求。</p>
        <a class="more-link" href="${rel(filePath, "recommend/streaming/index.html")}">进入专题 →</a>
      </article>
    </div>
    <div class="callout callout-info" style="margin-top:2rem;">
      <strong>下一步建议：</strong>看完场景专题后，建议前往 <a href="${rel(filePath, "ranking/overall/index.html")}">机场综合排行榜</a> 或 <a href="${rel(filePath, "compare/index.html")}">参数对比工具</a> 交叉核对具体套餐。
    </div>
  </div>
</section>`;
    pages.push({
      filePath,
      canonicalPath: "/recommend/",
      lastmod: SITE_CONFIG.lastUpdated,
      title: meta.title,
      description: meta.description,
      html: renderPageShell(meta, bodyHtml),
      searchKeywords: "机场推荐 专题分类 梯子推荐 场景筛选",
      featuredInSearch: true,
    });
  }

  const topicConfigs: {
    slug: string;
    title: string;
    desc: string;
    h1: string;
    lead: string;
    airportIds: string[];
    checklist: string[];
    rankingLink: string;
    rankingLabel: string;
    guideLink: string;
    guideLabel: string;
  }[] = [
    {
      slug: "budget",
      title: "低预算性价比机场推荐：月付入门方案与每 GB 成本核算 - 机场维度",
      desc: "整理月付 ¥4.9–¥20 起步的低预算与高性价比机场参考方案，说明月付入门与年付折算的区别及选购注意点。",
      h1: "低预算与高性价比机场推荐",
      lead: "预算有限时，务必分清“纯月付低门槛”（如飞V ¥4.9/月、微风网络 ¥8/月、飞猫云 ¥16/月、无忧 ¥19/月）与“年付折算月价”（如飞猫云/萤火虫特惠年付档）。两者风险周期不同，新手建议先选月付。",
      airportIds: ["breezenet", "feiv", "feimaoyun", "firefly", "wuyou", "muguang", "lingdongcloud"],
      checklist: [
        "不要被年付折算价误导，初次体验建议优先选择月付起步（如飞V ¥4.9、微风网络 ¥8、飞猫云 ¥16、无忧 ¥19）。",
        "优先确认节点倍率是否为 1x，避免高倍率节点让实际可用流量缩水。",
        "如果追求超高单月流量性价比，可重点对比微风网络（¥8/200GB）与飞猫云畅享月付版（¥16/350GB）；需要应急不清零流量包可关注飞V ¥29 不限时档。",
      ],
      rankingLink: "ranking/budget/index.html",
      rankingLabel: "查看低预算与性价比排行榜",
      guideLink: "blog/how-to-calculate-value/index.html",
      guideLabel: "阅读《如何计算每 GB 真实成本》",
    },
    {
      slug: "premium",
      title: "高端 IPLC/IEPL 专线机场推荐：低延迟与高可靠性方案整理 - 机场维度",
      desc: "面向外贸办公、远程开发与稳定需求用户，整理采用 IEPL/IPLC 纯专线与高并发架构的机场参考资料与选购建议。",
      h1: "高端专线机场推荐：IPLC 与 IEPL 方案解析",
      lead: "高端专线机场的核心价值在于通过 IPLC/IEPL 内网过境专线与高并发端口降低公网拥堵带来的丢包与抖动，主流月付起步在 ¥20–¥30 区间。",
      airportIds: ["yinxingren", "flashleap", "lingmao", "kuajiecloud", "wavenet"],
      checklist: [
        "高端品牌同样受上游供应商及线路波动影响，建议先月付验证本地网络体验。",
        "外贸、代码拉取与多设备并发场景可重点关注隐形人（5–8 台设备）与浪网 WaveNet（5–8 台设备）。",
        "如关注纯 IPLC 专线与流媒体兼顾，可横向对比闪跃 FlashLeap、灵猫与跨界的基础档与高阶千兆档。",
      ],
      rankingLink: "ranking/stable/index.html",
      rankingLabel: "查看稳定性架构排行榜",
      guideLink: "glossary/iplc-iepl/index.html",
      guideLabel: "了解什么是 IPLC 与 IEPL 专线",
    },
    {
      slug: "beginner",
      title: "新手入门梯子与机场推荐：客户端简单、支持月付试用的方案 - 机场维度",
      desc: "为首次接触机场与 VPN 节点的新手整理入门方案：优先支持月付、兼容 Clash Verge Rev 或 Shadowrocket 并附完整配置教程。",
      h1: "新手入门机场与梯子推荐指南",
      lead: "新手选机场最容易踩两个坑：一是买完不知道怎么下载客户端、导入订阅；二是被低价年付吸引后遇到不适配本地网络的情况。选通用协议 + 月付起步最稳妥。",
      airportIds: ["breezenet", "feimaoyun", "wuyou", "muguang", "feiv", "lingdongcloud", "quanqiuyun", "firefly"],
      checklist: [
        "优先安装官方开源客户端：Windows/macOS 推荐 Clash Verge Rev，iOS 推荐 Shadowrocket（小火箭），Android 推荐 Clash Meta 或 v2rayNG。",
        "月付 ¥4.9–¥20 区间的新手友好选项（如微风网络、飞V、无忧、灵动云、全球云）均支持 Trojan/VLESS/SS 标准订阅。",
        "购买前先阅读本站对应系统的客户端图文教程，确认设备系统版本满足运行要求。",
      ],
      rankingLink: "ranking/overall/index.html",
      rankingLabel: "查看综合排行榜",
      guideLink: "guides/index.html",
      guideLabel: "进入客户端新手教程中心",
    },
    {
      slug: "stable",
      title: "稳定性优先 VPN 机场推荐：专线架构与公开运营记录分析 - 机场维度",
      desc: "从专线架构、协议鲁棒性与多品牌分散备份角度，梳理以稳定性为首要目标的 VPN 机场选型方法。",
      h1: "稳定性优先机场推荐：架构与风险控制",
      lead: "真正的稳定不仅取决于单一机场的 IPLC/IEPL 专线质量，更取决于你是否建立了“主力专线 + 不限时/低价备用”的双保险组合。",
      airportIds: ["yinxingren", "breezenet", "flashleap", "lingmao", "kuajiecloud", "wavenet", "wuyou", "muguang", "laddercloud"],
      checklist: [
        "重要工作与开发环境务必准备至少 2 家不同架构的机场（例如隐形人/闪跃作主力 + 飞V不限时包作备用），避免单点故障。",
        "关注服务商是否提供多协议冗余（如 Trojan + SS + VLESS/Hysteria2），应对不同地区宽带策略。",
        "注意：由于跨运营商晚高峰表现受地区宽带影响极大，本站未将“未实测速度”纳入评分，请通过月付自行实测。",
      ],
      rankingLink: "ranking/stable/index.html",
      rankingLabel: "查看稳定性架构参考榜",
      guideLink: "blog/monthly-vs-annual-plan/index.html",
      guideLabel: "阅读《月付 vs 年付防失联策略》",
    },
    {
      slug: "ai",
      title: "AI 服务专用机场节点推荐：ChatGPT、Claude 与 Gemini 适配说明 - 机场维度",
      desc: "介绍使用 ChatGPT、Claude 与 Gemini 时对机场节点地区、IP 纯净度及分流规则的要求，并整理公开提及支持 AI 的参考品牌。",
      h1: "AI 服务专用机场与节点选择指南",
      lead: "使用 ChatGPT、Claude 或 Gemini 时，频繁掉线或风控封号往往源于节点地区不支持（如香港 IP 通常无法直连部分 AI 服务）或共享 IP 滥用度过高。",
      airportIds: ["yinxingren", "breezenet", "wavenet", "lingmao"],
      checklist: [
        "香港节点通常对 OpenAI/Claude 限制较多，使用 AI 服务建议在客户端分流规则中指定日本、新加坡、台湾或美国节点。",
        "隐形人、微风网络、浪网 WaveNet 与灵猫等在参考资料中重点标注了 ChatGPT/Claude/Gemini 适配，但实时纯净度仍建议月付自测验证。",
        "对重要付费 AI 账号，建议固定单一低滥用区域节点登录，避免短时间内在多国 IP 间高频切换。",
      ],
      rankingLink: "ranking/overall/index.html",
      rankingLabel: "查看综合排行榜",
      guideLink: "blog/ai-node-selection-guide/index.html",
      guideLabel: "阅读《ChatGPT/Claude 节点选择详文》",
    },
    {
      slug: "streaming",
      title: "流媒体解锁机场推荐：Netflix、Disney+ 与 TikTok 节点说明 - 机场维度",
      desc: "解析流媒体平台如何识别代理 IP，对比公开标注支持原生 IP 解锁的机场方案，并提示 4K 观影流量消耗计算要点。",
      h1: "流媒体解锁机场与原生 IP 节点指南",
      lead: "观看 Netflix 非自制剧、Disney+、HBO 或运营海外 TikTok，对节点 IP 归属与解锁类型要求较高；同时高画质视频流量消耗大，需要关注每 GB 成本。",
      airportIds: ["breezenet", "yinxingren", "feimaoyun", "lingmao", "flashleap", "laddercloud", "quanqiuyun", "muguang"],
      checklist: [
        "1 小时 1080P 视频约消耗 1.5–3GB 流量，4K 视频可达 7GB 以上；重度观影可重点对比微风网络（200GB–500GB）与飞猫云（350GB）。",
        "部分节点仅在特定地区（如港/台/日/新/美/韩）提供流媒体解锁，购前或购后需结合客户端规则分组。",
        "原生 IP 与 DNS 解锁的稳定性会随版权方风控策略动态变动，切勿仅因某广告宣称“永久解锁”而盲目大额年付。",
      ],
      rankingLink: "ranking/value/index.html",
      rankingLabel: "查看每 GB 性价比排行榜",
      guideLink: "glossary/native-ip-streaming/index.html",
      guideLabel: "了解什么是原生 IP 与解锁原理",
    },
  ];

  for (const cfg of topicConfigs) {
    const filePath = `recommend/${cfg.slug}/index.html`;
    const matchedAirports = cfg.airportIds
      .map((id) => AIRPORTS.find((a) => a.id === id))
      .filter((x): x is Airport => Boolean(x));

    const meta: PageMeta = {
      filePath,
      canonicalPath: `/recommend/${cfg.slug}/`,
      title: cfg.title,
      description: cfg.desc,
      h1: cfg.h1,
      activeNav: "recommend",
      breadcrumbs: [
        { label: "首页", path: "index.html" },
        { label: "机场推荐", path: "recommend/index.html" },
        { label: cfg.h1 },
      ],
    };

    const bodyHtml = `
<section class="section">
  <div class="container">
    <h1>${escapeHtml(cfg.h1)}</h1>
    <p class="hero-lead">${escapeHtml(cfg.lead)}</p>
    <div class="callout callout-warn">
      <strong>资料核验提醒：</strong>以下候选名单均读取自统一机场数据库中的公开参考资料，实测速率与实时在线率标注为“尚未核实”。建议结合 <a href="${rel(filePath, cfg.rankingLink)}">${escapeHtml(cfg.rankingLabel)}</a> 与 <a href="${rel(filePath, "compare/index.html")}">横向对比工具</a> 进一步核查。
    </div>
    <h2>本场景推荐关注机场</h2>
    <div class="grid-3" style="margin-bottom:2rem;">
      ${matchedAirports.map((ap) => renderAirportCard(filePath, ap)).join("\n")}
    </div>
    <div class="grid-2">
      <div class="card">
        <h3>本场景选购核查清单</h3>
        <ul style="margin-bottom:0;">
          ${cfg.checklist.map((item) => `<li>${escapeHtml(item)}</li>`).join("\n")}
        </ul>
      </div>
      <div class="card">
        <h3>延伸阅读与工具入口</h3>
        <ul class="sidebar-links">
          <li><a href="${rel(filePath, cfg.rankingLink)}">${escapeHtml(cfg.rankingLabel)}</a></li>
          <li><a href="${rel(filePath, cfg.guideLink)}">${escapeHtml(cfg.guideLabel)}</a></li>
          <li><a href="${rel(filePath, "compare/index.html")}">打开 2–4 家机场横向对比工具</a></li>
          <li><a href="${rel(filePath, "recommend/index.html")}">返回机场推荐专题总览</a></li>
        </ul>
      </div>
    </div>
  </div>
</section>`;

    pages.push({
      filePath,
      canonicalPath: `/recommend/${cfg.slug}/`,
      lastmod: SITE_CONFIG.lastUpdated,
      title: meta.title,
      description: meta.description,
      html: renderPageShell(meta, bodyHtml),
      searchKeywords: `${cfg.h1} 机场推荐 ${matchedAirports.map((a) => a.name).join(" ")}`,
    });
  }

  // =========================================================================
  // 3. 排行榜体系 (ranking/index.html + 4 大排行榜)
  // =========================================================================
  {
    const filePath = "ranking/index.html";
    const meta: PageMeta = {
      filePath,
      canonicalPath: "/ranking/",
      title: "机场排行榜中心：综合榜、性价比榜、低预算榜与稳定性榜 - 机场维度",
      description:
        "机场维度四大专业排行榜：公开评分规则的综合榜、严格区分月付年付与倍率的每 GB 性价比榜、低预算榜与专线稳定性参考榜。",
      h1: "机场多维度排行榜（公开评分规则）",
      activeNav: "ranking",
      breadcrumbs: [
        { label: "首页", path: "index.html" },
        { label: "机场排行" },
      ],
    };
    const bodyHtml = `
<section class="section">
  <div class="container">
    <h1>${escapeHtml(meta.h1)}</h1>
    <p class="hero-lead">本站排行榜严格遵守“无实测不虚构测速分”原则：所有排序完全依据统一数据库中的公开可核验参数（套餐价格、流量倍率、协议兼容性、专线架构公开说明）自动计算或透明归类。</p>
    <div class="grid-2">
      <article class="card">
        <h2 class="card-title"><a href="${rel(filePath, "ranking/overall/index.html")}">1. 2026 机场综合排行榜</a></h2>
        <p>按线路架构说明（35 分）、定价透明度与门槛（35 分）、协议兼容性（30 分）三项可核验维度排序，不含虚构测速跑分。</p>
        <a class="btn btn-sm btn-primary" style="align-self:flex-start;" href="${rel(filePath, "ranking/overall/index.html")}">查看综合排行榜</a>
      </article>
      <article class="card">
        <h2 class="card-title"><a href="${rel(filePath, "ranking/value/index.html")}">2. 机场性价比排行榜（每 GB 成本）</a></h2>
        <p>自动计算公式：每 GB 单价 = 月均价格 ÷ 折算倍率后月流量。严格区分月付、季付与年付，排除未核实与不限时套餐。</p>
        <a class="btn btn-sm btn-primary" style="align-self:flex-start;" href="${rel(filePath, "ranking/value/index.html")}">查看性价比排行榜</a>
      </article>
      <article class="card">
        <h2 class="card-title"><a href="${rel(filePath, "ranking/budget/index.html")}">3. 低预算机场排行榜</a></h2>
        <p>聚焦月付或季付起步门槛最低的方案，方便学生党与轻度试错用户快速筛出 ¥25/月以内的可选项。</p>
        <a class="btn btn-sm btn-primary" style="align-self:flex-start;" href="${rel(filePath, "ranking/budget/index.html")}">查看低预算排行榜</a>
      </article>
      <article class="card">
        <h2 class="card-title"><a href="${rel(filePath, "ranking/stable/index.html")}">4. 机场稳定性架构参考榜</a></h2>
        <p>结合 IPLC/IEPL/BGP 专线公开架构与协议成熟度排序，同时明确声明实时晚高峰速度与丢包率属于尚未核实项目。</p>
        <a class="btn btn-sm btn-primary" style="align-self:flex-start;" href="${rel(filePath, "ranking/stable/index.html")}">查看稳定性参考榜</a>
      </article>
    </div>
  </div>
</section>`;
    pages.push({
      filePath,
      canonicalPath: "/ranking/",
      lastmod: SITE_CONFIG.lastUpdated,
      title: meta.title,
      description: meta.description,
      html: renderPageShell(meta, bodyHtml),
      searchKeywords: "机场排行榜 综合榜 性价比榜 低预算榜 稳定性榜",
      featuredInSearch: true,
    });
  }

  // 3.1 综合排行榜 (ranking/overall/index.html)
  {
    const filePath = "ranking/overall/index.html";
    const sorted = getSortedOverallAirports();
    const itemListSchema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "2026 机场综合排行榜",
      itemListElement: sorted.map((ap, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: ap.name,
        url: `${SITE_CONFIG.baseUrl}/review/${ap.slug}/`,
      })),
    };
    const meta: PageMeta = {
      filePath,
      canonicalPath: "/ranking/overall/",
      title: "2026 机场综合排行榜：基于公开可核验维度的客观排序 - 机场维度",
      description:
        "公开透明的 2026 机场综合排行榜：从线路架构、定价透明度与协议兼容性三项可核验维度评估，拒绝虚构测速跑分。",
      h1: "2026 机场综合排行榜",
      activeNav: "ranking",
      schemas: [itemListSchema],
      breadcrumbs: [
        { label: "首页", path: "index.html" },
        { label: "机场排行", path: "ranking/index.html" },
        { label: "综合排行榜" },
      ],
    };

    const rowsHtml = sorted
      .map((ap, i) => {
        const starter = getMonthlyStarterPlan(ap);
        const total = getTransparencyScore(ap);
        return `<tr>
  <td><span class="rank-num">${i + 1}</span></td>
  <td><strong><a href="${rel(filePath, `airport/${ap.slug}/index.html`)}">${escapeHtml(ap.name)}</a></strong><br><small style="color:#64748b;">${escapeHtml(ap.testStatusLabel)}</small></td>
  <td><strong>${total} / 100</strong><br><small style="color:#64748b;">架构${ap.transparencyMetrics.architectureScore} · 定价${ap.transparencyMetrics.valueClarityScore} · 协议${ap.transparencyMetrics.compatibilityScore}</small></td>
  <td>${starter ? `¥${starter.price}/月 (${starter.trafficGb}GB)` : "尚未核实"}</td>
  <td>${escapeHtml(ap.lineType)}</td>
  <td>${escapeHtml(ap.suitableFor.slice(0, 2).join("、"))}</td>
  <td style="white-space:nowrap;"><a class="btn btn-sm btn-primary" href="${escapeHtml(ap.affiliateUrl)}" target="_blank" rel="sponsored noopener noreferrer">直达官网</a> <a href="${rel(filePath, `review/${ap.slug}/index.html`)}" style="margin-left:0.4rem;">评测</a></td>
</tr>`;
      })
      .join("\n");

    const bodyHtml = `
<section class="section">
  <div class="container">
    <h1>${escapeHtml(meta.h1)}</h1>
    <div class="callout callout-info">
      <strong>快速结论：</strong>本综合排行榜按编辑部综合推荐顺位（1–14 位）排列，重点优先推荐 <strong>微风网络 Breezenet</strong>、<strong>暮光网络</strong>、<strong>飞猫云</strong>、<strong>无忧</strong> 与 <strong>灵猫</strong> 等兼具公开价格透明度与专线/优化架构的品牌；如需纯按“每 GB 单价”排序，请查看 <a href="${rel(filePath, "ranking/value/index.html")}">性价比排行榜</a>。
    </div>
    <h2>排名依据与公开参考维度（总分 100 分）</h2>
    <ul>
      <li><strong>综合推荐顺位：</strong>依据站点主推优先级、入门门槛友好度及协议/场景覆盖综合编排为第 1 至第 14 位。</li>
      <li><strong>公开维度参考分（100 分）：</strong>线路架构公开说明（35 分）+ 定价透明度与入门门槛（35 分）+ 协议与通用客户端兼容性（30 分），在表中一并展示供横向核对。</li>
      <li><strong>重要排除项：</strong>因本站未部署全国多运营商连续探针测速，<strong>实测速度与晚高峰丢包率不参与本榜评分</strong>，相关实测项均标记为“尚未核实”。</li>
    </ul>
    <h2>综合对比总表</h2>
    <div class="table-wrap" style="margin-bottom:2rem;">
      <table>
        <thead>
          <tr>
            <th>排名</th>
            <th>品牌</th>
            <th>公开维度参考分</th>
            <th>月付起步参考</th>
            <th>线路类型</th>
            <th>适合人群</th>
            <th>相关评测</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
    <h2>各品牌简介与适用人群</h2>
    <div class="grid-2" style="margin-bottom:1.5rem;">
      ${sorted
        .map(
          (ap) => `<div class="card">
        <h3><a href="${rel(filePath, `review/${ap.slug}/index.html`)}">${escapeHtml(ap.name)}</a></h3>
        <p>${escapeHtml(ap.description)}</p>
        <p style="margin-bottom:0;"><strong>适合人群：</strong>${escapeHtml(ap.suitableFor.join("、"))}</p>
      </div>`
        )
        .join("\n")}
    </div>
    <p style="font-size:0.88rem;color:#64748b;">更新时间：${SITE_CONFIG.lastUpdated} ｜ 数据来源：各品牌公开介绍及行业参考资料整理（见各品牌独立评测页“数据来源”章节）。查看 <a href="${rel(filePath, "ranking/value/index.html")}">性价比排行榜</a> 或 <a href="${rel(filePath, "compare/index.html")}">直接横向对比</a>。</p>
  </div>
</section>`;

    pages.push({
      filePath,
      canonicalPath: "/ranking/overall/",
      lastmod: SITE_CONFIG.lastUpdated,
      title: meta.title,
      description: meta.description,
      html: renderPageShell(meta, bodyHtml),
      searchKeywords: "机场综合排行榜 2026 机场排名 梯子推荐 公开评分规则",
      featuredInSearch: true,
    });
  }

  // 3.2 性价比排行榜 (ranking/value/index.html)
  {
    const filePath = "ranking/value/index.html";
    const valueRows = getSortedValueRows();
    const meta: PageMeta = {
      filePath,
      canonicalPath: "/ranking/value/",
      title: "机场性价比排行榜：每 GB 单价自动核算（区分月付、年付与倍率） - 机场维度",
      description:
        "严格区分月付、季付、年付及流量倍率的机场性价比排行榜：公开每 GB 单价计算公式，自动排除不限时与未核实套餐。",
      h1: "机场性价比排行榜（每 GB 成本核算）",
      activeNav: "ranking",
      breadcrumbs: [
        { label: "首页", path: "index.html" },
        { label: "机场排行", path: "ranking/index.html" },
        { label: "性价比排行榜" },
      ],
    };

    const rowsHtml = valueRows
      .map((row, idx) => {
        const cycleMap: Record<string, string> = {
          monthly: "月付",
          quarterly: "季付",
          annual: "年付",
        };
        return `<tr>
  <td><span class="rank-num">${idx + 1}</span></td>
  <td><strong><a href="${rel(filePath, `airport/${row.airport.slug}/index.html`)}">${escapeHtml(row.airport.name)}</a></strong></td>
  <td>${escapeHtml(row.plan.name)}</td>
  <td><span class="badge ${row.plan.billingCycle === "annual" ? "badge-warn" : "badge-blue"}">${cycleMap[row.plan.billingCycle] || row.plan.billingCycle}</span></td>
  <td>¥${row.plan.monthlyEquivalentPrice}/月</td>
  <td>${row.plan.monthlyEquivalentTrafficGb} GB（${row.plan.multiplier}x）</td>
  <td><strong>¥${row.perGb.toFixed(3)} / GB</strong></td>
  <td style="white-space:nowrap;"><a class="btn btn-sm btn-primary" href="${escapeHtml(row.airport.affiliateUrl)}" target="_blank" rel="sponsored noopener noreferrer">直达官网</a> <a href="${rel(filePath, `review/${row.airport.slug}/index.html`)}" style="margin-left:0.4rem;">评测</a></td>
</tr>`;
      })
      .join("\n");

    const bodyHtml = `
<section class="section">
  <div class="container">
    <h1>${escapeHtml(meta.h1)}</h1>
    <div class="callout callout-info">
      <strong>快速结论：</strong>若按周期套餐的“每 GB 单价”排序，<strong>微风网络 Breezenet</strong>（¥18/500GB 约 ¥0.036/GB、¥8/200GB 约 ¥0.040/GB）与 <strong>飞猫云</strong>（¥16/350GB 约 ¥0.046/GB）及 <strong>飞V</strong>（¥4.9/100GB 约 ¥0.049/GB）单价最低；常规专线月付多集中在 ¥0.12–¥0.20/GB 区间。
    </div>
    <h2>排名依据与折算规则</h2>
    <ul>
      <li><strong>核心公式：</strong><code>每 GB 单价 = 月均等效价格 ÷ (月均流量 ÷ 节点倍率)</code>。</li>
      <li><strong>月付与年付明确区分：</strong>表格中以标签明确区分“月付 / 年付”。飞猫云特惠档（约 ¥7/月）与萤火虫特惠档（约 ¥8/月）属于年付折算价格，承担整年预付风险，不可与纯月付直接等同推荐。</li>
      <li><strong>倍率与不限时套餐处理：</strong>飞V“不限时海量版（¥29 / 200GB）”属于永久不清零按量流量包，已从周期套餐自动排序中排除，不作为月付套餐混排。</li>
    </ul>
    <h2>已核验周期套餐每 GB 成本排序</h2>
    <div class="table-wrap" style="margin-bottom:1.5rem;">
      <table>
        <thead>
          <tr>
            <th>排名</th>
            <th>品牌</th>
            <th>套餐名称</th>
            <th>计费周期</th>
            <th>折合月价</th>
            <th>折算月流量</th>
            <th>每 GB 单价</th>
            <th>评测</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
    <div class="callout callout-warn">
      <strong>未参与周期自动排序的套餐说明：</strong>飞V“不限时海量版（¥29 / 200GB，流量永久不清零）”因不属于月付/年付周期订阅，未混入本表排序，适合作为断连应急备用包。
    </div>
    <p style="font-size:0.88rem;color:#64748b;">更新时间：${SITE_CONFIG.lastUpdated} ｜ 数据来源：统一数据库公开参考套餐参数。延伸阅读：<a href="${rel(filePath, "blog/how-to-calculate-value/index.html")}">如何判断机场套餐是否划算</a> ｜ <a href="${rel(filePath, "ranking/budget/index.html")}">查看低预算榜</a></p>
  </div>
</section>`;

    pages.push({
      filePath,
      canonicalPath: "/ranking/value/",
      lastmod: SITE_CONFIG.lastUpdated,
      title: meta.title,
      description: meta.description,
      html: renderPageShell(meta, bodyHtml),
      searchKeywords: "性价比机场 排行榜 每GB单价 月付 年付 倍率",
      featuredInSearch: true,
    });
  }

  // 3.3 低预算排行榜 (ranking/budget/index.html)
  {
    const filePath = "ranking/budget/index.html";
    const sortedBudget = [...AIRPORTS]
      .filter((ap) => getMonthlyStarterPlan(ap) !== null)
      .sort((a, b) => getMonthlyStarterPlan(a)!.price - getMonthlyStarterPlan(b)!.price);

    const meta: PageMeta = {
      filePath,
      canonicalPath: "/ranking/budget/",
      title: "低预算机场排行榜：入门月付套餐与基础流量对比 - 机场维度",
      description:
        "按最低月付入门支出排序的低预算机场排行榜：对比 ¥15–¥59 起步门槛、入门流量额度及新手避坑建议。",
      h1: "低预算机场排行榜",
      activeNav: "ranking",
      breadcrumbs: [
        { label: "首页", path: "index.html" },
        { label: "机场排行", path: "ranking/index.html" },
        { label: "低预算排行榜" },
      ],
    };

    const rowsHtml = sortedBudget
      .map((ap, idx) => {
        const starter = getMonthlyStarterPlan(ap)!;
        const perGb = starter.price / starter.trafficGb;
        return `<tr>
  <td><span class="rank-num">${idx + 1}</span></td>
  <td><strong><a href="${rel(filePath, `airport/${ap.slug}/index.html`)}">${escapeHtml(ap.name)}</a></strong></td>
  <td>${escapeHtml(starter.name)}</td>
  <td><strong>¥${starter.price}/月</strong></td>
  <td>${starter.trafficGb} GB/月</td>
  <td>¥${perGb.toFixed(2)}/GB</td>
  <td>${escapeHtml(ap.suitableFor.slice(0, 2).join("、"))}</td>
  <td style="white-space:nowrap;"><a class="btn btn-sm btn-primary" href="${escapeHtml(ap.affiliateUrl)}" target="_blank" rel="sponsored noopener noreferrer">直达官网</a> <a href="${rel(filePath, `review/${ap.slug}/index.html`)}" style="margin-left:0.4rem;">评测</a></td>
</tr>`;
      })
      .join("\n");

    const bodyHtml = `
<section class="section">
  <div class="container">
    <h1>${escapeHtml(meta.h1)}</h1>
    <div class="callout callout-info">
      <strong>快速结论：</strong>按纯月付最低实付门槛排序，<strong>飞V</strong>（¥4.9/月，100GB）与 <strong>微风网络 Breezenet</strong>（¥8/月，200GB）门槛最低；若看 ¥16–¥20 主流月付档，<strong>飞猫云</strong>（¥16/月，350GB）、<strong>萤火虫</strong>（¥16/月，160GB）与 <strong>无忧</strong>（¥19/月，100GB IPLC）各具特点。
    </div>
    <h2>排名依据</h2>
    <p>本榜仅以各品牌公开资料中<strong>可按月购买的最低起步套餐实付金额</strong>升序排列，避免把年付平均价伪装成低门槛月付。</p>
    <div class="table-wrap" style="margin-bottom:1.5rem;">
      <table>
        <thead>
          <tr>
            <th>排名</th>
            <th>品牌</th>
            <th>最低月付档位</th>
            <th>月付起步价</th>
            <th>包含流量</th>
            <th>该档每 GB 单价</th>
            <th>适合人群</th>
            <th>评测详情</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
    <p style="font-size:0.88rem;color:#64748b;">更新时间：${SITE_CONFIG.lastUpdated} ｜ 数据来源：统一数据库公开起步套餐。前往 <a href="${rel(filePath, "recommend/budget/index.html")}">低预算推荐专题</a> 或 <a href="${rel(filePath, "compare/index.html")}">对比工具</a>。</p>
  </div>
</section>`;

    pages.push({
      filePath,
      canonicalPath: "/ranking/budget/",
      lastmod: SITE_CONFIG.lastUpdated,
      title: meta.title,
      description: meta.description,
      html: renderPageShell(meta, bodyHtml),
      searchKeywords: "低预算机场 便宜机场 月付起步 排行榜",
    });
  }

  // 3.4 稳定性架构排行榜 (ranking/stable/index.html)
  {
    const filePath = "ranking/stable/index.html";
    const sortedStable = [...AIRPORTS].sort(
      (a, b) => b.transparencyMetrics.architectureScore - a.transparencyMetrics.architectureScore
    );
    const meta: PageMeta = {
      filePath,
      canonicalPath: "/ranking/stable/",
      title: "机场稳定性架构参考榜：基于 IPLC/IEPL 专线架构与运营周期整理 - 机场维度",
      description:
        "从 BGP 多线接入、IPLC/IEPL 专线公开架构与协议成熟度评估机场稳定性参考排序，明确标示未实测晚高峰速率。",
      h1: "机场稳定性架构参考排行榜",
      activeNav: "ranking",
      breadcrumbs: [
        { label: "首页", path: "index.html" },
        { label: "机场排行", path: "ranking/index.html" },
        { label: "稳定性参考榜" },
      ],
    };

    const rowsHtml = sortedStable
      .map(
        (ap, idx) => `<tr>
  <td><span class="rank-num">${idx + 1}</span></td>
  <td><strong><a href="${rel(filePath, `airport/${ap.slug}/index.html`)}">${escapeHtml(ap.name)}</a></strong></td>
  <td>${escapeHtml(ap.lineType)}</td>
  <td>${escapeHtml(ap.protocols.join(" / "))}</td>
  <td><span class="badge badge-warn">晚高峰实测：尚未核实</span></td>
  <td>${escapeHtml(ap.suitableFor.slice(0, 2).join("、"))}</td>
  <td style="white-space:nowrap;"><a class="btn btn-sm btn-primary" href="${escapeHtml(ap.affiliateUrl)}" target="_blank" rel="sponsored noopener noreferrer">直达官网</a> <a href="${rel(filePath, `review/${ap.slug}/index.html`)}" style="margin-left:0.4rem;">评测</a></td>
</tr>`
      )
      .join("\n");

    const bodyHtml = `
<section class="section">
  <div class="container">
    <h1>${escapeHtml(meta.h1)}</h1>
    <div class="callout callout-warn">
      <strong>重要实测声明：</strong>真正的网络稳定性必须结合你所在城市的电信/联通/移动宽带在晚高峰（20:00–23:00）的实际表现判断。本站当前未运行全国探针实测，本榜仅按<strong>公开线路架构说明（IPLC/IEPL/BGP 多线）与协议成熟度</strong>排序，实测延迟与丢包均标注为“尚未核实”。
    </div>
    <div class="callout callout-info">
      <strong>快速结论：</strong>在公开线路架构上，<strong>隐形人</strong>、<strong>闪跃 FlashLeap</strong>、<strong>微风网络</strong>、<strong>灵猫</strong>、<strong>跨界</strong> 与 <strong>无忧</strong> 均标注采用了 IEPL/IPLC 纯专线或全专线架构；同时建议搭配 <strong>飞V</strong> 不限时流量包或另一家独立品牌作为第二备用线路。
    </div>
    <div class="table-wrap" style="margin-bottom:1.5rem;">
      <table>
        <thead>
          <tr>
            <th>排名</th>
            <th>品牌</th>
            <th>公开线路架构</th>
            <th>传输协议</th>
            <th>实测状态</th>
            <th>适用场景</th>
            <th>评测</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
    <p style="font-size:0.88rem;color:#64748b;">更新时间：${SITE_CONFIG.lastUpdated} ｜ 数据来源：各品牌公开架构与协议文档整理。延伸：<a href="${rel(filePath, "glossary/iplc-iepl/index.html")}">什么是 IPLC 与 IEPL 专线？</a> ｜ <a href="${rel(filePath, "recommend/stable/index.html")}">稳定性优先专题</a></p>
  </div>
</section>`;

    pages.push({
      filePath,
      canonicalPath: "/ranking/stable/",
      lastmod: SITE_CONFIG.lastUpdated,
      title: meta.title,
      description: meta.description,
      html: renderPageShell(meta, bodyHtml),
      searchKeywords: "稳定机场 专线机场 IPLC IEPL 稳定性排行榜",
    });
  }

  // =========================================================================
  // 4. 机场横向对比工具 (compare/index.html)
  // =========================================================================
  {
    const filePath = "compare/index.html";
    const meta: PageMeta = {
      filePath,
      canonicalPath: "/compare/",
      title: "机场横向对比工具：价格、流量、每 GB 成本与协议参数并排比较 - 机场维度",
      description:
        "交互式机场横向比较工具：自由选择 2 至 4 家机场，从价格、套餐流量、每 GB 成本、节点地区、协议、AI 与流媒体支持并排对比。",
      h1: "机场参数横向比较工具",
      activeNav: "compare",
      extraScripts: ["js/compare.js"],
      breadcrumbs: [
        { label: "首页", path: "index.html" },
        { label: "机场对比" },
      ],
    };

    const staticFallbackRows = AIRPORTS.slice(0, 3)
      .map((ap) => {
        const starter = getMonthlyStarterPlan(ap);
        const best = getLowestVerifiedPerGbPlan(ap);
        const perGb = best
          ? `¥${(best.monthlyEquivalentPrice! / best.monthlyEquivalentTrafficGb!).toFixed(2)}/GB`
          : "尚未核实";
        return `<tr>
  <td><strong><a href="${rel(filePath, `airport/${ap.slug}/index.html`)}">${escapeHtml(ap.name)}</a></strong></td>
  <td>${starter ? `¥${starter.price}/月` : "尚未核实"}</td>
  <td>${starter ? `${starter.trafficGb} GB` : "尚未核实"}</td>
  <td>${perGb}</td>
  <td>${escapeHtml(ap.protocols.join(" / "))}</td>
  <td>${escapeHtml(ap.regions.slice(0, 4).join("、"))}</td>
</tr>`;
      })
      .join("\n");

    const bodyHtml = `
<section class="section">
  <div class="container">
    <h1>${escapeHtml(meta.h1)}</h1>
    <p class="hero-lead">从统一数据库中选择 <strong>2–4 家</strong>机场并排对比价格、流量、每 GB 成本、协议、地区、设备限制、AI 与流媒体支持及未核实项。移动端支持横向滑动查看。</p>

    <div class="compare-controls">
      <label for="compare-add-select" style="font-weight:600;">添加对比机场：</label>
      <select id="compare-add-select" class="compare-select"></select>
      <button type="button" id="compare-add-btn" class="btn btn-sm btn-primary">加入对比</button>
      <button type="button" id="compare-clear-btn" class="btn btn-sm btn-secondary">清空已选</button>
      <div id="compare-chips" class="compare-chips" style="margin-left:auto;"></div>
    </div>

    <p id="compare-status-msg" style="font-size:0.9rem;color:#64748b;margin-bottom:0.85rem;">正在加载统一数据库对比视图...</p>

    <div id="compare-table-container">
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>品牌</th>
              <th>月付起步</th>
              <th>入门流量</th>
              <th>最低核验每 GB 成本</th>
              <th>支持协议</th>
              <th>主要节点地区</th>
            </tr>
          </thead>
          <tbody>
            ${staticFallbackRows}
          </tbody>
        </table>
      </div>
    </div>

    <div class="callout callout-info" style="margin-top:1.75rem;">
      <strong>对比提示：</strong>如果你正在寻找更低入门单价或特定线路架构，建议结合 <a href="${rel(filePath, "ranking/value/index.html")}">性价比排行榜</a> 与 <a href="${rel(filePath, "review/index.html")}">独立评测报告</a> 共同参考。
    </div>
  </div>
</section>`;

    pages.push({
      filePath,
      canonicalPath: "/compare/",
      lastmod: SITE_CONFIG.lastUpdated,
      title: meta.title,
      description: meta.description,
      html: renderPageShell(meta, bodyHtml),
      searchKeywords: "机场对比 横向比较 机场价格比较 每GB成本对比",
      featuredInSearch: true,
    });
  }

  return pages;
}
