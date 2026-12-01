import { AIRPORTS, SITE_CONFIG, type Airport, type Plan } from "../data/airports.js";
import {
  escapeHtml,
  getLowestVerifiedPerGbPlan,
  getMonthlyStarterPlan,
  getTransparencyScore,
  rel,
  renderAirportCard,
  renderPageShell,
  renderPrevNextPager,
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

    const top3CardsHtml = overallSorted
      .slice(0, 3)
      .map((ap, i) => {
        const starter = getMonthlyStarterPlan(ap);
        const priceLabel = starter ? `¥${starter.price}/月起` : `约 ¥${ap.startingPrice}/月起`;
        const trafficLabel = starter ? `${starter.trafficGb} GB/月` : `${ap.plans[0]?.trafficGb || 0} GB/月`;
        return `<article class="card${i === 0 ? " spotlight-lead" : ""}">
  <div class="airport-card-top">
    <div>
      <span class="eyebrow">TOP ${i + 1} 编辑精选</span>
      <h3 class="card-title"><a href="${rel(filePath, `airport/${ap.slug}/index.html`)}">${escapeHtml(ap.name)}</a></h3>
    </div>
    <div class="airport-price">${escapeHtml(priceLabel)}</div>
  </div>
  <p style="font-size:0.9rem;">${escapeHtml(ap.tagline)}</p>
  <ul class="spec-list">
    <li><span class="spec-label">线路架构</span><span class="spec-val">${escapeHtml(ap.lineType)}</span></li>
    <li><span class="spec-label">起步流量</span><span class="spec-val">${escapeHtml(trafficLabel)}</span></li>
    <li><span class="spec-label">支持协议</span><span class="spec-val">${escapeHtml(ap.protocols.join(" / "))}</span></li>
    <li><span class="spec-label">并发设备</span><span class="spec-val">${escapeHtml(ap.deviceLimit)}</span></li>
  </ul>
  <div class="card-footer-actions">
    <a class="btn btn-sm btn-primary" href="${escapeHtml(ap.affiliateUrl)}" target="_blank" rel="sponsored noopener noreferrer">直达官网</a>
    <a class="btn btn-sm btn-secondary" href="${rel(filePath, `review/${ap.slug}/index.html`)}">独立评测</a>
    ${ap.couponCode ? `<button type="button" class="coupon-pill copy-contact-btn" data-copy="${escapeHtml(ap.couponCode)}" title="点击复制优惠码 ${escapeHtml(ap.couponCode)}">券: ${escapeHtml(ap.couponCode)}</button>` : ""}
  </div>
</article>`;
      })
      .join("\n");

    const rankingRowsHtml = overallSorted
      .map((ap, index) => {
        const starter = getMonthlyStarterPlan(ap);
        const priceTxt = starter ? `¥${starter.price}/月` : "尚未核实";
        const trafficTxt = starter ? `${starter.trafficGb} GB/月` : "尚未核实";
        const catsAttr = ap.categories.join(",");
        return `<tr data-cats="${escapeHtml(catsAttr)}">
  <td><span class="rank-num${index < 3 ? " top3" : ""}">${index + 1}</span></td>
  <td>
    <strong><a href="${rel(filePath, `airport/${ap.slug}/index.html`)}">${escapeHtml(ap.name)}</a></strong>
    ${ap.couponCode ? ` <span class="badge badge-green">码: ${escapeHtml(ap.couponCode)}</span>` : ""}
    <br><small style="color:#64748b;">${escapeHtml(ap.protocols.join(" / "))} · ${escapeHtml(ap.deviceLimit)}</small>
  </td>
  <td><strong>${escapeHtml(priceTxt)}</strong></td>
  <td>${escapeHtml(trafficTxt)}</td>
  <td>${escapeHtml(ap.lineType)}</td>
  <td>${escapeHtml(ap.regions.slice(0, 4).join("·"))}</td>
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
      extraScripts: ["js/node-map.js"],
      schemas: [itemListSchema, faqSchema],
    };

    const bodyHtml = `
<!-- Section 2: Hero Split (杂志导语 + 动态全球节点拓扑图与多国家边栏) -->
<section class="hero-magazine">
  <div class="container hero-split">
    <div>
      <span class="hero-badge"><span class="pulse-dot" aria-hidden="true"></span> 信息透明度优先 · 公开数据核验 ${SITE_CONFIG.lastUpdated}</span>
      <h1>${escapeHtml(meta.h1)}</h1>
      <p class="hero-lead">寻找靠谱的<strong>机场推荐</strong>、稳定<strong>机场节点</strong>或高<strong>性价比机场</strong>，核心在于核对折算每 GB 单价、传输协议兼容性与月付试错成本。本站收录 14 家主流 <strong>VPN 机场</strong>公开参数与 100+ 篇原创<strong>梯子推荐</strong>与教程，助你快速决策。</p>
      <div class="hero-actions">
        <a class="btn btn-emerald" href="#overall-matrix">查看 1–14 综合对比矩阵</a>
        <a class="btn btn-ghost-dark" href="${rel(filePath, "compare/index.html")}">打开 2–4 家横向对比</a>
        <a class="btn btn-ghost-dark" href="${rel(filePath, "guides/index.html")}">30 篇客户端教程</a>
      </div>
      <div class="hero-note">核验声明：本站严格区分“公开参考资料”与“实测结果”。当前未实测的晚高峰跨网速度均标为“尚未核实”，绝不虚构跑分。</div>
    </div>

    <div id="node-hub-panel" class="node-hub-panel" aria-label="全球机场节点动态拓扑与国家分布">
      <div class="node-hub-head">
        <span class="node-hub-title"><span class="pulse-dot" aria-hidden="true"></span> 全球节点拓扑交互视图（点击右侧国家查看适用场景与品牌）</span>
        <span style="color:#94a3b8;font-size:0.76rem;">8 大核心落地区域</span>
      </div>
      <div class="node-hub-grid">
        <div class="map-stage">
          <svg viewBox="0 0 560 300" role="img" aria-label="全球代理节点路由拓扑动态示意图">
            <!-- 简化大陆与世界区域轮廓 -->
            <path class="map-land" d="M35,55 Q95,35 145,58 Q168,95 135,125 Q95,135 55,105 Z"/>
            <path class="map-land" d="M115,155 Q150,165 142,225 Q122,272 102,255 Q95,205 115,155 Z"/>
            <path class="map-land" d="M235,45 Q285,36 305,65 Q292,98 242,90 Q228,65 235,45 Z"/>
            <path class="map-land" d="M235,115 Q295,122 292,195 Q265,258 238,242 Q220,175 235,115 Z"/>
            <path class="map-land" d="M312,38 Q428,28 468,78 Q476,142 405,165 Q342,155 316,95 Z"/>
            <path class="map-land" d="M445,200 Q495,208 486,255 Q445,262 432,225 Z"/>

            <!-- 从中国大陆出口向各国的动态脉冲航线 -->
            <path class="map-arc" data-region="香港" d="M398,118 Q404,132 406,142"/>
            <path class="map-arc" data-region="台湾" d="M398,118 Q416,128 424,134"/>
            <path class="map-arc" data-region="日本" d="M398,118 Q438,98 462,102"/>
            <path class="map-arc" data-region="韩国" d="M398,118 Q425,96 442,95"/>
            <path class="map-arc" data-region="新加坡" d="M398,118 Q392,158 398,185"/>
            <path class="map-arc" data-region="美国" d="M398,118 Q250,42 108,88"/>
            <path class="map-arc" data-region="英国" d="M398,118 Q322,35 248,60"/>
            <path class="map-arc" data-region="德国" d="M398,118 Q336,48 278,68"/>

            <!-- 境内骨干入口基准点 -->
            <circle class="map-origin-dot" cx="398" cy="118" r="4.5"/>
            <text x="372" y="110" fill="#7dd3fc" font-size="9" font-weight="700">入口网关</text>

            <!-- 8 个动态国家节点 -->
            <g class="map-node-group" data-region="英国">
              <circle class="map-node-pulse" cx="248" cy="60" r="6"/>
              <circle class="map-node-dot" cx="248" cy="60" r="3.8"/>
              <text class="map-node-label" x="226" y="51">UK 英国</text>
            </g>
            <g class="map-node-group" data-region="德国">
              <circle class="map-node-pulse" cx="278" cy="68" r="6"/>
              <circle class="map-node-dot" cx="278" cy="68" r="3.8"/>
              <text class="map-node-label" x="284" y="72">DE 德国</text>
            </g>
            <g class="map-node-group" data-region="美国">
              <circle class="map-node-pulse" cx="108" cy="88" r="7"/>
              <circle class="map-node-dot" cx="108" cy="88" r="4.2"/>
              <text class="map-node-label" x="72" y="80">US 美国</text>
            </g>
            <g class="map-node-group" data-region="韩国">
              <circle class="map-node-pulse" cx="442" cy="95" r="6"/>
              <circle class="map-node-dot" cx="442" cy="95" r="3.6"/>
              <text class="map-node-label" x="434" y="85">KR 韩国</text>
            </g>
            <g class="map-node-group" data-region="日本">
              <circle class="map-node-pulse" cx="462" cy="102" r="7"/>
              <circle class="map-node-dot" cx="462" cy="102" r="4.2"/>
              <text class="map-node-label" x="470" y="106">JP 日本</text>
            </g>
            <g class="map-node-group" data-region="台湾">
              <circle class="map-node-pulse" cx="424" cy="134" r="6"/>
              <circle class="map-node-dot" cx="424" cy="134" r="3.6"/>
              <text class="map-node-label" x="432" y="138">TW 台湾</text>
            </g>
            <g class="map-node-group" data-region="香港">
              <circle class="map-node-pulse" cx="406" cy="142" r="7"/>
              <circle class="map-node-dot" cx="406" cy="142" r="4.2"/>
              <text class="map-node-label" x="366" y="154">HK 香港</text>
            </g>
            <g class="map-node-group" data-region="新加坡">
              <circle class="map-node-pulse" cx="398" cy="185" r="7"/>
              <circle class="map-node-dot" cx="398" cy="185" r="4.2"/>
              <text class="map-node-label" x="358" y="198">SG 新加坡</text>
            </g>
          </svg>
          <div style="display:flex;justify-content:space-between;font-size:0.72rem;color:#c7beb5;padding:0.2rem 0.4rem;">
            <span>● 冰蓝：境内接入入口</span>
            <span>● 琥珀金：境外落地区域节点</span>
          </div>
        </div>

        <div class="country-sidebar">
          <div class="country-list" aria-label="选择国家节点">
            <button type="button" class="country-btn active" data-region="香港"><span>🇭🇰 香港 HK</span><span>低延迟</span></button>
            <button type="button" class="country-btn" data-region="日本"><span>🇯🇵 日本 JP</span><span>全能</span></button>
            <button type="button" class="country-btn" data-region="新加坡"><span>🇸🇬 新加坡</span><span>AI/商</span></button>
            <button type="button" class="country-btn" data-region="台湾"><span>🇹🇼 台湾 TW</span><span>番剧</span></button>
            <button type="button" class="country-btn" data-region="美国"><span>🇺🇸 美国 US</span><span>全AI</span></button>
            <button type="button" class="country-btn" data-region="韩国"><span>🇰🇷 韩国 KR</span><span>联机</span></button>
            <button type="button" class="country-btn" data-region="英国"><span>🇬🇧 英国 UK</span><span>欧区</span></button>
            <button type="button" class="country-btn" data-region="德国"><span>🇩🇪 德国 DE</span><span>外贸</span></button>
          </div>
          <div id="country-detail-card" class="country-detail-card">
            <h3>香港节点（HK · 亚太低延迟首选）</h3>
            <p>物理距大陆最近，常规浏览、GitHub 与 4K 视频响应最快；注意 ChatGPT/Claude 与 TikTok 普遍屏蔽香港 IP。</p>
            <div style="font-size:0.76rem;color:#fde68a;">适用：日常主力 / 低延迟浏览 · 收录覆盖：14 家</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Section 3: 快速答案编辑要点条（去卡片堆叠） -->
<section class="section section-tight">
  <div class="container">
    <div class="quick-strip">
      <div class="quick-strip-item">
        <div class="quick-num">01 / 新手选型</div>
        <h3>先月付试错再续费</h3>
        <p style="font-size:0.87rem;margin:0;">选 Trojan/VLESS/SS 标准协议与 ¥4.9–¥25 月付档，配合 Clash Verge Rev 或小火箭，勿首单年付。</p>
      </div>
      <div class="quick-strip-item">
        <div class="quick-num">02 / 重点指标</div>
        <h3>倍率与并发设备上限</h3>
        <p style="font-size:0.87rem;margin:0;">核对节点是否 1x 计费、是否涵盖日/新/美（避开香港用 AI），以及 4–8 台同时在线上限。</p>
      </div>
      <div class="quick-strip-item">
        <div class="quick-num">03 / 成本核算</div>
        <h3>每 GB 真实单价公式</h3>
        <p style="font-size:0.87rem;margin:0;"><code>月均价 ÷ 折算可用流量</code>；区分年付折算与纯月付，不限时包仅作应急备用。</p>
      </div>
      <div class="quick-strip-item">
        <div class="quick-num">04 / 防失联</div>
        <h3>1 主力 + 1 备用组合</h3>
        <p style="font-size:0.87rem;margin:0;">准备两家不同线路架构的订阅互为备用，总月预算控制在 ¥25–¥30 即可大幅降低断网风险。</p>
      </div>
    </div>
  </div>
</section>

<!-- Section 4: 编辑部 Top 3 焦点推荐（精选展示，不重复平铺 14 张大卡片） -->
<section class="section section-surface">
  <div class="container">
    <div class="section-header">
      <div>
        <span class="eyebrow">EDITOR SPOTLIGHT</span>
        <h2>精选推荐：前三位焦点方案</h2>
        <p>完整 14 家品牌对比矩阵请见下方表格，避免重复卡片冗余堆叠</p>
      </div>
      <a class="more-link" href="${rel(filePath, "recommend/index.html")}">按六大需求专题筛选 →</a>
    </div>
    <div class="spotlight-grid">
      ${top3CardsHtml}
    </div>
  </div>
</section>

<!-- Section 5: 全站 1-14 综合对比矩阵（带实时筛选标签） -->
<section id="overall-matrix" class="section">
  <div class="container">
    <div class="section-header">
      <div>
        <span class="eyebrow">14 BRANDS MATRIX</span>
        <h2>综合排行榜（1–14 名完整参数矩阵）</h2>
        <p>严格按编辑推荐顺位排列，可按下方需求标签即时筛选（<a href="${rel(filePath, "editorial-policy/index.html")}">查看核验政策</a>）</p>
      </div>
      <a class="more-link" href="${rel(filePath, "ranking/value/index.html")}">查看每 GB 性价比榜 →</a>
    </div>

    <div id="matrix-controls" class="matrix-controls">
      <button type="button" class="btn btn-sm btn-primary" data-matrix-filter="all">全部 14 家</button>
      <button type="button" class="btn btn-sm btn-secondary" data-matrix-filter="budget">低预算性价比</button>
      <button type="button" class="btn btn-sm btn-secondary" data-matrix-filter="premium">IEPL / IPLC 专线</button>
      <button type="button" class="btn btn-sm btn-secondary" data-matrix-filter="ai">AI 适配</button>
      <button type="button" class="btn btn-sm btn-secondary" data-matrix-filter="streaming">流媒体解锁</button>
      <button type="button" class="btn btn-sm btn-secondary" data-matrix-filter="beginner">新手入门</button>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>排名</th>
            <th>品牌、协议与并发</th>
            <th>月付起步</th>
            <th>入门流量</th>
            <th>线路架构</th>
            <th>核心节点地区</th>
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

<!-- Section 6-12: 非对称双栏杂志主区（左：专题/评测流/文章与百科切换/折叠FAQ | 右：粘性工具与教程直达） -->
<section class="section section-surface">
  <div class="container magazine-grid">
    <div>
      <!-- 场景专题目录 -->
      <div class="section-header">
        <div>
          <span class="eyebrow">SCENARIO TOPICS</span>
          <h2>按需求选择六大场景专题</h2>
        </div>
        <a class="more-link" href="${rel(filePath, "recommend/index.html")}">全部专题 →</a>
      </div>
      <div class="topic-pills-grid">
        <a class="topic-row-link" href="${rel(filePath, "recommend/budget/index.html")}">
          <strong>低预算与高性价比推荐</strong>
          <span>月付 ¥4.9–¥20 入门与每 GB 成本核算</span>
        </a>
        <a class="topic-row-link" href="${rel(filePath, "recommend/premium/index.html")}">
          <strong>高端 IPLC / IEPL 纯专线</strong>
          <span>低抖动专线与 5–8 台多设备并发方案</span>
        </a>
        <a class="topic-row-link" href="${rel(filePath, "recommend/beginner/index.html")}">
          <strong>新手入门零门槛梯子</strong>
          <span>标准协议即插即用，配套图文教程</span>
        </a>
        <a class="topic-row-link" href="${rel(filePath, "recommend/stable/index.html")}">
          <strong>稳定性优先与双备组合</strong>
          <span>专线架构与“主力+不限时备用”策略</span>
        </a>
        <a class="topic-row-link" href="${rel(filePath, "recommend/ai/index.html")}">
          <strong>AI 服务专用节点（ChatGPT/Claude）</strong>
          <span>日/新/美节点分流锁定与防封号建议</span>
        </a>
        <a class="topic-row-link" href="${rel(filePath, "recommend/streaming/index.html")}">
          <strong>流媒体解锁（Netflix/TikTok）</strong>
          <span>原生 IP 与 4K 视频流量档位评估</span>
        </a>
      </div>

      <!-- 最新独立评测（杂志流列表） -->
      <div class="section-header">
        <div>
          <span class="eyebrow">INDEPENDENT REVIEWS</span>
          <h2>最新独立品牌评测（17 项核验报告）</h2>
        </div>
        <a class="more-link" href="${rel(filePath, "review/index.html")}">全部 14 篇评测 →</a>
      </div>
      <div class="editorial-feed">
        ${AIRPORTS.slice(0, 5)
          .map(
            (ap) => `<div class="feed-row">
          <div class="feed-row-head">
            <span class="badge badge-blue">独立评测</span>
            <h3><a href="${rel(filePath, `review/${ap.slug}/index.html`)}">${escapeHtml(ap.name)} 深度评测与核验报告</a></h3>
          </div>
          <p>${escapeHtml(ap.description)}</p>
        </div>`
          )
          .join("\n")}
      </div>

      <!-- 精选文章 & 知识百科 Tab 切换 -->
      <div class="section-header">
        <div>
          <span class="eyebrow">GUIDES & GLOSSARY</span>
          <h2>深度选购指南与术语百科</h2>
        </div>
        <a class="more-link" href="${rel(filePath, "blog/index.html")}">全部 100 篇文章 →</a>
      </div>
      <div class="tab-bar" data-tab-bar>
        <button type="button" class="btn btn-sm btn-primary" data-tab-target="blog">最新精选文章 (100 篇)</button>
        <button type="button" class="btn btn-sm btn-secondary" data-tab-target="glossary">网络知识百科 (5 篇)</button>
      </div>
      <div class="editorial-feed tab-panel" data-tab-panel="blog">
        <div class="feed-row">
          <div class="feed-row-head"><span class="badge badge-gray">选购维度</span><h3><a href="${rel(filePath, "blog/how-to-choose-airport/index.html")}">如何挑选靠谱的机场？购买前必查的 6 个核心维度</a></h3></div>
          <p>摆脱虚假跑分图，从协议、线路、计费周期与备用策略拆解选型流程。</p>
        </div>
        <div class="feed-row">
          <div class="feed-row-head"><span class="badge badge-gray">概念对比</span><h3><a href="${rel(filePath, "blog/vpn-vs-airport/index.html")}">传统 VPN 与机场有什么区别？普通用户该如何选</a></h3></div>
          <p>从传输协议、国内外毫秒级分流、多端兼容与费用维度全面比较。</p>
        </div>
        <div class="feed-row">
          <div class="feed-row-head"><span class="badge badge-gray">成本核算</span><h3><a href="${rel(filePath, "blog/how-to-calculate-value/index.html")}">如何判断机场套餐是否划算？每 GB 单价与倍率核算公式</a></h3></div>
          <p>识别低价文字游戏中的年付折算与倍率陷阱，算出真实单 GB 支出。</p>
        </div>
        <div class="feed-row">
          <div class="feed-row-head"><span class="badge badge-gray">10 元内对比</span><h3><a href="${rel(filePath, "blog/under-10-yuan-airports-analysis/index.html")}">月付 10 元以内怎么选？对比飞V（¥4.9）与微风网络（¥8）</a></h3></div>
          <p>实测数据外公开参数对比，帮你选出低成本月付试错与备用方案。</p>
        </div>
        <div class="feed-row">
          <div class="feed-row-head"><span class="badge badge-gray">双保险策略</span><h3><a href="${rel(filePath, "blog/two-airport-backup-matrix/index.html")}">2026 高性价比“1 主力 + 1 备用”组合：总月费控制在 ¥30 以内</a></h3></div>
          <p>跨线路架构组合示范，把单点维护导致的断网风险降至最低。</p>
        </div>
      </div>

      <div class="editorial-feed tab-panel hidden" data-tab-panel="glossary">
        <div class="feed-row">
          <div class="feed-row-head"><span class="badge badge-green">基础架构</span><h3><a href="${rel(filePath, "glossary/iplc-iepl/index.html")}">什么是 IPLC 与 IEPL 专线？和直连、BGP 中继有什么区别</a></h3></div>
          <p>剖析跨境内网通道的物理优势及为什么正规专线有成本下限。</p>
        </div>
        <div class="feed-row">
          <div class="feed-row-head"><span class="badge badge-green">传输协议</span><h3><a href="${rel(filePath, "glossary/protocols-ss-trojan-vless/index.html")}">Shadowsocks、Trojan、VLESS Reality 与 Hysteria 2 协议解析</a></h3></div>
          <p>对比四大主流协议在隐蔽伪装、移动端省电与弱网抗干扰上的侧重。</p>
        </div>
        <div class="feed-row">
          <div class="feed-row-head"><span class="badge badge-green">计费逻辑</span><h3><a href="${rel(filePath, "glossary/traffic-multiplier/index.html")}">什么是机场节点倍率？1x、2x 与 0.5x 如何影响可用流量</a></h3></div>
          <p>看懂扣费倍率规则，避免买到实际可用流量缩水的套餐。</p>
        </div>
        <div class="feed-row">
          <div class="feed-row-head"><span class="badge badge-green">账号安全</span><h3><a href="${rel(filePath, "glossary/subscription-link/index.html")}">什么是机场订阅链接？安全保管、重置与防泄漏指南</a></h3></div>
          <p>为什么订阅 Token 绝不能截图外泄或随意丢进陌生转换站。</p>
        </div>
        <div class="feed-row">
          <div class="feed-row-head"><span class="badge badge-green">解锁原理</span><h3><a href="${rel(filePath, "glossary/native-ip-streaming/index.html")}">什么是原生 IP 与 DNS 解锁？流媒体和 AI 识别机制解析</a></h3></div>
          <p>理清广播 IP 与双 ISP 原生落地对 Netflix、Disney+ 与 Claude 的影响。</p>
        </div>
      </div>

      <!-- 折叠手风琴 FAQ -->
      <div class="section-header" style="margin-top:2rem;">
        <div>
          <span class="eyebrow">FAQ</span>
          <h2>常见问题解答</h2>
        </div>
      </div>
      <div class="faq-list">
        <details class="faq-item" open>
          <summary>1. 新手选择 VPN 机场和梯子推荐优先看哪些指标？</summary>
          <p>优先检查三点：第一，支持按月付费以便试错；第二，支持 Trojan、Shadowsocks 或 VLESS 等标准协议，能使用 Clash Verge Rev 或 Shadowrocket 等开源/主流客户端；第三，套餐流量与节点倍率标注清晰。</p>
        </details>
        <details class="faq-item">
          <summary>2. 为什么机场推荐中很少建议直接购买年付套餐？</summary>
          <p>任何机场服务都存在政策、线路上游或运维变动风险。先买 1 个月观察本地宽带晚高峰（20:00–23:00）稳定性，确认符合预期后再决定续费，并且常备 2 家不同团队的服务更稳妥。</p>
        </details>
        <details class="faq-item">
          <summary>3. 性价比机场的每 GB 单价应该怎么计算？</summary>
          <p>公式为：<code>月均费用 ÷ (标称月流量 ÷ 常用节点倍率)</code>。本站 <a href="${rel(filePath, "ranking/value/index.html")}">性价比排行榜</a> 严格区分月付与年付折算，且不把不限时按量包混入周期排行。</p>
        </details>
        <details class="faq-item">
          <summary>4. 为什么本站不展示“跑分测速截图”或虚假用户评分？</summary>
          <p>不同城市、不同运营商（电信/联通/移动）在跨网晚高峰下的速度差异极大。按照我们的 <a href="${rel(filePath, "editorial-policy/index.html")}">编辑政策</a>，未在本站环境实测的项目一律坦诚标注为“尚未核实”。</p>
        </details>
      </div>
    </div>

    <!-- 右侧粘性工具与导航栏 -->
    <aside class="article-sidebar">
      <div class="sidebar-box sidebar-accent">
        <h3>交互式参数横向对比工具</h3>
        <p style="font-size:0.86rem;margin-bottom:0.85rem;">自由挑选 2–4 家品牌，并排比较月付起步、每 GB 成本、协议、并发设备与推广优惠码。</p>
        <a class="btn btn-emerald btn-sm" style="width:100%;" href="${rel(filePath, "compare/index.html")}">进入 2–4 家参数 PK 工具 →</a>
      </div>

      <div class="sidebar-box">
        <h3>全平台使用教程中心（共 30 篇）</h3>
        <ul class="sidebar-links">
          <li><a href="${rel(filePath, "guides/windows/index.html")}">Windows Clash Verge Rev / v2rayN</a></li>
          <li><a href="${rel(filePath, "guides/ios/index.html")}">iOS Shadowrocket（小火箭）教程</a></li>
          <li><a href="${rel(filePath, "guides/android/index.html")}">Android Clash Meta / v2rayNG</a></li>
          <li><a href="${rel(filePath, "guides/macos/index.html")}">macOS 客户端与命令行配置</a></li>
          <li><a href="${rel(filePath, "guides/openwrt-openclash/index.html")}">OpenWrt 软路由 OpenClash / PassWall</a></li>
          <li><a href="${rel(filePath, "guides/clash-tun-mode/index.html")}">TUN 虚拟网卡与 AI 锁定分流</a></li>
          <li><a href="${rel(filePath, "guides/index.html")}"><strong>浏览全部 30 篇教程 →</strong></a></li>
        </ul>
      </div>

      <div class="sidebar-box">
        <h3>多维度专业排行榜</h3>
        <ul class="sidebar-links">
          <li><a href="${rel(filePath, "ranking/overall/index.html")}">综合推荐榜（1–14 名完整版）</a></li>
          <li><a href="${rel(filePath, "ranking/value/index.html")}">每 GB 性价比自动核算榜</a></li>
          <li><a href="${rel(filePath, "ranking/budget/index.html")}">低预算月付入门排行榜</a></li>
          <li><a href="${rel(filePath, "ranking/stable/index.html")}">专线稳定性架构参考榜</a></li>
        </ul>
      </div>

      <div class="sidebar-box">
        <h3>优惠码与核验透明说明</h3>
        <p style="font-size:0.83rem;margin-bottom:0.5rem;">参考可用优惠码：<code>weifeng90</code>、<code>flycat888</code>、<code>wuyou666</code>、<code>shanyue</code>、<code>firefly</code>、<code>yxr888</code>、<code>tt88</code>。</p>
        <p style="font-size:0.82rem;margin-bottom:0;color:#64748b;">全部数据核验于 ${SITE_CONFIG.lastUpdated}，详情请参阅 <a href="${rel(filePath, "editorial-policy/index.html")}">编辑政策与披露</a>。</p>
      </div>
    </aside>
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

  const topicExtras: Record<string, { label: string; path: string }[]> = {
    budget: [
      { label: "10 元以内机场对比：飞V vs 微风网络", path: "blog/under-10-yuan-airports-analysis/index.html" },
      { label: "¥20 档主力四家横评", path: "blog/20-yuan-tier-airports-comparison/index.html" },
      { label: "不限时按量流量包备用指南", path: "blog/one-time-data-pack-guide/index.html" },
    ],
    premium: [
      { label: "¥24–¥25 纯专线四家横评", path: "blog/24-25-yuan-iplc-tier-comparison/index.html" },
      { label: "直连、BGP 与 IPLC 成本差异", path: "blog/direct-vs-relay-vs-iplc/index.html" },
      { label: "多设备（5–8 台并发）方案对比", path: "blog/multi-device-8-connections-guide/index.html" },
    ],
    beginner: [
      { label: "2026 购买机场前后完整核查清单", path: "blog/2026-airport-checklist-summary/index.html" },
      { label: "传统 VPN 与机场核心区别解析", path: "blog/vpn-vs-airport/index.html" },
      { label: "Windows Clash Verge Rev 使用教程", path: "guides/windows/index.html" },
    ],
    stable: [
      { label: "¥30 内“1 主力 + 1 备用”防失联组合", path: "blog/two-airport-backup-matrix/index.html" },
      { label: "三网宽带选机场差异分析", path: "blog/telecom-unicom-mobile-isp-guide/index.html" },
      { label: "机场官网打不开怎么排查", path: "blog/airport-website-blocked-access/index.html" },
    ],
    ai: [
      { label: "Claude 账号防风控与固定节点建议", path: "blog/claude-account-safety-nodes/index.html" },
      { label: "Clash 锁定 AI 国家策略组教程", path: "guides/clash-custom-rules/index.html" },
      { label: "Cursor / Copilot IDE 代理设置", path: "blog/copilot-cursor-ide-network/index.html" },
    ],
    streaming: [
      { label: "Netflix 4K 带宽与流量测算", path: "blog/netflix-4k-bandwidth-guide/index.html" },
      { label: "300GB+ 大流量套餐横评", path: "blog/high-traffic-300gb-plans/index.html" },
      { label: "Apple TV (tvOS) 代理配置教程", path: "guides/apple-tv-proxy/index.html" },
    ],
  };

  topicConfigs.forEach((cfg, idx) => {
    const filePath = `recommend/${cfg.slug}/index.html`;
    const matchedAirports = cfg.airportIds
      .map((id) => AIRPORTS.find((a) => a.id === id))
      .filter((x): x is Airport => Boolean(x));
    const prevTopic = topicConfigs[(idx - 1 + topicConfigs.length) % topicConfigs.length];
    const nextTopic = topicConfigs[(idx + 1) % topicConfigs.length];
    const extras = topicExtras[cfg.slug] || [];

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
        <h3>本场景必读文章与工具入口</h3>
        <ul class="sidebar-links">
          <li><a href="${rel(filePath, cfg.rankingLink)}">${escapeHtml(cfg.rankingLabel)}</a></li>
          <li><a href="${rel(filePath, cfg.guideLink)}">${escapeHtml(cfg.guideLabel)}</a></li>
          ${extras.map((e) => `<li><a href="${rel(filePath, e.path)}">${escapeHtml(e.label)}</a></li>`).join("\n          ")}
          <li><a href="${rel(filePath, "compare/index.html")}">打开 2–4 家机场横向对比工具</a></li>
        </ul>
      </div>
    </div>
    ${renderPrevNextPager(
      filePath,
      {
        dirLabel: "上一推荐专题",
        title: prevTopic.h1,
        path: `recommend/${prevTopic.slug}/index.html`,
      },
      {
        dirLabel: "下一推荐专题",
        title: nextTopic.h1,
        path: `recommend/${nextTopic.slug}/index.html`,
      },
      { label: "返回六大场景专题总览", path: "recommend/index.html" },
      { label: "查看 100 篇选购指南", path: "blog/index.html" }
    )}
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
  });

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
    <p style="font-size:0.88rem;color:#64748b;">更新时间：${SITE_CONFIG.lastUpdated} ｜ 数据来源：各品牌公开介绍及行业参考资料整理（见各品牌独立评测页“数据来源”章节）。</p>
    ${renderPrevNextPager(
      filePath,
      { dirLabel: "上一榜单", title: "机场稳定性架构参考榜", path: "ranking/stable/index.html" },
      { dirLabel: "下一榜单", title: "每 GB 性价比排行榜", path: "ranking/value/index.html" },
      { label: "返回排行榜中心", path: "ranking/index.html" },
      { label: "按场景选择专题", path: "recommend/index.html" }
    )}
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
    <p style="font-size:0.88rem;color:#64748b;">更新时间：${SITE_CONFIG.lastUpdated} ｜ 数据来源：统一数据库公开参考套餐参数。延伸阅读：<a href="${rel(filePath, "blog/how-to-calculate-value/index.html")}">如何判断机场套餐是否划算</a></p>
    ${renderPrevNextPager(
      filePath,
      { dirLabel: "上一榜单", title: "2026 机场综合排行榜", path: "ranking/overall/index.html" },
      { dirLabel: "下一榜单", title: "低预算机场排行榜", path: "ranking/budget/index.html" },
      { label: "返回排行榜中心", path: "ranking/index.html" },
      { label: "阅读性价比核算指南", path: "blog/how-to-calculate-value/index.html" }
    )}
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
    <p style="font-size:0.88rem;color:#64748b;">更新时间：${SITE_CONFIG.lastUpdated} ｜ 数据来源：统一数据库公开起步套餐。前往 <a href="${rel(filePath, "recommend/budget/index.html")}">低预算推荐专题</a>。</p>
    ${renderPrevNextPager(
      filePath,
      { dirLabel: "上一榜单", title: "每 GB 性价比排行榜", path: "ranking/value/index.html" },
      { dirLabel: "下一榜单", title: "稳定性架构参考排行榜", path: "ranking/stable/index.html" },
      { label: "返回排行榜中心", path: "ranking/index.html" },
      { label: "10 元以内低价对比", path: "blog/under-10-yuan-airports-analysis/index.html" }
    )}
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
    ${renderPrevNextPager(
      filePath,
      { dirLabel: "上一榜单", title: "低预算机场排行榜", path: "ranking/budget/index.html" },
      { dirLabel: "下一榜单", title: "2026 机场综合排行榜", path: "ranking/overall/index.html" },
      { label: "返回排行榜中心", path: "ranking/index.html" },
      { label: "1+1 双机场防失联攻略", path: "blog/two-airport-backup-matrix/index.html" }
    )}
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
