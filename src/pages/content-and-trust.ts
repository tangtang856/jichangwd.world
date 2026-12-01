import { SITE_CONFIG } from "../data/airports.js";
import {
  escapeHtml,
  rel,
  renderPageShell,
  renderPrevNextPager,
  renderSidebar,
  type PageMeta,
} from "../templates/layout.js";
import type { GeneratedPage } from "./home-and-topics.js";
import { EXTRA_GUIDES } from "./guides-extra.js";
import { BLOG_BATCH_1 } from "./blog-batch-1.js";
import { BLOG_BATCH_2 } from "./blog-batch-2.js";
import { BLOG_BATCH_3 } from "./blog-batch-3.js";
import { BLOG_BATCH_4 } from "./blog-batch-4.js";

export interface ArticleDefinition {
  section: "guides" | "blog" | "glossary";
  slug: string;
  category?: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  keywords: string;
  toc: { id: string; label: string }[];
  related: { label: string; path: string }[];
  renderContent: (filePath: string) => string;
}

function getCategoryPillarLinks(def: ArticleDefinition): { label: string; path: string }[] {
  if (def.section === "guides") {
    return [
      { label: "新手入门机场推荐专题", path: "recommend/beginner/index.html" },
      { label: "订阅导入与故障排查教程", path: "guides/subscription-setup/index.html" },
    ];
  }
  if (def.section === "glossary") {
    return [
      { label: "客户端使用教程中心（30 篇）", path: "guides/index.html" },
      { label: "2026 机场综合排行榜", path: "ranking/overall/index.html" },
    ];
  }
  const cat = def.category || "基础选购";
  if (cat === "客户端对比" || cat === "客户端实战" || cat === "移动端实战") {
    return [
      { label: "全平台客户端教程中心（30 篇）", path: "guides/index.html" },
      { label: "新手入门机场推荐", path: "recommend/beginner/index.html" },
    ];
  }
  if (cat === "规则与分流" || cat === "协议与网络") {
    return [
      { label: "主流机场传输协议百科", path: "glossary/protocols-ss-trojan-vless/index.html" },
      { label: "IPLC 与 IEPL 专线解析", path: "glossary/iplc-iepl/index.html" },
    ];
  }
  if (cat === "套餐核算" || cat === "套餐与横评") {
    return [
      { label: "每 GB 性价比排行榜", path: "ranking/value/index.html" },
      { label: "低预算与高性价比专题", path: "recommend/budget/index.html" },
    ];
  }
  if (cat === "热门应用" || cat === "行业场景") {
    return [
      { label: "AI 服务专用机场专题", path: "recommend/ai/index.html" },
      { label: "流媒体解锁机场专题", path: "recommend/streaming/index.html" },
    ];
  }
  return [
    { label: "2026 机场综合排行榜", path: "ranking/overall/index.html" },
    { label: "机场推荐专题总览", path: "recommend/index.html" },
  ];
}

export function renderArticlePage(
  def: ArticleDefinition,
  seriesList: ArticleDefinition[] = [],
  index: number = 0
): GeneratedPage {
  const filePath = `${def.section}/${def.slug}/index.html`;
  const canonicalPath = `/${def.section}/${def.slug}/`;
  const sectionMap = {
    guides: { label: "使用教程", nav: "guides" as const, hub: "guides/index.html", hubTitle: "返回教程中心（30 篇）", schemaType: "Article" },
    blog: { label: "博客文章", nav: "blog" as const, hub: "blog/index.html", hubTitle: "返回全部文章（100 篇）", schemaType: "BlogPosting" },
    glossary: { label: "知识百科", nav: "guides" as const, hub: "glossary/index.html", hubTitle: "返回知识百科", schemaType: "Article" },
  };
  const sec = sectionMap[def.section];

  const schema = {
    "@context": "https://schema.org",
    "@type": sec.schemaType,
    headline: def.h1,
    description: def.description,
    datePublished: "2026-12-01",
    dateModified: SITE_CONFIG.lastUpdated,
    author: { "@type": "Organization", name: SITE_CONFIG.name },
    publisher: { "@type": "Organization", name: SITE_CONFIG.name, url: `${SITE_CONFIG.baseUrl}/` },
    mainEntityOfPage: `${SITE_CONFIG.baseUrl}${canonicalPath}`,
  };

  const meta: PageMeta = {
    filePath,
    canonicalPath,
    title: def.title,
    description: def.description,
    h1: def.h1,
    activeNav: sec.nav,
    schemas: [schema],
    breadcrumbs: [
      { label: "首页", path: "index.html" },
      { label: sec.label, path: sec.hub },
      { label: def.h1 },
    ],
  };

  // 同分类自动关联文章（最多 4 篇）+ 所属专题支柱内链
  const sameCategory = seriesList.filter(
    (item) => item.slug !== def.slug && (!def.category || item.category === def.category)
  );
  const fallbackOthers = seriesList.filter(
    (item) => item.slug !== def.slug && item.category !== def.category
  );
  const siblingPicks = [...sameCategory, ...fallbackOthers].slice(0, 4);
  const pillarLinks = getCategoryPillarLinks(def);

  const relatedReadingHtml =
    siblingPicks.length > 0
      ? `<section class="related-reading-box" aria-label="延伸阅读与相关专题">
        <h2>同主题延伸阅读与关联专题</h2>
        <ul class="related-reading-grid">
          ${siblingPicks
            .map(
              (s) =>
                `<li><a href="${rel(filePath, `${s.section}/${s.slug}/index.html`)}">${escapeHtml(s.h1)}</a></li>`
            )
            .join("\n          ")}
          ${pillarLinks
            .map(
              (p) =>
                `<li><strong>专题推荐：</strong><a href="${rel(filePath, p.path)}">${escapeHtml(p.label)}</a></li>`
            )
            .join("\n          ")}
        </ul>
      </section>`
      : "";

  // 上一篇 / 下一篇连续跳转导航（全站每篇文章均可直接跳至下一篇）
  let pagerHtml = "";
  if (seriesList.length > 1) {
    const len = seriesList.length;
    const prevIdx = (index - 1 + len) % len;
    const nextIdx = (index + 1) % len;
    const prevItem = seriesList[prevIdx];
    const nextItem = seriesList[nextIdx];
    pagerHtml = renderPrevNextPager(
      filePath,
      {
        dirLabel: index === 0 ? `上一篇（跳至第 ${len} 篇）` : `上一篇（${index}/${len}）`,
        title: prevItem.h1,
        path: `${prevItem.section}/${prevItem.slug}/index.html`,
      },
      {
        dirLabel: index === len - 1 ? "下一篇（回到第 1 篇）" : `下一篇（${index + 2}/${len}）`,
        title: nextItem.h1,
        path: `${nextItem.section}/${nextItem.slug}/index.html`,
      },
      { label: sec.hubTitle, path: sec.hub },
      def.section === "blog"
        ? { label: "查看 30 篇客户端教程", path: "guides/index.html" }
        : { label: "查看 100 篇选购指南", path: "blog/index.html" }
    );
  }

  const sidebar = renderSidebar(filePath, def.toc, [...def.related, ...pillarLinks]);
  const bodyHtml = `
<div class="container">
  <div class="article-layout">
    <article class="article-main">
      <h1>${escapeHtml(def.h1)}</h1>
      <div class="article-meta-bar">
        <span>栏目：${sec.label}${def.category ? ` · ${escapeHtml(def.category)}` : ""}</span>
        <span>篇目：${seriesList.length > 1 ? `第 ${index + 1} / ${seriesList.length} 篇` : "专题词条"}</span>
        <span>更新：${SITE_CONFIG.lastUpdated}</span>
      </div>
      <div class="callout callout-info">
        <strong>核心结论：</strong>${escapeHtml(def.lead)}
      </div>
      ${def.renderContent(filePath)}
      ${relatedReadingHtml}
      ${pagerHtml}
    </article>
    ${sidebar}
  </div>
</div>`;

  return {
    filePath,
    canonicalPath,
    lastmod: SITE_CONFIG.lastUpdated,
    title: meta.title,
    description: meta.description,
    html: renderPageShell(meta, bodyHtml),
    searchKeywords: def.keywords,
  };
}

export function buildContentAndTrustPages(): GeneratedPage[] {
  const pages: GeneratedPage[] = [];

  // =========================================================================
  // 1. 教程中心 (guides/index.html + 5 篇教程)
  // =========================================================================
  const guidesDefs: ArticleDefinition[] = [
    {
      section: "guides",
      slug: "windows",
      title: "Windows 机场使用教程：Clash Verge Rev 与 v2rayN 下载及订阅配置 - 机场维度",
      description:
        "2026 Windows 机场客户端完整教程：详解 Clash Verge Rev 与 v2rayN 下载源验证、机场订阅导入、系统代理与 TUN 模式开启步骤。",
      h1: "Windows 机场客户端使用教程（Clash Verge Rev / v2rayN）",
      lead: "Windows 用户首选基于 Mihomo 内核的开源客户端 Clash Verge Rev；若机场仅提供 VLESS/Xray 原始订阅或偏好手动管理，可使用 v2rayN。",
      keywords: "Windows 机场教程 Clash Verge Rev v2rayN 订阅导入 TUN模式",
      toc: [
        { id: "prep", label: "一、安装前准备与安全下载" },
        { id: "verge", label: "二、Clash Verge Rev 配置步骤" },
        { id: "v2rayn", label: "三、v2rayN 配置步骤" },
        { id: "troubleshoot", label: "四、常见问题排查" },
      ],
      related: [
        { label: "什么是机场订阅链接？", path: "glossary/subscription-link/index.html" },
        { label: "订阅导入与分流故障排查", path: "guides/subscription-setup/index.html" },
        { label: "新手入门机场推荐", path: "recommend/beginner/index.html" },
      ],
      renderContent: (fp) => `
<h2 id="prep">一、安装前准备与安全下载</h2>
<p>在开始之前，请确认你已从机场面板获取有效的 <strong>订阅链接（Subscription URL）</strong>。客户端软件请务必从项目官方开源 Releases 页面获取，切勿使用来源不明的第三方破解包或网盘压缩包。</p>
<ul>
  <li><strong>Clash Verge Rev：</strong>GitHub 官方仓库 <code>clash-verge-rev/clash-verge-rev</code>，Windows 64 位常见安装包为 <code>Clash.Verge_x64-setup.exe</code>。</li>
  <li><strong>v2rayN：</strong>GitHub 官方仓库 <code>2dust/v2rayN</code>，新手建议下载内置核心的 <code>v2rayN-With-Core.zip</code> 压缩包并解压至纯英文路径。</li>
</ul>
<h2 id="verge">二、Clash Verge Rev 配置步骤</h2>
<ol>
  <li>安装并打开 Clash Verge Rev，在左侧导航点击 <strong>“订阅（Profiles）”</strong>。</li>
  <li>将机场后台复制的订阅地址粘贴到顶部输入框，点击 <strong>“导入（Import）”</strong>。</li>
  <li>导入完成后点击选中新生成的订阅卡片（边框高亮表示生效）。</li>
  <li>进入左侧 <strong>“代理（Proxies）”</strong> 页面，在规则（Rule）模式下，为默认策略组选择一个延迟正常的节点（如香港、日本或新加坡）。</li>
  <li>回到 <strong>“设置 / 主页”</strong>，开启 <strong>“系统代理（System Proxy）”</strong>，即可通过浏览器正常访问。如需代理命令行、桌面端工具或游戏流量，可按指引安装服务模式后开启 <strong>“TUN 模式”</strong>。</li>
</ol>
<h2 id="v2rayn">三、v2rayN 配置步骤</h2>
<ol>
  <li>解压后运行 <code>v2rayN.exe</code>（若提示缺少运行库，请安装微软官方 .NET Desktop Runtime）。</li>
  <li>点击顶部菜单 <strong>“订阅分组” → “订阅设置”</strong>，添加备注与订阅链接并保存。</li>
  <li>点击 <strong>“订阅分组” → “更新订阅（不通过代理）”</strong>，等待节点列表拉取完成。</li>
  <li>在列表中按回车或右键设为活动服务器，随后在右下角系统托盘右键图标，选择 <strong>“自动配置系统代理”</strong>（图标变红即代表生效）。</li>
</ol>
<h2 id="troubleshoot">四、常见问题排查</h2>
<p>若开启代理后网页仍然无法打开，请检查电脑系统时间误差是否超过 90 秒（TLS 与 VMess/Trojan 协议对时间同步敏感），同时确认浏览器未安装相互冲突的旧代理插件。更多订阅报错处理见 <a href="${rel(fp, "guides/subscription-setup/index.html")}">订阅导入与分流故障排查教程</a>。</p>`,
    },
    {
      section: "guides",
      slug: "android",
      title: "Android 安卓机场教程：Clash Meta 与 v2rayNG 导入节点步骤 - 机场维度",
      description:
        "Android 手机与平板使用 VPN 机场节点教程：涵盖 Clash Meta for Android 与 v2rayNG 的订阅导入、分流模式选择与后台保活设置。",
      h1: "Android 安卓机场客户端使用教程",
      lead: "Android 平台建议优先使用开源的 Clash Meta for Android（或 FlClash）与 v2rayNG，通过标准订阅链接即可实现国内外自动分流。",
      keywords: "Android 机场教程 安卓梯子 Clash Meta v2rayNG",
      toc: [
        { id: "clients", label: "一、安卓主流客户端选择" },
        { id: "clash-meta", label: "二、Clash Meta 导入订阅教程" },
        { id: "v2rayng", label: "三、v2rayNG 基础使用流程" },
        { id: "battery", label: "四、后台断连与省电优化" },
      ],
      related: [
        { label: "传输协议区别（SS/Trojan/VLESS）", path: "glossary/protocols-ss-trojan-vless/index.html" },
        { label: "订阅链接安全与防泄露", path: "glossary/subscription-link/index.html" },
        { label: "低预算性价比机场推荐", path: "recommend/budget/index.html" },
      ],
      renderContent: (fp) => `
<h2 id="clients">一、安卓主流客户端选择</h2>
<p>目前 Android 端兼容度最高的两个开源方案分别是 <strong>Clash Meta for Android</strong>（兼容 SS、Trojan、VLESS、Hysteria 2，规则分流完善）以及 <strong>v2rayNG</strong>（轻量、对 Xray/VLESS Reality 支持及时）。购买前可对照 <a href="${rel(fp, "glossary/protocols-ss-trojan-vless/index.html")}">主流传输协议解析</a> 确认机场支持的协议类型。</p>
<h2 id="clash-meta">二、Clash Meta 导入订阅教程</h2>
<ol>
  <li>从 GitHub 官方发布页下载对应 CPU 架构（常见为 <code>arm64-v8a</code>）的 APK 并安装。</li>
  <li>打开应用后点击 <strong>“配置（Profiles）” → 右上角“+”号 → “从 URL 导入”</strong>。</li>
  <li>填写名称与机场订阅链接，点击右上角保存图标；随后选中刚刚拉取的配置条目。</li>
  <li>返回主界面点击 <strong>“已停止（点击启动）”</strong>，首次启动会请求系统 VPN 权限，点击“确定”。</li>
  <li>点击 <strong>“代理（Proxies）”</strong> 可查看并切换各个地区的具体节点，默认保持在 <strong>“规则（Rule）”</strong> 模式即可。</li>
</ol>
<h2 id="v2rayng">三、v2rayNG 基础使用流程</h2>
<ol>
  <li>进入左上角菜单 <strong>“订阅分组设置”</strong>，点击右上角 <code>+</code> 添加订阅名称与地址。</li>
  <li>返回首页点击右上角菜单，选择 <strong>“更新订阅”</strong>。</li>
  <li>点击任意节点使其高亮，最后点击右下角圆形连接按钮启动系统 VPN 通道。</li>
</ol>
<h2 id="battery">四、后台断连与省电优化</h2>
<p>部分国产定制系统会在锁屏后自动清理后台 VPN 服务。建议在系统“应用设置 → 耗电管理”中将该客户端设为<strong>“无限制”</strong>并在最近任务栏加锁，避免切换网络或锁屏后出现频繁断线。</p>`,
    },
    {
      section: "guides",
      slug: "ios",
      title: "iOS 苹果机场教程：Shadowrocket（小火箭）下载与订阅配置说明 - 机场维度",
      description:
        "iPhone 与 iPad 使用机场服务教程：说明非大陆区 Apple ID 准备、Shadowrocket 订阅添加、全局路由“配置”分流及自动更新设置。",
      h1: "iOS 小火箭（Shadowrocket）配置与使用教程",
      lead: "iOS 生态最成熟的工具是 Shadowrocket（俗称小火箭）。由于 App Store 区域政策，需使用非中国大陆区 Apple ID 在官方商店购买下载，切勿登录他人共享账号以免设备被锁。",
      keywords: "iOS 机场教程 小火箭 Shadowrocket 苹果手机怎么用梯子",
      toc: [
        { id: "download", label: "一、App Store 下载注意事项" },
        { id: "import", label: "二、添加机场订阅链接" },
        { id: "routing", label: "三、全局路由与智能分流设置" },
        { id: "autoupdate", label: "四、开启订阅自动更新" },
      ],
      related: [
        { label: "订阅导入与分流规则排查", path: "guides/subscription-setup/index.html" },
        { label: "什么是节点倍率？", path: "glossary/traffic-multiplier/index.html" },
        { label: "流媒体解锁机场专题", path: "recommend/streaming/index.html" },
      ],
      renderContent: (fp) => `
<h2 id="download">一、App Store 下载注意事项</h2>
<p>Shadowrocket 为 App Store 付费工具（常见标价 $2.99 美元），中国大陆区商店无法搜索到。安全做法是自行注册并使用美区、港区或台区 Apple ID 购买正版，<strong>严禁在手机“设置 → iCloud”中登录来源不明的他人共享账号</strong>，否则存在被远程锁机与隐私泄露风险。</p>
<h2 id="import">二、添加机场订阅链接</h2>
<ol>
  <li>复制服务商提供的标准订阅 URL。</li>
  <li>打开 Shadowrocket，点击主界面右上角 <strong>“+”</strong> 号。</li>
  <li>将“类型”选择为 <strong>Subscribe（订阅）</strong>，在 URL 栏粘贴链接，备注填写机场名称后点击右上角“完成”。</li>
  <li>返回首页下拉列表或等待几秒，软件会自动拉取可用节点及剩余流量到期提示。</li>
</ol>
<h2 id="routing">三、全局路由与智能分流设置</h2>
<p>在首页下方找到 <strong>“全局路由（Global Routing）”</strong> 选项，常见有四种模式：</p>
<ul>
  <li><strong>配置（Config，推荐）：</strong>根据内置或机场下发的分流规则自动判断，国内网站直连，海外网站走代理，既省流量又不影响微信/支付宝访问。</li>
  <li><strong>代理（Proxy）：</strong>全局所有连接强制经过节点，适合临时测试或规则失效排查。</li>
  <li><strong>直连（Direct）：</strong>全部直连不走节点。</li>
</ul>
<p>首次拨动顶部开关时，iOS 会弹出“添加 VPN 配置”提示，点击允许并完成 Face ID 或锁屏密码确认即可。</p>
<h2 id="autoupdate">四、开启订阅自动更新</h2>
<p>进入底部 <strong>“设置 → 订阅”</strong>，建议开启 <strong>“打开时更新”</strong>，以便机场更换落地节点或域名后自动同步最新列表。想了解更多流量计费细节可阅读 <a href="${rel(fp, "glossary/traffic-multiplier/index.html")}">节点倍率与流量折算百科</a>。</p>`,
    },
    {
      section: "guides",
      slug: "macos",
      title: "macOS 机场使用教程：Clash Verge Rev 系统代理与 TUN 模式配置 - 机场维度",
      description:
        "MacBook 与 iMac 机场客户端配置教程：涵盖 Apple Silicon/Intel 版本选择、Clash Verge Rev 订阅导入、Helper 安装与终端代理环境变量设置。",
      h1: "macOS 机场客户端配置与优化教程",
      lead: "macOS 用户推荐直接使用 Clash Verge Rev，分别提供 Apple Silicon（M1–M4 芯片）与 Intel 芯片安装包，支持系统代理与增强模式（TUN）。",
      keywords: "macOS 机场教程 Mac 梯子 Clash Verge Rev 终端代理",
      toc: [
        { id: "arch", label: "一、核对 Mac 芯片架构并安装" },
        { id: "setup", label: "二、导入订阅与开启系统代理" },
        { id: "tun", label: "三、TUN 模式与命令行终端代理" },
      ],
      related: [
        { label: "Windows Clash Verge Rev 教程", path: "guides/windows/index.html" },
        { label: "AI 服务（ChatGPT/Claude）机场推荐", path: "recommend/ai/index.html" },
        { label: "高端专线机场推荐", path: "recommend/premium/index.html" },
      ],
      renderContent: (fp) => `
<h2 id="arch">一、核对 Mac 芯片架构并安装</h2>
<p>点击屏幕左上角苹果菜单“关于本机”确认处理器类型：M 系列芯片下载 <code>aarch64.dmg</code>，老款 Intel Mac 下载 <code>x64.dmg</code>。将应用拖入“应用程序”文件夹后首次打开，若系统提示“无法验证开发者”，可在“系统设置 → 隐私与安全性”中点击“仍要打开”。</p>
<h2 id="setup">二、导入订阅与开启系统代理</h2>
<ol>
  <li>在左侧“订阅”栏粘贴机场 URL 并点击导入，选中该配置文件。</li>
  <li>在“代理”面板选择低延迟地区节点（使用 AI 工具建议挑选日本、新加坡或美国节点，详见 <a href="${rel(fp, "recommend/ai/index.html")}">AI 专用节点推荐</a>）。</li>
  <li>在主面板开启“系统代理”，浏览器与多数桌面应用即可自动走分流规则。</li>
</ol>
<h2 id="tun">三、TUN 模式与命令行终端代理</h2>
<p>开发者在 macOS 终端使用 <code>git</code>、<code>npm</code>、<code>brew</code> 或 <code>curl</code> 时，仅开系统代理有时无法自动接管全部命令行流量。你有两种方式解决：</p>
<ul>
  <li><strong>方式 A（推荐）：</strong>在 Clash Verge Rev 设置中安装 Service Mode（输入电脑开机密码授权 Helper），随后开启 <strong>TUN 模式</strong>接管全局网络接口。</li>
  <li><strong>方式 B：</strong>在终端临时执行 <code>export https_proxy=http://127.0.0.1:7897 http_proxy=http://127.0.0.1:7897</code>（端口以客户端实际混合端口为准）。</li>
</ul>`,
    },
    {
      section: "guides",
      slug: "subscription-setup",
      title: "机场订阅链接导入教程：分流规则、节点更新与常见报错排查 - 机场维度",
      description:
        "通用机场订阅导入排错教程：解决 Failed to fetch、节点全超时、规则分流失效及订阅泄露重置等常见问题。",
      h1: "机场订阅导入、分流模式与常见故障排查教程",
      lead: "90% 的机场连接问题并非节点本身损坏，而是订阅拉取失败、系统时间偏移或客户端规则模式选错所致。",
      keywords: "机场订阅教程 订阅更新失败 分流规则 节点超时排查",
      toc: [
        { id: "errors", label: "一、三大常见报错原因与对策" },
        { id: "modes", label: "二、Rule / Global / Direct 三种模式区别" },
        { id: "security", label: "三、订阅链接安全保护" },
      ],
      related: [
        { label: "什么是机场订阅链接？", path: "glossary/subscription-link/index.html" },
        { label: "Windows 客户端教程", path: "guides/windows/index.html" },
        { label: "iOS 小火箭教程", path: "guides/ios/index.html" },
      ],
      renderContent: (fp) => `
<h2 id="errors">一、三大常见报错原因与对策</h2>
<ul>
  <li><strong>报错 1：订阅更新失败 / Failed to fetch：</strong>通常是订阅域名被本地 DNS 污染或临时阻断。尝试关闭当前旧代理后再更新、切换手机热点更新，或登录机场发布页查看是否需要切换备用订阅域名。</li>
  <li><strong>报错 2：节点能连通但全员超时（Timeout）：</strong>优先校准设备本地系统时间（开启自动网络对时）；其次检查是否套餐流量已耗尽或同时在线设备超过并发限制。</li>
  <li><strong>报错 3：能打开海外网页但国内网站变慢：</strong>检查客户端是否误选成了“全局（Global）”模式，切换回“规则（Rule / Config）”即可。</li>
</ul>
<h2 id="modes">二、Rule / Global / Direct 三种模式区别</h2>
<p><strong>Rule（规则分流）：</strong>日常首选，依据域名与 IP 归属自动分流；<strong>Global（全局代理）：</strong>所有请求一律走选定节点，仅建议临时排查问题时开启；<strong>Direct（直连）：</strong>全部不经过代理，相当于关闭加速。</p>
<h2 id="security">三、订阅链接安全保护</h2>
<p>订阅链接等同于你的套餐通行凭证。一旦公开发布到社交平台或截图泄露，他人可以直接盗刷你的套餐流量。若怀疑泄露，请立即前往机场面板点击“重置订阅地址”。详见 <a href="${rel(fp, "glossary/subscription-link/index.html")}">订阅链接安全百科</a>。</p>`,
    },
  ];

  // =========================================================================
  // 2. 博客文章 / 选购指南 (blog/index.html + 5 篇深度文章)
  // =========================================================================
  const blogDefs: ArticleDefinition[] = [
    {
      section: "blog",
      slug: "how-to-choose-airport",
      title: "如何挑选靠谱的机场？2026 购买前必查的 6 个核心维度 - 机场维度",
      description:
        "摆脱营销话术与虚假测速截图，从计费周期、每 GB 成本、线路架构、协议兼容、备用发布页与多节点分散 6 个维度挑选靠谱机场。",
      h1: "如何挑选靠谱机场：购买前必查的 6 个核心维度",
      lead: "挑选靠谱的 VPN 机场，不看截图有多快，而看风险是否可控、价格是否透明、协议是否通用以及是否具备应急备用方案。",
      keywords: "怎么选机场 机场挑选指南 靠谱机场 梯子避坑",
      toc: [
        { id: "dim1", label: "维度 1：计费周期与试错成本" },
        { id: "dim2", label: "维度 2：折算每 GB 单价与倍率" },
        { id: "dim3", label: "维度 3：线路类型与本地宽带匹配" },
        { id: "dim4", label: "维度 4：通用协议与客户端自由度" },
        { id: "dim5", label: "维度 5：防失联渠道与工单响应" },
        { id: "dim6", label: "维度 6：双机场分散备用策略" },
      ],
      related: [
        { label: "查看 2026 机场综合排行榜", path: "ranking/overall/index.html" },
        { label: "低预算与高性价比专题", path: "recommend/budget/index.html" },
        { label: "机场横向参数对比工具", path: "compare/index.html" },
      ],
      renderContent: (fp) => `
<h2 id="dim1">维度 1：计费周期与试错成本</h2>
<p>无论一个品牌在社区里口碑多好，首次入手<strong>只推荐月付或小额季付</strong>。任何标注“买三年送两年”或“超低价永久不限时”的套餐，都背离了带宽采购的客观成本逻辑。</p>
<h2 id="dim2">维度 2：折算每 GB 单价与倍率</h2>
<p>不要只看表面标称流量。很多低价套餐把常用香港、日本节点设置为 2x 或 3x 倍率，实际可用流量直接缩水一半甚至三分之二。建议参考 <a href="${rel(fp, "ranking/value/index.html")}">性价比排行榜</a> 中的折算公式核对真实单价。</p>
<h2 id="dim3">维度 3：线路类型与本地宽带匹配</h2>
<p>IPLC/IEPL 专线在跨网高峰期普遍比普通公网直连更稳，但价格也更高。购买前可在 <a href="${rel(fp, "glossary/iplc-iepl/index.html")}">IPLC 与 IEPL 百科</a> 了解底层区别，并通过月付验证你本地电信、联通或移动宽带的真实体验。</p>
<h2 id="dim4">维度 4：通用协议与客户端自由度</h2>
<p>优先选择支持 Trojan、Shadowsocks 或 VLESS 标准订阅的服务商。这类协议可以随时在 Clash Verge Rev、Shadowrocket、sing-box 等开源客户端间迁移，不至于被单一闭源软件绑定。</p>
<h2 id="dim5">维度 5：防失联渠道与工单响应</h2>
<p>正规运营的机场通常会提供独立的域名发布页、公告频道与工单系统。下单前可以先检查其说明文档是否完整，避免连售后入口都找不到的“三无小站”。</p>
<h2 id="dim6">维度 6：双机场分散备用策略</h2>
<p>对跨境办公、写代码或重度查资料的用户来说，不存在“100% 永不故障的机场”。最稳健的做法是选择 1 家主力专线机场，再搭配 1 家不同团队的低价月付或按量备用，总成本可控且抗风险能力成倍提升。</p>`,
    },
    {
      section: "blog",
      slug: "vpn-vs-airport",
      title: "传统 VPN 与机场有什么区别？普通用户应该如何选择 - 机场维度",
      description:
        "深度比较传统商业 VPN 与代理订阅机场在传输协议、分流体验、多设备兼容、价格结构及隐私侧重点上的核心差异。",
      h1: "传统 VPN 与机场（代理订阅服务）核心区别解析",
      lead: "“传统 VPN”与“机场（VPN 机场/代理节点订阅）”虽然常被普通用户混称，但在网络协议、国内外分流能力以及跨区网络稳定性上存在显著差异。",
      keywords: "VPN和机场的区别 vpn机场 传统vpn 梯子推荐",
      toc: [
        { id: "arch", label: "一、协议与架构机制差异" },
        { id: "split", label: "二、分流体验与国内访问速度" },
        { id: "table", label: "三、核心维度对比表" },
        { id: "choice", label: "四、不同人群怎么选" },
      ],
      related: [
        { label: "新手入门机场推荐", path: "recommend/beginner/index.html" },
        { label: "Windows 客户端配置教程", path: "guides/windows/index.html" },
        { label: "主流机场传输协议解析", path: "glossary/protocols-ss-trojan-vless/index.html" },
      ],
      renderContent: (fp) => `
<h2 id="arch">一、协议与架构机制差异</h2>
<p>传统海外商业 VPN（多采用 OpenVPN、WireGuard、IPsec）本质上是建立全局虚拟网卡加密隧道，特征较为明显，在复杂跨境网络环境下容易遇到协议阻断或高丢包；而“机场”则是将 Shadowsocks、Trojan、VLESS Reality 或 Hysteria 2 等代理节点打包成订阅链接，往往结合 BGP 中转或 IPLC/IEPL 专线过境。</p>
<h2 id="split">二、分流体验与国内访问速度</h2>
<p>机场搭配开源客户端（如 Clash Verge Rev 或 Shadowrocket）后，可以做到<strong>精细分流</strong>：访问国内微信、淘宝、网银时直连不绕路，访问海外资料或 AI 工具时走对应节点；而多数传统 VPN 默认全局接管流量，开启后访问国内网站会明显变慢。</p>
<h2 id="table">三、核心维度对比表</h2>
<div class="table-wrap" style="margin-bottom:1.25rem;">
  <table>
    <thead>
      <tr>
        <th>对比维度</th>
        <th>传统商业 VPN</th>
        <th>代理订阅机场（VPN 机场）</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>上手方式</td><td>官方独立 App，账号密码一键登录</td><td>订阅链接导入通用/定制客户端</td></tr>
      <tr><td>跨境连接抗干扰能力</td><td>常规协议特征明显，部分环境易受阻</td><td>专线过境与伪装协议选择多</td></tr>
      <tr><td>国内外分流体验</td><td>多为全局接管，分流较弱</td><td>支持毫秒级 Rule 分流，互不干扰</td></tr>
      <tr><td>常见月费成本</td><td>多按美元年付计费，单月较高</td><td>月付 ¥15–¥60 区间选择灵活</td></tr>
    </tbody>
  </table>
</div>
<h2 id="choice">四、不同人群怎么选</h2>
<p>如果你在海外生活、主要是连接公共 Wi-Fi 加密传输，传统商业 VPN 的独立客户端更直观；如果你主要是查阅境外学术与技术资料、使用 AI 工具且需要保留国内应用流畅度，符合规范的 <a href="${rel(fp, "recommend/beginner/index.html")}">新手入门机场与通用客户端</a> 在分流和灵活性上更贴合实际需求。</p>`,
    },
    {
      section: "blog",
      slug: "how-to-calculate-value",
      title: "如何判断机场套餐是否划算？每 GB 单价、倍率与折算公式详解 - 机场维度",
      description:
        "手把手教你核算性价比机场套餐的真实每 GB 成本，揭开倍率流量、季付年付折算以及不限时流量包的常见定价误区。",
      h1: "如何判断机场套餐是否划算：单价与倍率核算方法",
      lead: "判断套餐划算与否不能只看月费绝对值，必须用“月均实付 ÷ (标称月流量 ÷ 常用节点倍率)”算出真实每 GB 成本。",
      keywords: "性价比机场 每GB单价 节点倍率 机场套餐怎么算划算",
      toc: [
        { id: "formula", label: "一、标准每 GB 成本公式" },
        { id: "pitfalls", label: "二、三大定价文字游戏" },
        { id: "reference", label: "三、当前市场参考单价区间" },
      ],
      related: [
        { label: "机场性价比排行榜（自动核算）", path: "ranking/value/index.html" },
        { label: "什么是节点倍率？", path: "glossary/traffic-multiplier/index.html" },
        { label: "低预算机场排行榜", path: "ranking/budget/index.html" },
      ],
      renderContent: (fp) => `
<h2 id="formula">一、标准每 GB 成本公式</h2>
<p>计算任意周期性机场套餐的有效单价，请使用统一公式：</p>
<pre>每 GB 实际成本 = 周期价格 ÷ 周期月数 ÷ (标称月流量 ÷ 常用节点倍率)</pre>
<p>举例说明：某套餐月付 ¥20、标称 100GB，但你常用的高速专线节点标注为 <code>2x</code> 倍率，则有效月流量只有 <code>100 ÷ 2 = 50GB</code>，真实单价达到 <strong>¥0.40/GB</strong>，比表面看起来翻了一倍。</p>
<h2 id="pitfalls">二、三大定价文字游戏</h2>
<ul>
  <li><strong>把年付均价写成“每月低至 X 元”：</strong>年付把 12 个月的风险一次性压给买家，不能与纯月付价格直接比较。</li>
  <li><strong>高倍率稀释流量：</strong>部分低价大流量套餐主力节点 2x–5x 起跳，只有冷门慢速节点才是 1x。</li>
  <li><strong>不限时流量包混淆月付：</strong>按量买断适合极少使用的备用需求，若作主力日常看视频，单价通常远高于月付套餐。</li>
</ul>
<h2 id="reference">三、当前市场参考单价区间</h2>
<p>结合本站 <a href="${rel(fp, "ranking/value/index.html")}">性价比排行榜</a> 中的 14 家收录品牌数据，在 1x 无倍率前提下，高流量中转及平价专线套餐的每 GB 单价可低至 <strong>¥0.04–¥0.12/GB</strong>，常规 IPLC/IEPL 纯专线月付多集中在 <strong>¥0.14–¥0.20/GB</strong>。若遇到明显违背硬件带宽成本、同时又强迫大额多年付的套餐，仍需警惕超售或跑路风险。</p>`,
    },
    {
      section: "blog",
      slug: "ai-node-selection-guide",
      title: "使用 ChatGPT、Claude 与 Gemini 如何选择机场节点？原生 IP 与分流要点 - 机场维度",
      description:
        "分析 AI 服务封号与频繁验证常见诱因，讲解如何为 ChatGPT、Claude 和 Gemini 挑选合适地区节点并设置专属客户端分流规则。",
      h1: "使用 ChatGPT、Claude 与 Gemini 的机场节点选择指南",
      lead: "AI 服务对出口 IP 归属地与共享滥用度非常敏感。选对地区节点并用规则固定出口，比单纯追求超低延迟更重要。",
      keywords: "ChatGPT机场推荐 Claude机场节点 Gemini 梯子 分流",
      toc: [
        { id: "regions", label: "一、哪些节点地区支持主流 AI 服务" },
        { id: "risk", label: "二、为什么共享机场节点容易触发验证" },
        { id: "rules", label: "三、客户端固定分流设置建议" },
      ],
      related: [
        { label: "AI 服务专用机场专题", path: "recommend/ai/index.html" },
        { label: "什么是原生 IP 与解锁原理？", path: "glossary/native-ip-streaming/index.html" },
        { label: "macOS 客户端与终端代理教程", path: "guides/macos/index.html" },
      ],
      renderContent: (fp) => `
<h2 id="regions">一、哪些节点地区支持主流 AI 服务</h2>
<p>目前香港、澳门以及部分受限地区的 IP 普遍无法直接访问 OpenAI ChatGPT 或 Anthropic Claude。日常使用 AI 服务时，优先选择<strong>新加坡、日本、台湾或美国</strong>节点。</p>
<h2 id="risk">二、为什么共享机场节点容易触发验证</h2>
<p>机场节点属于多人共享出口 IP。当同一 IP 下存在大量自动化脚本、高频并发调用或频繁切换国家登录时，AI 平台的 Cloudflare WAF 或风控模型会弹出人机验证甚至临时限制会话。尤其是付费 Plus / Pro 账号，切忌频繁使用“自动测速切换（URL-Test）”功能导致 IP 在多国间来回跳跃。</p>
<h2 id="rules">三、客户端固定分流设置建议</h2>
<ol>
  <li>在 Clash Verge Rev 或 Shadowrocket 中为 AI 相关域名（如 OpenAI、Anthropic、Google AI 相关分组）单独建一个策略组。</li>
  <li>在该分组内<strong>手动锁定</strong> 1 个稳定可用的日本或新加坡节点，避免自动跳转。</li>
  <li>若对账号稳定性要求极高，可在预算允许的情况下搭配 <a href="${rel(fp, "recommend/ai/index.html")}">AI 专题整理的专线方案</a> 并控制切换频率。</li>
</ol>`,
    },
    {
      section: "blog",
      slug: "monthly-vs-annual-plan",
      title: "机场选月付还是年付？降低失联与跑路风险的实用策略 - 机场维度",
      description:
        "从行业波动特征、资金安全边际与多服务商备份成本分析：为什么强烈建议机场先月付再考虑短周期续费。",
      h1: "机场套餐选月付还是年付？风险控制与多备用策略",
      lead: "“月付保平安”在机场圈之所以成为共识，是因为一旦出现上游断供或团队停止运维，未消耗的年付余款几乎无法追回。",
      keywords: "机场月付还是年付 防止机场跑路 机场备用策略",
      toc: [
        { id: "risk", label: "一、年付折扣背后的隐性风险" },
        { id: "when", label: "二、什么情况下才考虑季付或年付小包" },
        { id: "backup", label: "三、高性价比的 1+1 双保险方案" },
      ],
      related: [
        { label: "低预算性价比机场推荐", path: "recommend/budget/index.html" },
        { label: "稳定性优先专题", path: "recommend/stable/index.html" },
        { label: "编辑政策与风险提示", path: "editorial-policy/index.html" },
      ],
      renderContent: (fp) => `
<h2 id="risk">一、年付折扣背后的隐性风险</h2>
<p>许多服务商通过“年付 7 折”“年付送双倍流量”吸引用户一次性预付 200–800 元。但即便运营多年的老牌机场，也无法承诺不受上游线路变更、支付渠道风控或不可抗力影响。把整年预算押注在单个账号上，风险收益比极不划算。</p>
<h2 id="when">二、什么情况下才考虑季付或年付小包</h2>
<p>仅建议在满足以下全部条件后，才考虑轻度季付或百元以内年付小包：</p>
<ul>
  <li>你已经通过至少 1–2 个月付周期验证该机场在你本地宽带晚高峰的稳定性；</li>
  <li>该档位金额属于即使完全损失也不会心疼的试错成本（例如 ¥30 季付轻量包）；</li>
  <li>你手头已经有另一家完全独立团队的备用订阅。</li>
</ul>
<h2 id="backup">三、高性价比的 1+1 双保险方案</h2>
<p>推荐做法是：主用一家月付 ¥20–¥40 档的专线机场（如查看 <a href="${rel(fp, "ranking/overall/index.html")}">综合排行榜</a>），同时再备一家不同团队的 ¥10–¥15 入门月付或按量付费包。当主力线路临时维护时，1 秒切换备用即可恢复工作。</p>`,
    },
  ];

  // =========================================================================
  // 3. 知识百科 (glossary/index.html + 5 篇百科)
  // =========================================================================
  const glossaryDefs: ArticleDefinition[] = [
    {
      section: "glossary",
      slug: "iplc-iepl",
      title: "什么是 IPLC 与 IEPL 专线？和普通直连、BGP 中继有什么区别 - 机场维度",
      description:
        "通俗解析 IPLC、IEPL 过境专线、BGP 国内中转与公网直连线路在物理路径、晚高峰丢包及价格成本上的区别。",
      h1: "什么是 IPLC 与 IEPL 专线？",
      lead: "IPLC（国际专线）与 IEPL（以太网专线）属于跨境内网传输通道，流量在境内入口进入后经运营商专用通道直达境外落地机房，绕开公网拥堵路由。",
      keywords: "IPLC IEPL 专线机场 BGP中继 直连节点 区别",
      toc: [
        { id: "def", label: "一、IPLC 与 IEPL 的核心定义" },
        { id: "diff", label: "二、专线 vs BGP 中转 vs 公网直连" },
        { id: "caveat", label: "三、如何识别虚假专线宣传" },
      ],
      related: [
        { label: "查看高端专线机场专题", path: "recommend/premium/index.html" },
        { label: "查看稳定性架构参考榜", path: "ranking/stable/index.html" },
        { label: "如何挑选靠谱机场", path: "blog/how-to-choose-airport/index.html" },
      ],
      renderContent: (fp) => `
<h2 id="def">一、IPLC 与 IEPL 的核心定义</h2>
<p><strong>IPLC（International Private Leased Circuit）</strong> 指国际私用出租线路，传统上偏向点对点链路；<strong>IEPL（International Ethernet Private Line）</strong> 是基于以太网技术的升级专线架构。在机场行业语境中，两者均指“国内骨干网入口 → 跨境内网专线 → 境外落地机”的架构。</p>
<h2 id="diff">二、专线 vs BGP 中转 vs 公网直连</h2>
<ul>
  <li><strong>公网直连：</strong>本地宽带直接连海外 VPS，成本最低但晚高峰容易因国际出口拥堵导致高丢包。</li>
  <li><strong>BGP 中转 / 公网隧道：</strong>先接入国内多线 BGP 机房，再通过优质国际带宽转发至海外，性价比高。</li>
  <li><strong>IPLC / IEPL 专线：</strong>不经普通公网跨境路由，延迟稳定、抗干扰较强，但专线带宽成本高，套餐售价也通常较高。</li>
</ul>
<h2 id="caveat">三、如何识别虚假专线宣传</h2>
<p>目前市场上不乏把普通公网中转包装成“全线 IEPL”的营销行为。判断时可参考品牌公开资料与历史运营时间，并通过月付实际体验晚高峰 20:00–23:00 的稳定性。相关品牌资料见 <a href="${rel(fp, "ranking/stable/index.html")}">稳定性架构排行榜</a>。</p>`,
    },
    {
      section: "glossary",
      slug: "protocols-ss-trojan-vless",
      title: "Shadowsocks、Trojan、VLESS Reality 与 Hysteria 2 协议有什么区别 - 机场维度",
      description:
        "对比 Shadowsocks (SS)、Trojan、VLESS Reality 与 Hysteria 2 四大主流机场代理协议的加密伪装特性、速度表现与客户端支持情况。",
      h1: "主流机场传输协议解析（SS / Trojan / VLESS / Hysteria 2）",
      lead: "选协议首先要看你的客户端是否兼容，其次看网络环境。在 IPLC 专线中，Shadowsocks 与 Trojan 最常见；在直连优化线路中，VLESS Reality 与 Hysteria 2 表现突出。",
      keywords: "Shadowsocks Trojan VLESS Reality Hysteria2 协议区别",
      toc: [
        { id: "ss", label: "1. Shadowsocks (SS / SS2022)" },
        { id: "trojan", label: "2. Trojan" },
        { id: "vless", label: "3. VLESS + Reality" },
        { id: "hy2", label: "4. Hysteria 2" },
      ],
      related: [
        { label: "Windows 客户端配置教程", path: "guides/windows/index.html" },
        { label: "Android 客户端教程", path: "guides/android/index.html" },
        { label: "传统 VPN 与机场区别", path: "blog/vpn-vs-airport/index.html" },
      ],
      renderContent: (fp) => `
<h2 id="ss">1. Shadowsocks (SS / SS2022)</h2>
<p>最经典且轻量化的代理协议，几乎所有主流客户端与路由器插件都原生支持。在 IPLC/IEPL 内网专线环境下开销极低，但如果在普通公网直连环境下使用老版本 SS，较容易被识别干扰。</p>
<h2 id="trojan">2. Trojan</h2>
<p>将代理流量完整伪装成标准 HTTPS（TLS 443 端口）网页流量，兼具良好隐蔽性与客户端通用性（Clash、Shadowrocket、sing-box 全支持），是当前中高端专线机场采用最广泛的协议之一。</p>
<h2 id="vless">3. VLESS + Reality</h2>
<p>Xray-core 主推的新一代无冗余加密协议，结合 Reality 后甚至无需自备域名与真实 TLS 证书即可借用高信誉目标指纹完成握手，常见于直连优化机场。</p>
<h2 id="hy2">4. Hysteria 2</h2>
<p>基于 QUIC（UDP）与自研拥塞控制的协议，在高丢包或弱网环境下具备很强的带宽抢占与抗拥堵能力，缺点是部分地区运营商会对 UDP 流量实施限速（QoS）。购买支持上述协议的机场后，可参考 <a href="${rel(fp, "guides/windows/index.html")}">Windows 教程</a> 或 <a href="${rel(fp, "guides/android/index.html")}">Android 教程</a> 完成配置。</p>`,
    },
    {
      section: "glossary",
      slug: "traffic-multiplier",
      title: "什么是机场节点倍率？1x、2x 与 0.5x 倍率如何影响可用流量 - 机场维度",
      description:
        "解释机场节点 1x、2x、0.5x 倍率计费规则及双向统计区别，帮你避免误把高倍率套餐当成高性价比方案。",
      h1: "什么是机场节点倍率及流量折算规则",
      lead: "节点倍率决定了你每消耗 1GB 实际网络流量时，机场后台会从你的套餐额度中扣除多少 GB。",
      keywords: "机场节点倍率 流量倍率 1x 2x 倍率怎么算",
      toc: [
        { id: "meaning", label: "一、倍率计费是如何扣费的" },
        { id: "reason", label: "二、为什么不同节点倍率不同" },
        { id: "check", label: "三、如何在客户端里识别倍率" },
      ],
      related: [
        { label: "如何判断套餐是否划算", path: "blog/how-to-calculate-value/index.html" },
        { label: "机场性价比排行榜", path: "ranking/value/index.html" },
        { label: "iOS 小火箭使用教程", path: "guides/ios/index.html" },
      ],
      renderContent: (fp) => `
<h2 id="meaning">一、倍率计费是如何扣费的</h2>
<ul>
  <li><strong>1x（标准无倍率）：</strong>实际下载 1GB 文件，后台扣除 1GB 流量。</li>
  <li><strong>2x / 3x（高倍率）：</strong>实际下载 1GB 文件，后台分别扣除 2GB 或 3GB 流量，相当于你的套餐实际容量打了对折或三分之一折。</li>
  <li><strong>0.2x / 0.5x（低倍率节点）：</strong>常见于直连下载节点，下载 1GB 仅扣 0.2GB 或 0.5GB。</li>
</ul>
<h2 id="reason">二、为什么不同节点倍率不同</h2>
<p>不同落地地区或线路的服务器采购成本差异巨大。例如高端 IEPL 专线、日本原生 IP 或冷门商宽落地成本远高于普通美国数据中心，因此部分机场会通过提高倍率来平衡成本。</p>
<h2 id="check">三、如何在客户端里识别倍率</h2>
<p>多数机场会在节点名称中直接标注 <code>[1x]</code>、<code>[2.0x]</code> 或 <code>[倍率:1.5]</code>。在比较不同机场的价格时，务必配合 <a href="${rel(fp, "blog/how-to-calculate-value/index.html")}">每 GB 成本核算方法</a> 与 <a href="${rel(fp, "ranking/value/index.html")}">性价比排行榜</a> 进行折算。</p>`,
    },
    {
      section: "glossary",
      slug: "subscription-link",
      title: "什么是机场订阅链接？安全保管、重置与防泄漏指南 - 机场维度",
      description:
        "介绍机场订阅链接（Subscription URL）的工作原理，为什么绝对不能公开分享，以及发现流量异常消耗后如何重置链接。",
      h1: "什么是机场订阅链接及安全使用注意事项",
      lead: "机场订阅链接本质上是一串包含你个人身份令牌（Token）的远程配置 URL，客户端通过它一次性批量拉取所有节点与规则。",
      keywords: "机场订阅链接 Subscription URL 订阅泄露 重置订阅",
      toc: [
        { id: "how", label: "一、订阅链接的作用与格式" },
        { id: "leak", label: "二、订阅链接泄露的后果" },
        { id: "reset", label: "三、如何安全保管与重置" },
      ],
      related: [
        { label: "订阅导入与常见故障排查", path: "guides/subscription-setup/index.html" },
        { label: "Windows 客户端教程", path: "guides/windows/index.html" },
        { label: "隐私政策", path: "privacy-policy/index.html" },
      ],
      renderContent: (fp) => `
<h2 id="how">一、订阅链接的作用与格式</h2>
<p>早期用户需要手动一条条输入服务器 IP、端口、加密方式与密码。引入订阅链接后，你只需复制一段类似 <code>https://example.com/api/v1/client/subscribe?token=xxxx</code> 的网址粘贴进客户端，客户端就会自动下载节点清单并在后台同步服务商的节点更新。</p>
<h2 id="leak">二、订阅链接泄露的后果</h2>
<p>由于 Token 直接对应你的账户身份与流量额度，<strong>任何拿到你完整订阅链接的人都可以直接导入使用你的节点</strong>，不仅会迅速耗光套餐流量，还可能触发多设备并发限制甚至导致账号被封禁。</p>
<h2 id="reset">三、如何安全保管与重置</h2>
<ul>
  <li>不要在公开论坛、QQ/TG 群或截图求助中暴露完整的订阅 URL（注意遮挡 <code>token=</code> 后半段）。</li>
  <li>不要把个人订阅链接粘贴到来源不明的第三方在线“订阅转换”网站，确需转换建议本地部署或使用客户端原生兼容格式。</li>
  <li>若发现流量莫名快速减少，请立即登录机场面板点击<strong>“重置订阅链接”</strong>，旧链接会即时失效。配置疑问可参考 <a href="${rel(fp, "guides/subscription-setup/index.html")}">订阅导入排错指南</a>。</li>
</ul>`,
    },
    {
      section: "glossary",
      slug: "native-ip-streaming",
      title: "什么是原生 IP 与 DNS 解锁？流媒体和 AI 服务识别机制解析 - 机场维度",
      description:
        "科普“原生 IP”、“广播 IP”与“DNS 解锁”的区别，解释为什么普通机房节点看不了 Netflix 非自制剧或容易被 AI 平台拒绝访问。",
      h1: "什么是原生 IP 与流媒体解锁机制",
      lead: "原生 IP 是指注册地与服务器所在物理机房一致且被数据库识别为当地常规网络的 IP；而流媒体和 AI 平台正是通过检查 IP 归属与机房属性来决定是否放行。",
      keywords: "原生IP 流媒体解锁 DNS解锁 Netflix解锁 ChatGPT IP",
      toc: [
        { id: "native", label: "一、原生 IP 与广播 IP 的区别" },
        { id: "dns", label: "二、什么是 DNS 流媒体解锁" },
        { id: "expect", label: "三、用户的合理预期管理" },
      ],
      related: [
        { label: "流媒体解锁机场推荐专题", path: "recommend/streaming/index.html" },
        { label: "AI 服务专用机场专题", path: "recommend/ai/index.html" },
        { label: "ChatGPT 节点选择指南", path: "blog/ai-node-selection-guide/index.html" },
      ],
      renderContent: (fp) => `
<h2 id="native">一、原生 IP 与广播 IP 的区别</h2>
<p><strong>原生 IP（Native IP）：</strong>IP Whois 注册国家与服务器实际所在地区完全一致，且较少被标记为高风险公共机房 IP。<strong>广播 IP：</strong>服务商将其他国家注册的 IP 段通过 BGP 广播到当前机房使用，常被流媒体平台判定为“跨区代理”而仅显示自制剧。</p>
<h2 id="dns">二、什么是 DNS 流媒体解锁</h2>
<p>由于纯净原生 IP 数量有限且租金昂贵，很多机场会通过内部 DNS 分流把特定流媒体或 AI 请求二次转发至专门的解锁机。这样既保留了入口专线的高速度，又能实现解锁功能；但一旦下游解锁 IP 被封，就会出现暂时失效直到运维更换 IP。</p>
<h2 id="expect">三、用户的合理预期管理</h2>
<p>无论是原生 IP 还是 DNS 解锁，都属于动态攻防状态，没有服务商能保证某一个 IP 永久 100% 解锁全部平台。选购流媒体或 AI 用途节点时，可先浏览 <a href="${rel(fp, "recommend/streaming/index.html")}">流媒体解锁专题</a> 与 <a href="${rel(fp, "recommend/ai/index.html")}">AI 专题</a>，并以月付试用实际检验当前可用性。</p>`,
    },
  ];

  const allGuidesDefs: ArticleDefinition[] = [
    ...guidesDefs.map((g) => ({ ...g, category: g.category || "核心平台教程" })),
    ...EXTRA_GUIDES,
  ];
  const allBlogDefs: ArticleDefinition[] = [
    ...blogDefs.map((b) => ({ ...b, category: b.category || "基础选购" })),
    ...BLOG_BATCH_1,
    ...BLOG_BATCH_2,
    ...BLOG_BATCH_3,
    ...BLOG_BATCH_4,
  ];

  // Add hub pages for guides, blog, glossary + individual articles
  {
    const filePath = "guides/index.html";
    const guideCategories = [...new Set(allGuidesDefs.map((g) => g.category || "核心平台教程"))];
    const meta: PageMeta = {
      filePath,
      canonicalPath: "/guides/",
      title: `机场客户端使用教程中心（共 ${allGuidesDefs.length} 篇）：全平台配置与排错指南 - 机场维度`,
      description:
        "覆盖 Windows、Android、iOS、macOS、Linux、OpenWrt 软路由、Apple TV、开发终端与防泄漏排查的 30 篇完整图文教程。",
      h1: `机场与 VPN 客户端使用教程中心（共 ${allGuidesDefs.length} 篇）`,
      activeNav: "guides",
      breadcrumbs: [
        { label: "首页", path: "index.html" },
        { label: "使用教程" },
      ],
    };
    const bodyHtml = `
<section class="section">
  <div class="container">
    <h1>${escapeHtml(meta.h1)}</h1>
    <p class="hero-lead">按设备操作系统、软路由或排错主题筛选对应教程（当前共收录 <strong><span id="filter-count">${allGuidesDefs.length}</span></strong> 篇教程，每篇均支持上一篇/下一篇连续翻阅）。</p>
    <div class="reading-paths" aria-label="新手快速阅读路线">
      <div class="reading-path-card">
        <h3>桌面电脑快速上手路线</h3>
        <ol>
          <li><a href="${rel(filePath, "guides/windows/index.html")}">Windows Clash Verge Rev</a> / <a href="${rel(filePath, "guides/macos/index.html")}">macOS</a></li>
          <li><a href="${rel(filePath, "guides/subscription-setup/index.html")}">订阅导入与分流排错</a></li>
          <li><a href="${rel(filePath, "guides/clash-tun-mode/index.html")}">开启 TUN 虚拟网卡模式</a></li>
        </ol>
      </div>
      <div class="reading-path-card">
        <h3>手机平板（iOS / 安卓）路线</h3>
        <ol>
          <li><a href="${rel(filePath, "guides/us-apple-id-register/index.html")}">安全注册非大陆区 Apple ID</a></li>
          <li><a href="${rel(filePath, "guides/ios/index.html")}">iOS 小火箭</a> / <a href="${rel(filePath, "guides/android/index.html")}">Android 客户端</a></li>
          <li><a href="${rel(filePath, "guides/dns-leak-check/index.html")}">DNS 与 WebRTC 泄漏检测</a></li>
        </ol>
      </div>
      <div class="reading-path-card">
        <h3>开发者与软路由进阶路线</h3>
        <ol>
          <li><a href="${rel(filePath, "guides/terminal-git-proxy/index.html")}">终端 Git / NPM / Curl 代理</a></li>
          <li><a href="${rel(filePath, "guides/vscode-cursor-proxy/index.html")}">VS Code / Cursor IDE 配置</a></li>
          <li><a href="${rel(filePath, "guides/openwrt-openclash/index.html")}">OpenWrt 软路由 OpenClash</a></li>
        </ol>
      </div>
    </div>
    <div data-filter-bar style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:1.5rem;">
      <button type="button" class="btn btn-sm btn-primary" data-filter-cat="all">全部 (${allGuidesDefs.length})</button>
      ${guideCategories
        .map((c) => {
          const cnt = allGuidesDefs.filter((g) => (g.category || "核心平台教程") === c).length;
          return `<button type="button" class="btn btn-sm btn-secondary" data-filter-cat="${escapeHtml(c)}">${escapeHtml(c)} (${cnt})</button>`;
        })
        .join("\n      ")}
    </div>
    <div class="grid-3">
      ${allGuidesDefs
        .map(
          (g) => `<article class="card" data-item-cat="${escapeHtml(g.category || "核心平台教程")}">
        <div class="card-meta"><span class="badge badge-blue">${escapeHtml(g.category || "核心平台教程")}</span><span>${SITE_CONFIG.lastUpdated}</span></div>
        <h2 class="card-title"><a href="${rel(filePath, `guides/${g.slug}/index.html`)}">${escapeHtml(g.h1)}</a></h2>
        <p style="font-size:0.92rem;">${escapeHtml(g.description)}</p>
        <a class="more-link" style="margin-top:auto;" href="${rel(filePath, `guides/${g.slug}/index.html`)}">查看图文步骤 →</a>
      </article>`
        )
        .join("\n")}
    </div>
  </div>
</section>`;
    pages.push({
      filePath,
      canonicalPath: "/guides/",
      lastmod: SITE_CONFIG.lastUpdated,
      title: meta.title,
      description: meta.description,
      html: renderPageShell(meta, bodyHtml),
      searchKeywords: "客户端教程 Windows Android iOS macOS Linux OpenWrt 小火箭 Clash Verge",
      featuredInSearch: true,
    });
  }

  allGuidesDefs.forEach((g, idx) => {
    pages.push(renderArticlePage(g, allGuidesDefs, idx));
  });

  {
    const filePath = "blog/index.html";
    const blogCategories = [...new Set(allBlogDefs.map((b) => b.category || "基础选购"))];
    const meta: PageMeta = {
      filePath,
      canonicalPath: "/blog/",
      title: `机场选购指南与深度文章（共 ${allBlogDefs.length} 篇）：避坑清单、协议对比与实战经验 - 机场维度`,
      description:
        "机场维度 100 篇原创深度解析专栏：涵盖客户端对比、分流规则、节点地区、AI/流媒体场景、协议原理、安全排错与 14 品牌参数横评。",
      h1: `机场选购指南与技术解析文章（共 ${allBlogDefs.length} 篇）`,
      activeNav: "blog",
      breadcrumbs: [
        { label: "首页", path: "index.html" },
        { label: "博客文章" },
      ],
    };
    const bodyHtml = `
<section class="section">
  <div class="container">
    <h1>${escapeHtml(meta.h1)}</h1>
    <p class="hero-lead">每一篇文章对应一个具体的选购决策或技术痛点，可使用下方推荐路线或主题标签筛选浏览（当前共收录 <strong><span id="filter-count">${allBlogDefs.length}</span></strong> 篇文章，每篇均可直接跳转到下一篇）。</p>
    <div class="reading-paths" aria-label="推荐阅读路径">
      <div class="reading-path-card">
        <h3>路线 A：零基础新手防踩坑</h3>
        <ol>
          <li><a href="${rel(filePath, "blog/how-to-choose-airport/index.html")}">购买前必查的 6 个核心维度</a></li>
          <li><a href="${rel(filePath, "blog/vpn-vs-airport/index.html")}">传统 VPN 与机场核心区别</a></li>
          <li><a href="${rel(filePath, "blog/2026-airport-checklist-summary/index.html")}">2026 买前买后一步步核查表</a></li>
        </ol>
      </div>
      <div class="reading-path-card">
        <h3>路线 B：精算性价比与防失联</h3>
        <ol>
          <li><a href="${rel(filePath, "blog/how-to-calculate-value/index.html")}">每 GB 单价与倍率核算公式</a></li>
          <li><a href="${rel(filePath, "blog/monthly-vs-annual-plan/index.html")}">月付 vs 年付风险控制</a></li>
          <li><a href="${rel(filePath, "blog/two-airport-backup-matrix/index.html")}">¥30 内“1 主力 + 1 备用”组合</a></li>
        </ol>
      </div>
      <div class="reading-path-card">
        <h3>路线 C：AI / 流媒体与协议进阶</h3>
        <ol>
          <li><a href="${rel(filePath, "blog/ai-node-selection-guide/index.html")}">ChatGPT / Claude 节点选择</a></li>
          <li><a href="${rel(filePath, "blog/netflix-4k-bandwidth-guide/index.html")}">Netflix 4K 带宽与流量测算</a></li>
          <li><a href="${rel(filePath, "blog/vless-reality-vs-trojan/index.html")}">VLESS Reality 与 Trojan 对比</a></li>
        </ol>
      </div>
    </div>
    <div data-filter-bar style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:1.5rem;">
      <button type="button" class="btn btn-sm btn-primary" data-filter-cat="all">全部 (${allBlogDefs.length})</button>
      ${blogCategories
        .map((c) => {
          const cnt = allBlogDefs.filter((b) => (b.category || "基础选购") === c).length;
          return `<button type="button" class="btn btn-sm btn-secondary" data-filter-cat="${escapeHtml(c)}">${escapeHtml(c)} (${cnt})</button>`;
        })
        .join("\n      ")}
    </div>
    <div class="grid-3">
      ${allBlogDefs
        .map(
          (b) => `<article class="card" data-item-cat="${escapeHtml(b.category || "基础选购")}">
        <div class="card-meta"><span class="badge badge-blue">${escapeHtml(b.category || "基础选购")}</span><span>${SITE_CONFIG.lastUpdated}</span></div>
        <h2 class="card-title"><a href="${rel(filePath, `blog/${b.slug}/index.html`)}">${escapeHtml(b.h1)}</a></h2>
        <p style="font-size:0.9rem;">${escapeHtml(b.description)}</p>
        <a class="more-link" style="margin-top:auto;" href="${rel(filePath, `blog/${b.slug}/index.html`)}">阅读全文 →</a>
      </article>`
        )
        .join("\n")}
    </div>
  </div>
</section>`;
    pages.push({
      filePath,
      canonicalPath: "/blog/",
      lastmod: SITE_CONFIG.lastUpdated,
      title: meta.title,
      description: meta.description,
      html: renderPageShell(meta, bodyHtml),
      searchKeywords: "机场博客 选购指南 避坑文章 协议解析",
      featuredInSearch: true,
    });
  }

  allBlogDefs.forEach((b, idx) => {
    pages.push(renderArticlePage(b, allBlogDefs, idx));
  });

  {
    const filePath = "glossary/index.html";
    const meta: PageMeta = {
      filePath,
      canonicalPath: "/glossary/",
      title: "机场与 VPN 节点知识百科：专线、协议、倍率与原生 IP 术语解析 - 机场维度",
      description:
        "中文机场术语知识百科：深入浅出解释 IPLC/IEPL 专线、SS/Trojan/VLESS/Hysteria 2 协议、流量倍率、订阅链接安全与原生 IP。",
      h1: "机场与 VPN 节点术语知识百科",
      activeNav: "guides",
      breadcrumbs: [
        { label: "首页", path: "index.html" },
        { label: "知识百科" },
      ],
    };
    const bodyHtml = `
<section class="section">
  <div class="container">
    <h1>${escapeHtml(meta.h1)}</h1>
    <p class="hero-lead">读懂核心网络术语，不被夸张营销词汇误导，轻松看懂每家机场套餐背后的真实架构与计费逻辑。</p>
    <div class="grid-3">
      ${glossaryDefs
        .map(
          (g) => `<article class="card">
        <h2 class="card-title"><a href="${rel(filePath, `glossary/${g.slug}/index.html`)}">${escapeHtml(g.h1)}</a></h2>
        <p style="font-size:0.92rem;">${escapeHtml(g.description)}</p>
        <a class="more-link" style="margin-top:auto;" href="${rel(filePath, `glossary/${g.slug}/index.html`)}">查看词条解析 →</a>
      </article>`
        )
        .join("\n")}
    </div>
  </div>
</section>`;
    pages.push({
      filePath,
      canonicalPath: "/glossary/",
      lastmod: SITE_CONFIG.lastUpdated,
      title: meta.title,
      description: meta.description,
      html: renderPageShell(meta, bodyHtml),
      searchKeywords: "知识百科 术语 IPLC IEPL 倍率 原生IP",
    });
  }

  glossaryDefs.forEach((g, idx) => {
    pages.push(renderArticlePage(g, glossaryDefs, idx));
  });

  // =========================================================================
  // 4. 可信度页面 (about / contact / editorial-policy / privacy-policy / disclaimer) + 404
  // =========================================================================
  const trustPages: {
    slug: string;
    title: string;
    desc: string;
    h1: string;
    body: (fp: string) => string;
  }[] = [
    {
      slug: "about",
      title: "关于我们 - 机场维度（jichangwd.world）",
      desc: "了解机场维度（jichangwd.world）的建站目标、结构化资料整理方法以及我们坚持的客观透明核验原则。",
      h1: "关于机场维度（jichangwd.world）",
      body: (fp) => `
<p><strong>机场维度（jichangwd.world）</strong>是一个专注于中文网络加速服务资料整理、客户端教程编写与参数透明对比的独立资讯站点。</p>
<h2>为什么建立这个网站？</h2>
<p>中文搜索环境下的“机场推荐”“VPN 推荐”内容长期充斥着大量无法验证的测速截图、夸张排名以及隐瞒限制的推广文案。我们希望通过统一的数据结构，把价格、计费周期、倍率规则、协议兼容性与风险提示清晰呈现，并如实标注未核实信息。</p>
<h2>站点原则</h2>
<ul>
  <li>不虚构编辑人数、测试实验室背景或虚假用户评价。</li>
  <li>未经过实际连续测速的指标一律标注“尚未核实”。</li>
  <li>持续维护开源客户端（Clash Verge Rev、v2rayN、Shadowrocket）的合规安装与使用教程。</li>
</ul>
<p>进一步了解我们的评分与核验细则，请查阅 <a href="${rel(fp, "editorial-policy/index.html")}">编辑政策与评分标准</a>。</p>`,
    },
    {
      slug: "contact",
      title: "联系方式与勘误反馈 - 机场维度",
      desc: "通过 Gmail（xintangtang888@gmail.com）或 Telegram（@xintangtang）向机场维度提交套餐价格变动通知、域名变更勘误与商务合作洽谈。",
      h1: "联系方式与数据勘误",
      body: (fp) => `
<p>机场服务商的套餐定价、流量额度与官网入口可能随时发生调整。无论是品牌收录与商务合作洽谈，还是提交套餐过时勘误、失效链接反馈，均可通过以下官方渠道直接联系我们。</p>
<div class="grid-2" style="margin:1.25rem 0;">
  <div class="card">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.55rem;">
      <span class="badge badge-blue">Gmail 官方邮箱</span>
      <span style="font-size:0.78rem;color:var(--text-muted);">商务洽谈 · 资料勘误</span>
    </div>
    <p style="font-family:var(--font-mono);font-weight:700;font-size:1rem;color:var(--ink-dark);margin-bottom:0.55rem;">${SITE_CONFIG.contactEmail}</p>
    <p style="font-size:0.88rem;margin-bottom:0.85rem;">适合发送品牌官方参数核验表、价格变动截图证据及商务合作函件。</p>
    <div class="hero-actions" style="margin:0;">
      <a class="btn btn-sm btn-gmail" href="mailto:${SITE_CONFIG.contactEmail}">发送 Gmail 邮件</a>
      <button type="button" class="btn btn-sm btn-secondary copy-contact-btn" data-copy="${SITE_CONFIG.contactEmail}">复制邮箱</button>
    </div>
  </div>
  <div class="card">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.55rem;">
      <span class="badge badge-green">Telegram (TLG)</span>
      <span style="font-size:0.78rem;color:var(--text-muted);">即时通讯 · 快速响应</span>
    </div>
    <p style="font-family:var(--font-mono);font-weight:700;font-size:1rem;color:var(--ink-dark);margin-bottom:0.55rem;">${SITE_CONFIG.contactTelegram}</p>
    <p style="font-size:0.88rem;margin-bottom:0.85rem;">适合紧急域名切换通知、最新优惠码更新核对与快速沟通反馈。</p>
    <div class="hero-actions" style="margin:0;">
      <a class="btn btn-sm btn-tlg" href="${SITE_CONFIG.contactTelegramUrl}" target="_blank" rel="noopener noreferrer">打开 Telegram 对话</a>
      <button type="button" class="btn btn-sm btn-secondary copy-contact-btn" data-copy="${SITE_CONFIG.contactTelegram}">复制账号</button>
    </div>
  </div>
</div>
<h2>其他开源公开渠道</h2>
<ul>
  <li><strong>GitHub 仓库 Issues：</strong><a href="https://github.com/tangtang856/jichangwd.world/issues" rel="noopener noreferrer" target="_blank">github.com/tangtang856/jichangwd.world/issues</a>（公开透明可追溯）</li>
</ul>
<h2>提交勘误或合作时建议附带</h2>
<ul>
  <li>涉及的品牌名称或具体页面 URL</li>
  <li>具体变动字段（如价格调整、倍率变化、协议停用、新优惠码等）及可查证截图或官方公告说明</li>
</ul>
<p>我们核实后会同步更新统一数据库与页面最后核验日期。相关准则详见 <a href="${rel(fp, "editorial-policy/index.html")}">编辑政策</a>。</p>`,
    },
    {
      slug: "editorial-policy",
      title: "编辑政策、资料核验标准与排行榜评分说明 - 机场维度",
      desc: "公开披露机场维度的内容来源、推荐标准、排行榜计算公式、更新机制、商业合作与联盟推广披露原则。",
      h1: "编辑政策与数据核验标准",
      body: (fp) => `
<h2>一、内容来源与资料分级</h2>
<p>本站所有机场资料分为以下四类并严格在页面中区分展示：</p>
<ol>
  <li><strong>官方公开资料：</strong>来自品牌公开面板介绍或公开导航资料的套餐档位、协议列表与地区说明。</li>
  <li><strong>编辑整理资料：</strong>由编辑按统一公式核算的每 GB 单价、适合人群归类与买前风控提示。</li>
  <li><strong>实际测试结果：</strong>仅当确实完成连续测试并保留记录时才标记为 <code>tested</code>；目前全站所有条目均标为“公开参考资料（未含本站实测）”。</li>
  <li><strong>尚未核实资料：</strong>如实时晚高峰速率、实时并发设备数、当前可用备用域名等，一律明示“尚未核实”。</li>
</ol>
<h2>二、推荐标准与排行依据</h2>
<ul>
  <li><strong>综合榜（满分 100）：</strong>线路架构公开说明 35 分 + 定价透明度与门槛 35 分 + 协议与通用客户端兼容性 30 分。未测速绝不计入测速分。</li>
  <li><strong>性价比榜：</strong><code>每 GB 单价 = 月均等效价格 ÷ (月均流量 ÷ 倍率)</code>，严格区分月付与年付，自动排除不限时包和未核实价格的档位。</li>
</ul>
<h2>三、更新机制</h2>
<p>本站数据库集中维护于统一源数据文件，每次内容变动均会同步更新页面的“最后核验日期”，并通过 <a href="${rel(fp, "sitemap-index.xml")}">Sitemap</a> 与 IndexNow 增量通知搜索引擎。</p>
<h2>四、商业合作与联盟推广披露</h2>
<p>本站部分品牌的“直达官网”按钮包含联盟推广链接（<code>rel="sponsored noopener noreferrer"</code>），当读者通过该链接注册或购买时，本站可能会获得少量推广佣金，但这<strong>不会增加你的购买成本</strong>，也<strong>绝不影响</strong>本站排行榜的公开计算公式、缺点剖析以及“尚未核实”风险提示的客观展示。</p>`,
    },
    {
      slug: "privacy-policy",
      title: "隐私政策 - 机场维度",
      desc: "机场维度（jichangwd.world）隐私政策：说明纯静态网站的数据收集原则、本地交互与第三方托管日志说明。",
      h1: "隐私政策",
      body: () => `
<p>生效与更新日期：${SITE_CONFIG.lastUpdated}</p>
<h2>一、信息收集说明</h2>
<p><strong>机场维度（${SITE_CONFIG.domain}）</strong>是一个纯静态技术资讯网站。本站不提供用户注册登录功能，不主动收集你的姓名、手机号、邮箱、支付信息或代理订阅链接。</p>
<h2>二、交互工具与本地运行</h2>
<p>本站的站内搜索框与<a href="../compare/index.html">机场横向对比工具</a>完全在你的浏览器本地内存中运行，不会把你选择的对比品牌或搜索词上传到外部服务器。</p>
<h2>三、基础访问日志</h2>
<p>网站托管于 Cloudflare Pages 时，基础设施层可能会依据其标准安全策略处理必要的请求 IP 与访问日志，用于防御恶意流量与保障正常访问。</p>
<h2>四、外部链接</h2>
<p>站内包含前往开源客户端仓库（如 GitHub）或外部文档的链接。点击离开本站后，请遵循目标网站的隐私政策。</p>`,
    },
    {
      slug: "disclaimer",
      title: "免责声明与风险提示 - 机场维度",
      desc: "机场维度免责声明：本站仅提供公开网络技术资料整理与客户端科普教程，不运营任何跨境代理服务器。",
      h1: "免责声明与风险提示",
      body: (fp) => `
<h2>一、服务性质声明</h2>
<p><strong>机场维度（${SITE_CONFIG.domain}）</strong>仅作为信息整理与客户端使用科普站点。本站<strong>不架设、不运营、不销售</strong>任何代理节点、VPN 服务或网络接入产品。</p>
<h2>二、信息准确性与时效性</h2>
<p>跨境代理行业变动频繁，任何服务商的定价、流量政策、域名与可用性均可能随时变化。本站虽尽力核验公开资料并标注核验日期，但不对第三方服务商的实际连通率、速度或长期存续作任何担保。</p>
<h2>三、消费与合规风险提示</h2>
<ul>
  <li>强烈建议用户勿轻信永久套餐或高额长期预付，控制单次试错预算。</li>
  <li>请用户自觉遵守所在国家与地区的法律法规，合规合法使用网络技术与软件工具。</li>
</ul>
<p>如有信息勘误，请通过 <a href="${rel(fp, "contact/index.html")}">联系方式页面</a> 与我们联系。</p>`,
    },
  ];

  for (const tp of trustPages) {
    const filePath = `${tp.slug}/index.html`;
    const meta: PageMeta = {
      filePath,
      canonicalPath: `/${tp.slug}/`,
      title: tp.title,
      description: tp.desc,
      h1: tp.h1,
      activeNav: "none",
      breadcrumbs: [
        { label: "首页", path: "index.html" },
        { label: tp.h1 },
      ],
    };
    const bodyHtml = `
<section class="section">
  <div class="container" style="max-width:860px;">
    <article class="article-main">
      <h1>${escapeHtml(tp.h1)}</h1>
      ${tp.body(filePath)}
    </article>
  </div>
</section>`;
    pages.push({
      filePath,
      canonicalPath: `/${tp.slug}/`,
      lastmod: SITE_CONFIG.lastUpdated,
      title: meta.title,
      description: meta.description,
      html: renderPageShell(meta, bodyHtml),
      searchKeywords: `${tp.h1} ${tp.slug}`,
    });
  }

  // 404 Page (noindex, strict relative paths from root)
  {
    const filePath = "404.html";
    const meta: PageMeta = {
      filePath,
      canonicalPath: "/404.html",
      title: "页面未找到 (404) - 机场维度",
      description: "你访问的页面不存在或已移动，请返回首页或使用站内导航继续浏览。",
      h1: "404 · 抱歉，该页面不存在或已移动",
      activeNav: "none",
      robots: "noindex, nofollow",
    };
    const bodyHtml = `
<section class="section">
  <div class="container" style="max-width:720px;text-align:center;padding:3rem 1rem;">
    <h1>${escapeHtml(meta.h1)}</h1>
    <p>你输入的网址可能存在拼写错误，或页面已迁移至新的专题路径。你可以返回首页或直达常用栏目：</p>
    <div class="hero-actions" style="justify-content:center;margin-top:1.5rem;">
      <a class="btn btn-primary" href="index.html">返回首页</a>
      <a class="btn btn-secondary" href="recommend/index.html">机场推荐专题</a>
      <a class="btn btn-secondary" href="ranking/overall/index.html">机场排行榜</a>
      <a class="btn btn-secondary" href="compare/index.html">横向对比工具</a>
    </div>
  </div>
</section>`;
    pages.push({
      filePath,
      canonicalPath: "/404.html",
      lastmod: SITE_CONFIG.lastUpdated,
      robots: "noindex, nofollow",
      title: meta.title,
      description: meta.description,
      html: renderPageShell(meta, bodyHtml),
      searchKeywords: "404",
    });
  }

  return pages;
}
