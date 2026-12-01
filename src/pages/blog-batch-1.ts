import { rel } from "../templates/layout.js";
import type { ArticleDefinition } from "./content-and-trust.js";

export const BLOG_BATCH_1: ArticleDefinition[] = [
  {
    section: "blog",
    slug: "clash-verge-rev-vs-v2rayn",
    category: "客户端对比",
    title: "Clash Verge Rev 和 v2rayN 怎么选？Windows 两大主流客户端深度对比 - 机场维度",
    description: "从内核架构、规则分流体验、界面易用性与协议支持维度对比 Clash Verge Rev 与 v2rayN，帮你选对 Windows 客户端。",
    h1: "Clash Verge Rev 与 v2rayN 怎么选？Windows 客户端对比",
    lead: "追求美观图形界面、自动化规则分流与订阅即插即用选 Clash Verge Rev；偏好极简轻量化、多内核切换及单节点手动调试选 v2rayN。",
    keywords: "Clash Verge Rev v2rayN 对比 Windows 机场客户端",
    toc: [
      { id: "core", label: "一、内核与协议兼容差异" },
      { id: "rule", label: "二、分流规则与易用性对比" },
      { id: "pick", label: "三、不同人群最终建议" },
    ],
    related: [
      { label: "Windows 客户端配置教程", path: "guides/windows/index.html" },
      { label: "Mihomo 与 sing-box 内核对比", path: "blog/mihomo-vs-singbox-core/index.html" },
      { label: "新手入门机场推荐", path: "recommend/beginner/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="core">一、内核与协议兼容差异</h2>
<p><strong>Clash Verge Rev</strong> 默认内置 Mihomo（Clash Meta）内核，原生解析 YAML 订阅，支持 Shadowsocks、Trojan、VLESS Reality、Hysteria 2 与 TUIC；<strong>v2rayN</strong> 则同时支持 Xray-core 与 sing-box 双核心切换，对刚发布的实验性传输层参数跟进往往最快。</p>
<h2 id="rule">二、分流规则与易用性对比</h2>
<p>多数商业机场直接下发完整的 Clash YAML 策略组（如流媒体分组、AI 分组、自动测速组），导入 Clash Verge Rev 后即可按规则精准分流；v2rayN 默认拉取的 Base64 节点列表仅提供基础绕过大陆规则，精细策略需要用户自行配置路由规则集。</p>
<h2 id="pick">三、不同人群最终建议</h2>
<p>新手及日常办公用户直接安装 Clash Verge Rev 更省心；习惯多机场单节点混合管理或折腾自建节点的技术玩家更适合 v2rayN。详细安装步骤见 <a href="${rel(fp, "guides/windows/index.html")}">Windows 使用教程</a>。</p>`,
  },
  {
    section: "blog",
    slug: "shadowrocket-vs-stash-vs-quantumultx",
    category: "客户端对比",
    title: "iOS 代理软件对比：Shadowrocket 小火箭、Stash 与 Quantumult X 选购指南 - 机场维度",
    description: "全面比较苹果手机三大主流代理工具：小火箭 Shadowrocket、Stash 与 Quantumult X 在价格、规则兼容性及上手难度上的差异。",
    h1: "iOS 代理软件对比：Shadowrocket、Stash 与 Quantumult X",
    lead: "预算有限且求全协议通吃买 Shadowrocket（小火箭）；电脑端重度使用 Clash 规则想手机无缝复用买 Stash；偏好高度自定义复写与调试买 Quantumult X。",
    keywords: "Shadowrocket Stash Quantumult X 对比 小火箭 圈X",
    toc: [
      { id: "price", label: "一、App Store 定价与生态定位" },
      { id: "compat", label: "二、机场订阅与协议兼容度" },
      { id: "choice", label: "三、新手该买哪一款不踩坑" },
    ],
    related: [
      { label: "iOS 小火箭配置教程", path: "guides/ios/index.html" },
      { label: "iOS Stash 客户端教程", path: "guides/ios-stash/index.html" },
      { label: "iOS Quantumult X 教程", path: "guides/ios-quantumult-x/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="price">一、App Store 定价与生态定位</h2>
<p>三款均属非大陆区 App Store 一次性买断或内购应用：<strong>Shadowrocket</strong> 标价较低（约 $2.99）且长期高性价比；<strong>Quantumult X</strong> 定位脚本与重写进阶工具；<strong>Stash</strong> 则是专门面向 Clash YAML 生态的现代客户端。</p>
<h2 id="compat">二、机场订阅与协议兼容度</h2>
<p>Shadowrocket 对各类冷门或最新协议（包括 VLESS Reality、Hysteria 2、WireGuard 等）支持最全；Stash 能直接吃下机场下发的 Clash 策略组；Quantumult X 对部分非标准新协议需要等待适配或机场提供专门的 QX 订阅转换。</p>
<h2 id="choice">三、新手该买哪一款不踩坑</h2>
<p>90% 的普通用户买 <strong>Shadowrocket</strong> 即可一步到位。具体下载注意事项（勿登他人 iCloud）见 <a href="${rel(fp, "guides/us-apple-id-register/index.html")}">安全注册美区 Apple ID 指南</a>。</p>`,
  },
  {
    section: "blog",
    slug: "mihomo-vs-singbox-core",
    category: "客户端对比",
    title: "Mihomo（Clash Meta）与 sing-box 内核对比：协议支持、内存占用与规则生态 - 机场维度",
    description: "深入对比当下两大开源代理内核 Mihomo 与 sing-box 的配置格式、性能表现及适用终端平台。",
    h1: "Mihomo 与 sing-box 内核对比解析",
    lead: "Mihomo 继承了庞大的 Clash YAML 规则生态，机场开箱即用度极高；sing-box 采用统一 JSON 架构，内存控制出色，已成为众多跨平台新客户端的底层引擎。",
    keywords: "Mihomo Clash Meta sing-box 内核对比",
    toc: [
      { id: "eco", label: "一、配置文件与机场订阅生态" },
      { id: "perf", label: "二、内存占用与移动端表现" },
      { id: "trend", label: "三、用户侧实际选型建议" },
    ],
    related: [
      { label: "Linux sing-box 命令行教程", path: "guides/linux-sing-box/index.html" },
      { label: "Karing 与 Hiddify 对比", path: "blog/karing-vs-hiddify/index.html" },
      { label: "主流协议解析", path: "glossary/protocols-ss-trojan-vless/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="eco">一、配置文件与机场订阅生态</h2>
<p>目前绝大多数中文机场后台默认输出 <code>Clash</code>（即 Mihomo/Meta 兼容 YAML）订阅链接，因此基于 Mihomo 的 Clash Verge Rev、FlClash 与 OpenClash 能直接拿到完整的国家分组与自动测速组；而 sing-box 原生使用 JSON 配置，通常需要机场专门提供 sing-box 订阅或通过客户端自动解析。</p>
<h2 id="perf">二、内存占用与移动端表现</h2>
<p>sing-box 在代码架构上更加紧凑，在低内存路由器、Android 端（如 NekoBox）与轻量后台守护场景中内存开销控制表现较好；Mihomo 在处理数万条经典 RULE-SET 时也已大幅优化了 GeoData 内存。</p>
<h2 id="trend">三、用户侧实际选型建议</h2>
<p>只要你的机场提供标准协议节点，两个内核都能流畅运行。偏好成熟分流生态选 Clash Verge Rev / FlClash；偏好极简跨平台与最新协议体验可尝试基于 sing-box 的 <a href="${rel(fp, "guides/windows-karing/index.html")}">Karing</a> 或 <a href="${rel(fp, "guides/android-nekobox/index.html")}">NekoBox</a>。</p>`,
  },
  {
    section: "blog",
    slug: "openclash-vs-passwall",
    category: "客户端对比",
    title: "软路由插件对比：OpenClash 和 PassWall 在家庭宽带环境下如何抉择 - 机场维度",
    description: "对比 OpenWrt 两大代理插件 OpenClash 与 PassWall 的资源占用、规则管理复杂度及稳定性表现。",
    h1: "OpenWrt 软路由插件：OpenClash 与 PassWall 对比",
    lead: "硬件性能充裕（x86 或高配 ARM）且已有机场 Clash 订阅优先选 OpenClash；百元小内存硬路由或追求极简节点列表切换选 PassWall。",
    keywords: "OpenClash PassWall 对比 OpenWrt 软路由",
    toc: [
      { id: "hw", label: "一、路由器内存与 CPU 开销对比" },
      { id: "ui", label: "二、订阅管理与故障排查体验" },
      { id: "advice", label: "三、家庭网络部署建议" },
    ],
    related: [
      { label: "OpenWrt OpenClash 教程", path: "guides/openwrt-openclash/index.html" },
      { label: "OpenWrt PassWall 教程", path: "guides/openwrt-passwall/index.html" },
      { label: "软路由 vs 单机客户端对比", path: "blog/router-proxy-vs-device-proxy/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="hw">一、路由器内存与 CPU 开销对比</h2>
<p>OpenClash 运行 Mihomo 内核加上庞大的规则缓存，建议至少留有 512MB 以上可用内存；PassWall 可以根据需求只调用轻量的 sing-box 或 Xray 单节点通道，在 256MB 内存设备上也能稳定运行。</p>
<h2 id="ui">二、订阅管理与故障排查体验</h2>
<p>OpenClash 拥有可视化的 Dashboard（MetaCubeXD/Yacd），方便在电脑浏览器实时查看哪条请求走了哪个节点；PassWall 更接近经典列表管理，上手快、出现 DNS 环路问题的概率也相对更低。</p>
<h2 id="advice">三、家庭网络部署建议</h2>
<p>建议在旁路由模式下测试，确认不会拖慢全家国内宽带后再长期启用。详细操作可分别对照 <a href="${rel(fp, "guides/openwrt-openclash/index.html")}">OpenClash 教程</a> 与 <a href="${rel(fp, "guides/openwrt-passwall/index.html")}">PassWall 教程</a>。</p>`,
  },
  {
    section: "blog",
    slug: "karing-vs-hiddify",
    category: "客户端对比",
    title: "新一代全平台开源客户端对比：Karing 与 Hiddify 优缺点分析 - 机场维度",
    description: "比较 Karing 与 Hiddify 两款基于 sing-box 的全平台免费开源工具在多订阅融合、新手引导和分流灵活性上的区别。",
    h1: "全平台开源客户端对比：Karing 与 Hiddify",
    lead: "两款工具都基于 sing-box 且界面友好：Karing 擅长同时导入并混用多家机场订阅、自定义分流细；Hiddify 胜在配置极简、一键即用。",
    keywords: "Karing Hiddify 对比 开源梯子客户端",
    toc: [
      { id: "multi", label: "一、多机场订阅融合能力" },
      { id: "ui", label: "二、界面复杂度与新手适应度" },
      { id: "verdict", label: "三、如何搭配选择" },
    ],
    related: [
      { label: "Karing 新手配置教程", path: "guides/windows-karing/index.html" },
      { label: "Hiddify 配置教程", path: "guides/windows-hiddify/index.html" },
      { label: "双机场主备组合思路", path: "blog/two-airport-backup-matrix/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="multi">一、多机场订阅融合能力</h2>
<p>如果你同时购买了两家机场（例如主力专线 + 不限时备用），<strong>Karing</strong> 允许把多个不同格式的订阅合并在同一个自动故障转移或分流体系内，不用来回切换配置档案；Hiddify 则一次主要激活一个配置文件。</p>
<h2 id="ui">二、界面复杂度与新手适应度</h2>
<p>Hiddify 设置项极少，选好 China 区域并导入链接就能连接，适合极度怕麻烦的用户；Karing 在保留向导的基础上提供了更精细的路由规则组管理。</p>
<h2 id="verdict">三、如何搭配选择</h2>
<p>单一机场轻度用户可装 <a href="${rel(fp, "guides/windows-hiddify/index.html")}">Hiddify</a>；遵循“主用+备用”双机场策略的用户，可以尝试 <a href="${rel(fp, "guides/windows-karing/index.html")}">Karing</a> 或 Clash Verge Rev。</p>`,
  },
  {
    section: "blog",
    slug: "custom-app-vs-open-source-client",
    category: "客户端对比",
    title: "机场自研一键客户端与第三方开源客户端哪个更安全？优劣势深度剖析 - 机场维度",
    description: "客观分析商家定制一键客户端与 Clash Verge Rev、Shadowrocket 等通用客户端在隐私透明度、迁移自由度和上手难度上的利弊。",
    h1: "机场自研客户端 vs 第三方开源客户端深度对比",
    lead: "自研客户端胜在登录即用、免去导入订阅步骤；第三方开源客户端代码可公开审计、支持同时挂多个机场且不怕被单一商家绑定。",
    keywords: "机场自研客户端 开源客户端 安全性对比",
    toc: [
      { id: "pros", label: "一、自研一键客户端的便利与局限" },
      { id: "open", label: "二、开源通用客户端的核心优势" },
      { id: "rule", label: "三、实用折中建议" },
    ],
    related: [
      { label: "客户端使用教程中心", path: "guides/index.html" },
      { label: "订阅链接安全指南", path: "glossary/subscription-link/index.html" },
      { label: "新手入门机场推荐", path: "recommend/beginner/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="pros">一、自研一键客户端的便利与局限</h2>
<p>部分机场会打包定制客户端，用户下载安装、登录账号就能直接连接，几乎没有学习成本，还能自动内置动态防封域名更新。但它的问题在于代码通常闭源、只能连接该商家自己的节点，一旦商家维护停滞就得重新学习迁移。</p>
<h2 id="open">二、开源通用客户端的核心优势</h2>
<p>像 Clash Verge Rev、v2rayN、sing-box 与 FlClash 这类公开托管在 GitHub 的工具，允许安全研究者审查网络请求行为，同时你可以在一个软件里自由切换多家机场订阅作为备份。</p>
<h2 id="rule">三、实用折中建议</h2>
<p>即使前期借用了自研一键客户端，也建议花 5 分钟对照 <a href="${rel(fp, "guides/windows/index.html")}">Windows 教程</a> 或 <a href="${rel(fp, "guides/ios/index.html")}">iOS 小火箭教程</a> 掌握通用订阅导入方法，保留随时切换服务商的主动权。</p>`,
  },
  {
    section: "blog",
    slug: "fake-ip-vs-redir-host",
    category: "规则与分流",
    title: "Clash 分流中的 Fake-IP 与 Redir-Host 模式有什么区别？该用哪一个 - 机场维度",
    description: "用通俗语言解释 Clash/OpenClash 中 Fake-IP（198.18.0.0/16）与 Redir-Host 两种 DNS 映射模式的工作原理与适用场景。",
    h1: "Clash Fake-IP 与 Redir-Host 模式区别解析",
    lead: "Fake-IP 响应更快、不容易发生 DNS 泄漏且能减少无效请求耗时，是当下软路由与桌面端主流推荐；Redir-Host 仅在遇到特定局域网软件或兼容冲突时作为备选。",
    keywords: "Fake-IP Redir-Host 区别 Clash 模式选择",
    toc: [
      { id: "how", label: "一、两种模式是如何处理域名的" },
      { id: "diff", label: "二、速度、兼容性与排错差异" },
      { id: "which", label: "三、实际应该怎么选" },
    ],
    related: [
      { label: "OpenWrt OpenClash 教程", path: "guides/openwrt-openclash/index.html" },
      { label: "DNS 泄漏检测与修复", path: "guides/dns-leak-check/index.html" },
      { label: "Clash TUN 模式教程", path: "guides/clash-tun-mode/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="how">一、两种模式是如何处理域名的</h2>
<p>在 <strong>Redir-Host</strong> 模式下，客户端必须先向 DNS 服务器查询真实 IP 后再对比 GeoIP 规则决定走直连还是代理；而在 <strong>Fake-IP</strong> 模式下，客户端会立刻返回一个保留网段（如 <code>198.18.x.x</code>）的虚假 IP 给本地程序，再把原始域名直接送给远程节点去解析。</p>
<h2 id="diff">二、速度、兼容性与排错差异</h2>
<p>Fake-IP 省去了本地等待海外 DNS 解析的往返时间，并从根源避免了国内运营商 DNS 污染影响境外节点；不过极少数需要获取真实目标 IP 才能工作的 P2P 工具或游戏加速插件，有时在 Fake-IP 下会出现异常，可将其域名加入 <code>fake-ip-filter</code> 白名单。</p>
<h2 id="which">三、实际应该怎么选</h2>
<p>常规上网、看流媒体与用 AI 工具默认优先 <strong>Fake-IP</strong>；若在调试局域网服务或特殊软件遇到异常，可参考 <a href="${rel(fp, "guides/dns-leak-check/index.html")}">DNS 检测教程</a> 验证后再调整。</p>`,
  },
  {
    section: "blog",
    slug: "tun-mode-vs-system-proxy",
    category: "规则与分流",
    title: "系统代理与 TUN 虚拟网卡模式区别：为什么开了代理部分软件还是连不上 - 机场维度",
    description: "讲清 HTTP 系统代理与底层 TUN 虚拟网卡接管范围的本质区别，解决终端、桌面客户端和游戏不走代理的困惑。",
    h1: "系统代理与 TUN 虚拟网卡模式有什么区别",
    lead: "系统代理只是给浏览器等应用发出“建议走某端口”的通知，很多客户端与终端会直接忽略它；TUN 模式则在系统网络层创建虚拟网卡，强制接管全机所有 TCP/UDP 流量。",
    keywords: "系统代理 TUN模式 区别 为什么软件不走代理",
    toc: [
      { id: "sys", label: "一、系统代理的工作边界" },
      { id: "tun", label: "二、TUN 模式的接管原理" },
      { id: "when", label: "三、日常何时开系统代理、何时开 TUN" },
    ],
    related: [
      { label: "Clash TUN 模式开启教程", path: "guides/clash-tun-mode/index.html" },
      { label: "终端 Git/NPM 代理配置", path: "guides/terminal-git-proxy/index.html" },
      { label: "Windows UWP 应用代理问题", path: "blog/windows-uwp-loopback/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="sys">一、系统代理的工作边界</h2>
<p>开启系统代理本质上是修改 Windows Internet 选项或 macOS 网络设置的代理地址（如 <code>127.0.0.1:7897</code>）。Chrome、Edge、Safari 等主流浏览器会遵循它，但大量 CLI 工具（git/curl）、Electron 独立应用、UWP 商店软件与网络游戏会绕过系统代理直接发起连接。</p>
<h2 id="tun">二、TUN 模式的接管原理</h2>
<p>TUN 模式在操作系统内核态挂载虚拟网络接口并接管默认路由表，能够捕获几乎所有出站 IP 数据包（包含 UDP 流量），再交由客户端内部的 Rule 规则决定直连或代理。</p>
<h2 id="when">三、日常何时开系统代理、何时开 TUN</h2>
<p>仅浏览网页时用系统代理更轻量省资源；需要用 Cursor、Git、Docker、Discord 语音或 Steam 商店时建议开启 <a href="${rel(fp, "guides/clash-tun-mode/index.html")}">TUN 模式</a>。</p>`,
  },
  {
    section: "blog",
    slug: "geosite-vs-geoip-rules",
    category: "规则与分流",
    title: "一文读懂客户端分流规则：GeoSite 域名分流与 GeoIP 归属分流如何配合 - 机场维度",
    description: "解释现代代理客户端中 GeoSite 与 GeoIP 数据库的分工与匹配顺序，帮你写出更少误判的日常分流规则。",
    h1: "客户端分流规则科普：GeoSite 与 GeoIP 如何配合",
    lead: "先用 GeoSite 按域名快速分流（命中率高、不用等待 DNS 解析），再用 GeoIP 根据最终解析 IP 国家归属兜底，是目前最高效的分流组合。",
    keywords: "GeoSite GeoIP 分流规则 Clash 规则顺序",
    toc: [
      { id: "site", label: "一、GeoSite（域名数据库）的作用" },
      { id: "ip", label: "二、GeoIP（IP 国家库）的作用" },
      { id: "order", label: "三、规则从上到下匹配的避坑点" },
    ],
    related: [
      { label: "Clash 自定义 AI 分流规则", path: "guides/clash-custom-rules/index.html" },
      { label: "Fake-IP 与 Redir-Host 区别", path: "blog/fake-ip-vs-redir-host/index.html" },
      { label: "订阅导入与分流故障排查", path: "guides/subscription-setup/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="site">一、GeoSite（域名数据库）的作用</h2>
<p>GeoSite 收录了分类好的海量域名集合，例如 <code>geosite:cn</code>（国内常见网站）、<code>geosite:openai</code>、<code>geosite:netflix</code>。客户端在收到请求域名的一瞬间就能匹配命中，响应极快。</p>
<h2 id="ip">二、GeoIP（IP 国家库）的作用</h2>
<p>对于未收录在 GeoSite 中的冷门站点或纯 IP 直连请求，客户端再依据 <code>GEOIP,CN,DIRECT</code> 判断目标 IP 是否位于中国大陆，若属于国内 IP 则直连，否则进入兜底规则（MATCH）。</p>
<h2 id="order">三、规则从上到下匹配的避坑点</h2>
<p>规则按从上到下优先命中原则执行：你自定义的特殊域名规则（如锁定 AI 国家）必须放在通用 <code>GEOIP,CN</code> 和 <code>MATCH</code> 之前。操作细节参考 <a href="${rel(fp, "guides/clash-custom-rules/index.html")}">自定义分流规则教程</a>。</p>`,
  },
  {
    section: "blog",
    slug: "url-test-vs-fallback-vs-load-balance",
    category: "规则与分流",
    title: "策略组选自动测速（url-test）、故障转移（fallback）还是负载均衡？ - 机场维度",
    description: "解释 Clash 策略组常见三种自动模式的技术机制，为什么用 AI 与金融服务时千万不能开负载均衡。",
    h1: "代理策略组对比：url-test、fallback 与 load-balance",
    lead: "日常刷视频可选 url-test 或 fallback；操作 ChatGPT、Claude、PayPal 等对 IP 一致性敏感的账号务必手动锁定单节点（select），绝不能开负载均衡。",
    keywords: "url-test fallback load-balance Clash策略组",
    toc: [
      { id: "modes", label: "一、三种自动策略机制说明" },
      { id: "risk", label: "二、为什么 load-balance 容易触发风控" },
      { id: "best", label: "三、不同场景最佳策略配置" },
    ],
    related: [
      { label: "AI 节点选择指南", path: "blog/ai-node-selection-guide/index.html" },
      { label: "Claude 账号安全与固定 IP", path: "blog/claude-account-safety-nodes/index.html" },
      { label: "Clash 自定义分流教程", path: "guides/clash-custom-rules/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="modes">一、三种自动策略机制说明</h2>
<ul>
  <li><strong>url-test（自动测速）：</strong>定时向分组内所有节点发送轻量 HTTP 探测，自动选中延迟最低的节点。</li>
  <li><strong>fallback（故障转移）：</strong>按列表顺序优先使用第一个可用节点，只有当它探测超时时才顺延切换到下一个。</li>
  <li><strong>load-balance（负载均衡）：</strong>把并发请求轮询或按哈希分散到多个不同节点同时发送。</li>
</ul>
<h2 id="risk">二、为什么 load-balance 容易触发风控</h2>
<p>开启负载均衡或过于频繁的 url-test 后，你在同一个网页会话中可能上一秒从香港出口发包、下一秒变成新加坡或美国出口，几乎必触发 Cloudflare 拦截或 AI 账号风控封禁。</p>
<h2 id="best">三、不同场景最佳策略配置</h2>
<p>下载或看普通视频可用 fallback 保持稳态；使用 AI 和跨境账号请用手动 <code>select</code> 组固定单一可用节点。相关经验见 <a href="${rel(fp, "blog/claude-account-safety-nodes/index.html")}">Claude 账号防风控指南</a>。</p>`,
  },
  {
    section: "blog",
    slug: "clash-override-script-guide",
    category: "规则与分流",
    title: "为什么每次更新订阅规则就被覆盖？善用 Clash Verge Rev 全局扩展脚本 - 机场维度",
    description: "解决机场更新订阅后个人分流规则和自定义 DNS 被清空的痛点，讲解 Clash Verge Rev 扩展覆写机制。",
    h1: "如何避免更新机场订阅后个人规则被清空",
    lead: "直接手动编辑本地订阅文件会在下次更新订阅时被完全覆盖；正确做法是使用 Clash Verge Rev 的“全局扩展配置 / 扩展脚本”进行非破坏性注入。",
    keywords: "Clash 更新订阅被覆盖 全局扩展脚本 Override",
    toc: [
      { id: "reason", label: "一、为什么手改配置文件会失效" },
      { id: "script", label: "二、通过扩展脚本注入前置规则" },
      { id: "test", label: "三、验证脚本语法与日志" },
    ],
    related: [
      { label: "Clash 自定义分流教程", path: "guides/clash-custom-rules/index.html" },
      { label: "iOS Stash 覆写教程", path: "guides/ios-stash/index.html" },
      { label: "Windows 客户端教程", path: "guides/windows/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="reason">一、为什么手改配置文件会失效</h2>
<p>机场订阅每次更新都会从服务端重新拉取一份完整的 YAML 文件替换本地副本，任何直接写在该副本里的 <code>rules:</code> 修改都会被抹除。</p>
<h2 id="script">二、通过扩展脚本注入前置规则</h2>
<p>在 Clash Verge Rev 的订阅卡片右键选择 <strong>扩展脚本（Script）</strong> 或在侧栏设置全局脚本，利用 JavaScript 函数对 <code>config.rules</code> 执行 <code>unshift(...)</code>，就能在每次机场拉取新节点后自动把你的直连白名单或 AI 规则插到最前面。</p>
<h2 id="test">三、验证脚本语法与日志</h2>
<p>保存扩展脚本后点击“使配置生效”，如出现语法错误界面会高亮提示具体行号；iOS 端使用 Stash 的同学可对照 <a href="${rel(fp, "guides/ios-stash/index.html")}">Stash 覆写教程</a> 实现类似效果。</p>`,
  },
  {
    section: "blog",
    slug: "ipv6-leak-and-disable",
    category: "安全与排错",
    title: "使用机场节点时 IPv6 导致分流失效或暴露真实地址？原因与关闭建议 - 机场维度",
    description: "分析家庭宽带开启原生 IPv6 后，部分未适配 IPv6 的代理规则出现直连绕过或网站打不开的原因。",
    h1: "使用机场时 IPv6 导致分流异常的原因与处理",
    lead: "许多机场落地节点仅支持 IPv4 或部分客户端未接管 IPv6 路由；当本地宽带分配了 IPv6 地址且目标网站支持双栈时，流量可能直接绕过代理走本地 IPv6。",
    keywords: "IPv6 代理分流失效 IPv6泄漏 Clash ipv6关闭",
    toc: [
      { id: "symptom", label: "一、IPv6 引发的典型异常症状" },
      { id: "check", label: "二、如何检测是否存在 IPv6 绕过" },
      { id: "fix", label: "三、客户端与系统侧处理办法" },
    ],
    related: [
      { label: "DNS 泄漏检测修复教程", path: "guides/dns-leak-check/index.html" },
      { label: "WebRTC 泄漏防护", path: "blog/webrtc-ip-leak-prevention/index.html" },
      { label: "订阅导入故障排查", path: "guides/subscription-setup/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="symptom">一、IPv6 引发的典型异常症状</h2>
<p>典型表现为：打开海外双栈站点（如 YouTube、Google、Cloudflare 托管站点）突然打不开或一直转圈，或者查看 IP 检测站时 IPv4 显示海外节点、IPv6 却显示本地省份宽带。</p>
<h2 id="check">二、如何检测是否存在 IPv6 绕过</h2>
<p>开启代理后访问 <code>test-ipv6.com</code> 或 <code>ipleak.net</code>，确认页面返回的 IPv6 地址是否为你本地电信/联通/移动宽带真实地址。</p>
<h2 id="fix">三、客户端与系统侧处理办法</h2>
<p>除非你确认所用机场全节点原生支持双栈代理且客户端规则完整接管 IPv6，否则通常建议在 Clash/TUN 设置中保持 <code>ipv6: false</code>，以免直连泄漏或连接超时。同时配合 <a href="${rel(fp, "guides/dns-leak-check/index.html")}">DNS 泄漏检测</a> 复查一遍。</p>`,
  },
  {
    section: "blog",
    slug: "mobile-battery-drain-proxy",
    category: "移动端实战",
    title: "手机挂机场梯子耗电变快怎么办？协议选型与后台分流省电技巧 - 机场维度",
    description: "解析手机长期开启 VPN 代理导致耗电增加的技术原因，分享降低 CPU 唤醒与协议开销的实用技巧。",
    h1: "手机挂机场耗电变快的原因与省电优化技巧",
    lead: "手机挂代理耗电主要来自高频测速心跳、未正确分流导致国内 App 全走加密隧道，以及部分复杂加密或高频 UDP 协议的 CPU 唤醒。",
    keywords: "手机挂梯子耗电 代理省电 Shadowsocks 省电",
    toc: [
      { id: "cause", label: "一、耗电异常的三大元凶" },
      { id: "proto", label: "二、协议与分流上的省电优化" },
      { id: "app", label: "三、客户端保活与定时更新设置" },
    ],
    related: [
      { label: "Android 客户端使用教程", path: "guides/android/index.html" },
      { label: "iOS 小火箭教程", path: "guides/ios/index.html" },
      { label: "跨界 Shadowsocks 评测", path: "review/kuajiecloud/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="cause">一、耗电异常的三大元凶</h2>
<ul>
  <li>误选了全局（Global）模式，导致微信、抖音、百度等全部国内高频请求都经过本地 VPN 虚拟网卡加解密。</li>
  <li>策略组测速间隔设得过短（例如每 30 秒批量 ping 几十个节点），阻止手机进入深度休眠。</li>
  <li>某些弱网下不断重连的 UDP 会话或低效日志记录。</li>
</ul>
<h2 id="proto">二、协议与分流上的省电优化</h2>
<p>确保运行模式设为规则分流（Rule / Config）；在移动端如对续航敏感，可优先选用轻量成熟的 Shadowsocks 或 Trojan 节点（例如专注重负载轻功耗的 <a href="${rel(fp, "airport/kuajiecloud/index.html")}">跨界</a> 等支持 SS 协议的方案）。</p>
<h2 id="app">三、客户端保活与定时更新设置</h2>
<p>在客户端关闭过频的自动测速（仅保留打开时测速或手动测速），并关闭不必要的 Debug 级别抓包日志即可显著缓解发热与掉电。</p>`,
  },
  {
    section: "blog",
    slug: "router-proxy-vs-device-proxy",
    category: "架构选型",
    title: "买软路由实现“全家科学上网”还是各自装客户端？稳定性与维护成本对比 - 机场维度",
    description: "对比旁路由/主路由全屋代理方案与电脑手机独立安装客户端方案在网络排错、家庭成员体验与成本上的差异。",
    h1: "软路由全屋代理 vs 终端独立安装客户端怎么选",
    lead: "如果你家中只有电脑和手机，各自装开源客户端最稳定、故障互不波及；只有需要给电视盒子、游戏机等无法装软件的设备提供网络时，才建议增设旁路由。",
    keywords: "软路由 vs 客户端 全屋科学上网 旁路由利弊",
    toc: [
      { id: "home", label: "一、软路由方案的真实痛点" },
      { id: "device", label: "二、终端独立客户端的灵活性优势" },
      { id: "hybrid", label: "三、推荐的家庭混合方案" },
    ],
    related: [
      { label: "OpenWrt OpenClash 教程", path: "guides/openwrt-openclash/index.html" },
      { label: "Apple TV 代理配置教程", path: "guides/apple-tv-proxy/index.html" },
      { label: "PS5/Switch 主机加速方案", path: "blog/gaming-console-ps5-switch-proxy/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="home">一、软路由方案的真实痛点</h2>
<p>软路由一旦出现 DNS 解析异常、机场订阅到期或内核崩溃，会导致家里所有连 Wi-Fi 的手机和家人网购支付集体断网，排错时往往影响其他人正常生活。</p>
<h2 id="device">二、终端独立客户端的灵活性优势</h2>
<p>电脑与手机各自安装客户端后，每台设备可以按需开关、选不同国家节点（如电脑用日本写代码、手机用新加坡刷视频），遇到单个机场维护时一键切换备用即可。</p>
<h2 id="hybrid">三、推荐的家庭混合方案</h2>
<p>日常主路由保持纯正光猫拨号原生网络以保证 99.9% 的家庭基础网稳态；另置一台低功耗旁路由专门服务电视盒子或游戏主机（手动将主机网关指向旁路由），电脑手机依然使用各自客户端。详细配置见 <a href="${rel(fp, "guides/openwrt-passwall/index.html")}">PassWall 旁路由教程</a>。</p>`,
  },
  {
    section: "blog",
    slug: "multi-device-sync-profiles",
    category: "客户端实战",
    title: "手机、平板与多台电脑如何优雅管理同一套分流规则与自建配置 - 机场维度",
    description: "总结利用 iCloud、WebDAV 与远程覆写规则在多设备间保持机场订阅与分流策略一致的高效方法。",
    h1: "多台手机和电脑同步管理机场配置的方法",
    lead: "不要每换一台设备就重新手写一遍直连白名单，利用 WebDAV、iCloud Drive 或统一客户端（如 FlClash/Clash Verge/Surge）即可跨设备同步。",
    keywords: "多设备同步 机场配置同步 WebDAV Clash同步",
    toc: [
      { id: "client", label: "一、利用客户端原生同步功能" },
      { id: "override", label: "二、用独立规则集代替手改订阅" },
      { id: "limit", label: "三、同步时的设备并发数注意" },
    ],
    related: [
      { label: "FlClash WebDAV 同步教程", path: "guides/android-flclash/index.html" },
      { label: "设备并发数计算原理", path: "blog/device-limit-ip-counting/index.html" },
      { label: "支持 5-8 台设备机场对比", path: "blog/multi-device-8-connections-guide/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="client">一、利用客户端原生同步功能</h2>
<p>全苹果生态（Mac + iPhone + iPad + Apple TV）可用 Surge/Stash 的 iCloud 同步；跨 Windows、Android 与 macOS 的用户，可采用内置 WebDAV 备份功能的 <a href="${rel(fp, "guides/android-flclash/index.html")}">FlClash</a> 或 Clash Verge Rev 备份恢复。</p>
<h2 id="override">二、用独立规则集代替手改订阅</h2>
<p>将常用的公司内网域名、自定义 AI 分组规则存放在私有 GitHub 私有库或本地扩展模板中，新设备只需导入订阅后再套用一次扩展配置。</p>
<h2 id="limit">三、同步时的设备并发数注意</h2>
<p>多端同时登录同一份订阅时，请先确认该机场套餐的在线设备限制（多数入门档为 3–4 台，进阶档为 5–8 台）。可参阅 <a href="${rel(fp, "blog/multi-device-8-connections-guide/index.html")}">多设备并发机场对比</a>。</p>`,
  },
  {
    section: "blog",
    slug: "sub-converter-security-risks",
    category: "安全与排错",
    title: "第三方在线订阅转换安全吗？如何避免个人节点 Token 泄露 - 机场维度",
    description: "揭秘来路不明的在线订阅转换网站可能截留节点密码与 Token 的风险，给出更安全的替代方案。",
    h1: "第三方在线订阅转换的隐私风险与安全替代",
    lead: "把你的机场订阅链接粘贴到陌生公共“在线订阅转换”网站，等同于把你账号的节点明文和密码完整发送给未知第三方服务器。",
    keywords: "订阅转换 安全吗 Token泄露 机场防盗刷",
    toc: [
      { id: "why", label: "一、为什么在线转换存在泄密隐患" },
      { id: "safe", label: "二、更安全的四类替代方案" },
      { id: "leak", label: "三、怀疑泄露后的补救措施" },
    ],
    related: [
      { label: "什么是机场订阅链接", path: "glossary/subscription-link/index.html" },
      { label: "订阅流量异常排查", path: "blog/subscription-token-compromise/index.html" },
      { label: "Karing 客户端原生混用教程", path: "guides/windows-karing/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="why">一、为什么在线转换存在泄密隐患</h2>
<p>公共订阅转换后端必须先代替你的客户端请求机场服务器下载原始节点配置，再按模板重新打包返回。如果该转换网站后台开启了日志记录，运营者就能直接获取你的订阅链接或全部节点信息。</p>
<h2 id="safe">二、更安全的四类替代方案</h2>
<ul>
  <li>优先直接使用机场官方后台原生提供的对应客户端格式（如直接复制 Clash 或 Shadowrocket 链接）。</li>
  <li>使用支持多格式自动解析的本地客户端（如 Clash Verge Rev、Karing、Shadowrocket），无需外网中转。</li>
  <li>如确需深度转换，建议在个人电脑或本地 Docker 运行开源 <code>subconverter</code>。</li>
</ul>
<h2 id="leak">三、怀疑泄露后的补救措施</h2>
<p>一旦发现后台流量异常暴增，请立即在机场面板点击“重置订阅地址”。详见 <a href="${rel(fp, "blog/subscription-token-compromise/index.html")}">订阅流量盗刷排查指南</a>。</p>`,
  },
  {
    section: "blog",
    slug: "clash-verge-service-mode-fix",
    category: "安全与排错",
    title: "Clash Verge Rev 服务模式（Service Mode）安装失败或权限异常排查 - 机场维度",
    description: "解决 Clash Verge Rev 安装服务模式提示失败、杀毒软件拦截或 TUN 模式灰色无法打开的常见故障。",
    h1: "Clash Verge Rev 服务模式安装失败排查指南",
    lead: "服务模式安装失败绝大多数是因为安全软件拦截、安装包路径包含中文或旧版残留服务未卸载所致。",
    keywords: "Clash Verge Service Mode 失败 TUN打不开 排查",
    toc: [
      { id: "check", label: "一、常见失败提示与原因" },
      { id: "steps", label: "二、标准修复四步流程" },
      { id: "alt", label: "三、临时替代连接方式" },
    ],
    related: [
      { label: "Clash TUN 模式开启教程", path: "guides/clash-tun-mode/index.html" },
      { label: "Windows 客户端教程", path: "guides/windows/index.html" },
      { label: "代理端口冲突排查", path: "blog/proxy-port-conflict-fix/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="check">一、常见失败提示与原因</h2>
<p>Windows 用户开启 TUN 模式前需安装 <code>clash-verge-service</code>。若电脑曾安装过老版本 Clash for Windows 服务未清理、杀毒软件误报阻止注册系统服务，或当前账户不是管理员，都会导致安装报错。</p>
<h2 id="steps">二、标准修复四步流程</h2>
<ol>
  <li>完全退出 Clash Verge Rev，右键图标选择“以管理员身份运行”。</li>
  <li>在“设置 → 服务模式”中先尝试点击“卸载”，重启软件后再点击“安装”。</li>
  <li>检查 Windows Defender 或第三方安全软件拦截记录，将安装目录下的服务二进制加入信任区。</li>
  <li>若安装路径含中文字符，请卸载后重装至纯英文目录（如 <code>C:\\Program Files\\Clash Verge</code>）。</li>
</ol>
<h2 id="alt">三、临时替代连接方式</h2>
<p>排查期间，可以先使用“系统代理”模式配合浏览器扩展正常工作。更多教程见 <a href="${rel(fp, "guides/clash-tun-mode/index.html")}">TUN 模式开启教程</a>。</p>`,
  },
  {
    section: "blog",
    slug: "shadowrocket-connectivity-test",
    category: "移动端实战",
    title: "为什么 Shadowrocket 测速显示 200ms 但实际打不开网页？真假延迟科普 - 机场维度",
    description: "解释小火箭内置 TCP Ping、ICMP Ping 与真实 HTTPS 连通性测试之间的差别，教你判断节点到底通不通。",
    h1: "为什么小火箭测速有延迟数字却打不开网页？",
    lead: "传统的 TCP Ping 只测试到中转入口服务器的握手延迟；如果中转入口通畅但后端落地机房故障或被墙，就会出现“延迟很低但网页转圈”的现象。",
    keywords: "Shadowrocket 延迟 测速打不开网页 真假延迟",
    toc: [
      { id: "tcp", label: "一、入口延迟与真实出口连通的区别" },
      { id: "url", label: "二、如何在小火箭切换为 URL 连通性测试" },
      { id: "other", label: "三、其他可能导致假延迟的原因" },
    ],
    related: [
      { label: "iOS 小火箭使用教程", path: "guides/ios/index.html" },
      { label: "Ping 延迟与真实下载速度区别", path: "blog/ping-latency-vs-real-speed/index.html" },
      { label: "订阅导入故障排查", path: "guides/subscription-setup/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="tcp">一、入口延迟与真实出口连通的区别</h2>
<p>多数中转或专线机场的服务器地址填的是国内入口 IP。普通 TCP Ping 测试的仅仅是你手机到国内入口机房的耗时，并不代表流量成功穿越到了境外落地并顺利打开了目标网页。</p>
<h2 id="url">二、如何在小火箭切换为 URL 连通性测试</h2>
<p>打开 Shadowrocket 进入 <strong>设置 → 延迟测试方法</strong>，将默认的 <code>TCP</code> 改为 <code>CONNECT</code>（HTTPS URL 测试，如测试 <code>http://www.gstatic.com/generate_204</code>）。改动后再测速，能显示绿色数字的节点才是真正打得开海外网站的节点。</p>
<h2 id="other">三、其他可能导致假延迟的原因</h2>
<p>还需检查是否套餐流量已用尽、或系统时间严重偏差。相关基础网络概念可见 <a href="${rel(fp, "blog/ping-latency-vs-real-speed/index.html")}">延迟与实际网速解析</a>。</p>`,
  },
  {
    section: "blog",
    slug: "proxy-port-conflict-fix",
    category: "安全与排错",
    title: "电脑同时运行开发工具、加速器与代理客户端端口冲突排查指南 - 机场维度",
    description: "教你在 Windows 与 macOS 上快速定位占用 7890/7897/10808 端口的程序，解决客户端启动内核报错。",
    h1: "代理客户端本地端口冲突排查与解决方法",
    lead: "当两个代理客户端同时运行，或本地调试服务占用了默认混合端口（如 7897、7890、10808）时，内核会启动失败并报错 address already in use。",
    keywords: "代理端口冲突 7897 7890 address already in use",
    toc: [
      { id: "find", label: "一、一条命令找出占用端口的进程" },
      { id: "change", label: "二、在客户端内修改监听端口" },
      { id: "vpn", label: "三、避免与游戏加速器或公司 VPN 混开" },
    ],
    related: [
      { label: "终端 Git/NPM 代理教程", path: "guides/terminal-git-proxy/index.html" },
      { label: "Service Mode 异常排查", path: "blog/clash-verge-service-mode-fix/index.html" },
      { label: "Windows 客户端教程", path: "guides/windows/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="find">一、一条命令找出占用端口的进程</h2>
<pre># Windows PowerShell 查询 7897 端口占用
netstat -ano | findstr 7897

# macOS / Linux 查询
lsof -i :7897</pre>
<h2 id="change">二、在客户端内修改监听端口</h2>
<p>最简单的解法是打开 Clash Verge Rev“设置 → 混合端口”，将端口改为一个未被占用的高位端口（例如 <code>17897</code>）并保存。记得同步修改终端或 SwitchyOmega 中的对应端口号。</p>
<h2 id="vpn">三、避免与游戏加速器或公司 VPN 混开</h2>
<p>不要同时打开网易 UU 等游戏加速器、公司内网 SSL VPN 以及机场 TUN 模式，多个虚拟网卡抢夺默认路由表会导致全面断网。参见 <a href="${rel(fp, "guides/terminal-git-proxy/index.html")}">终端代理端口教程</a>。</p>`,
  },
  {
    section: "blog",
    slug: "windows-uwp-loopback",
    category: "客户端实战",
    title: "Windows 微软商店应用（UWP）无法走代理？Loopback 回环限制解除方法 - 机场维度",
    description: "解释为什么 Microsoft Store、Xbox 应用与 OneNote UWP 版在开系统代理后仍然无法联网，以及如何一键解除回环隔离。",
    h1: "解决 Windows UWP 商店应用无法走本地代理的方法",
    lead: "Windows 出于沙盒安全策略默认禁止 UWP 应用访问本地 127.0.0.1 回环端口；只需通过 Clash 自带的 UWP 工具勾选豁免，或直接开启 TUN 模式即可解决。",
    keywords: "Windows UWP 代理 Microsoft Store 联网 Loopback",
    toc: [
      { id: "why", label: "一、什么是 UWP 回环网络限制" },
      { id: "tool", label: "二、使用客户端内置 UWP 工具解除限制" },
      { id: "tun", label: "三、更省心的 TUN 模式方案" },
    ],
    related: [
      { label: "Clash TUN 模式教程", path: "guides/clash-tun-mode/index.html" },
      { label: "系统代理与 TUN 模式区别", path: "blog/tun-mode-vs-system-proxy/index.html" },
      { label: "Windows 客户端教程", path: "guides/windows/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="why">一、什么是 UWP 回环网络限制</h2>
<p>Windows 10/11 上的 Microsoft Store、Xbox、微软邮件等 UWP 容器应用默认无法把流量发向 <code>127.0.0.1</code>（你的本地 Clash/v2rayN 代理端口），所以系统代理对它们无效。</p>
<h2 id="tool">二、使用客户端内置 UWP 工具解除限制</h2>
<p>在 Clash Verge Rev 的“设置 → UWP 应用”中打开解除工具，勾选需要代理的应用（如 Microsoft Store）并点击 Save Changes，或直接执行官方命令 <code>CheckNetIsolation</code> 添加豁免。</p>
<h2 id="tun">三、更省心的 TUN 模式方案</h2>
<p>开启 <a href="${rel(fp, "guides/clash-tun-mode/index.html")}">TUN 虚拟网卡模式</a> 后流量从底层网卡进入，完全不受应用回环隔离限制，不需要逐个勾选 UWP 应用。</p>`,
  },
  {
    section: "blog",
    slug: "android-work-profile-proxy",
    category: "移动端实战",
    title: "Android 开启工作资料/分身应用后无法继承 VPN 代理的解决办法 - 机场维度",
    description: "解析 Android 系统工作空间（Work Profile / 应用双开）网络命名空间隔离特性与可行代理设置。",
    h1: "安卓应用双开或工作资料不走 VPN 代理怎么办",
    lead: "Android 的“工作资料（Work Profile）”或手机内置“应用分身”在系统底层拥有独立的 VPN 通道；主空间开启的代理默认不会自动覆盖工作空间里的 App。",
    keywords: "Android 工作资料 VPN 应用双开不走代理",
    toc: [
      { id: "isolate", label: "一、为什么工作空间会隔离 VPN" },
      { id: "fix", label: "二、在工作空间内独立安装客户端或局域网共享" },
      { id: "note", label: "三、设备并发数与分流注意" },
    ],
    related: [
      { label: "Android 客户端综合教程", path: "guides/android/index.html" },
      { label: "Android v2rayNG 教程", path: "guides/android-v2rayng/index.html" },
      { label: "在线设备限制计算说明", path: "blog/device-limit-ip-counting/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="isolate">一、为什么工作空间会隔离 VPN</h2>
<p>从 Android 企业隔离设计来看，个人空间（Personal）与工作空间（Work）各自维护独立的 VPN 权限，以防数据交叉泄漏。这导致很多海外工作 App 装在双开空间里却无法联网。</p>
<h2 id="fix">二、在工作空间内独立安装客户端或局域网共享</h2>
<ul>
  <li>方法 A：在工作空间内也克隆安装一份 Clash Meta / v2rayNG 并导入订阅，或者在系统双开设置里仅把海外软件留在个人空间使用。</li>
  <li>方法 B：如果是在独立 Wi-Fi 环境下，开启主客户端“允许局域网连接”并在特定工具内配置 HTTP 代理指向 <code>127.0.0.1</code>（仅限同空间或特定支持协议的应用）。</li>
</ul>
<h2 id="note">三、设备并发数与分流注意</h2>
<p>若主空间与工作空间同时使用同一份机场订阅连接不同节点，部分机场会判定为两台在线设备。详见 <a href="${rel(fp, "guides/android/index.html")}">Android 客户端教程</a>。</p>`,
  },
  {
    section: "blog",
    slug: "macos-homebrew-git-slow",
    category: "客户端实战",
    title: "macOS 终端 brew install 或 git clone 极慢？系统代理不接管终端的常见误区 - 机场维度",
    description: "解决 Mac 开发者开了 Clash Verge 网页秒开、但终端运行 brew update / git clone 依然超时的配置误区。",
    h1: "Mac 终端 brew 与 git 下载慢的代理配置误区",
    lead: "macOS 系统设置里的“网页/安全网页代理”默认不会被 Terminal、iTerm2 中的 brew、git、curl 读取，必须开启 TUN 模式或导出终端代理变量。",
    keywords: "macOS brew 代理 git clone 慢 终端走代理",
    toc: [
      { id: "why", label: "一、为什么网页快但终端慢" },
      { id: "cmd", label: "二、快速为终端与 brew 开启代理" },
      { id: "tun", label: "三、一劳永逸的 TUN 增强模式" },
    ],
    related: [
      { label: "macOS 客户端配置教程", path: "guides/macos/index.html" },
      { label: "终端 Git/NPM 代理教程", path: "guides/terminal-git-proxy/index.html" },
      { label: "VS Code 与 Cursor 代理教程", path: "guides/vscode-cursor-proxy/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="why">一、为什么网页快但终端慢</h2>
<p>Safari 和 Chrome 会主动询问 macOS SystemConfiguration 代理状态，而命令行进程出于 POSIX 兼容只看环境变量 <code>ALL_PROXY</code> / <code>HTTPS_PROXY</code>，不会自动读取图形界面的系统代理开关。</p>
<h2 id="cmd">二、快速为终端与 brew 开启代理</h2>
<pre>export https_proxy=http://127.0.0.1:7897 http_proxy=http://127.0.0.1:7897 all_proxy=socks5://127.0.0.1:7897</pre>
<p>建议在 <code>~/.zshrc</code> 写两个快捷别名 <code>proxy_on</code> / <code>proxy_off</code>，需要拉代码或更新 brew 时敲一下即可。</p>
<h2 id="tun">三、一劳永逸的 TUN 增强模式</h2>
<p>也可以在 Clash Verge Rev 安装 Helper 并启用 <a href="${rel(fp, "guides/macos/index.html")}">macOS TUN 模式</a>，无需反复配置环境变量。</p>`,
  },
  {
    section: "blog",
    slug: "ios-background-vpn-disconnect",
    category: "移动端实战",
    title: "iOS 小火箭锁屏后频繁断连？按需连接（On Demand）设置说明 - 机场维度",
    description: "解释 iPhone 锁屏断网或从 Wi-Fi 切换至 5G 时代理断开的原因，指导如何启用按需连接自动重连。",
    h1: "iOS 小火箭锁屏或切换网络断连怎么设置",
    lead: "iPhone 在锁屏节能或 Wi-Fi 与蜂窝网络切换时系统会重置网络接口；在 Shadowrocket 中开启“按需连接（On Demand）”即可在亮屏或切网后毫秒级自动拉起。",
    keywords: "iOS 小火箭断连 按需连接 On Demand 锁屏断开",
    toc: [
      { id: "why", label: "一、iOS 切网断连的系统机制" },
      { id: "ondemand", label: "二、开启按需连接（On Demand）步骤" },
      { id: "rule", label: "三、配合机场稳定性建议" },
    ],
    related: [
      { label: "iOS 小火箭使用教程", path: "guides/ios/index.html" },
      { label: "iOS 代理软件对比", path: "blog/shadowrocket-vs-stash-vs-quantumultx/index.html" },
      { label: "稳定性优先机场专题", path: "recommend/stable/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="why">一、iOS 切网断连的系统机制</h2>
<p>为了保护电池续航，iOS 在锁屏进入深度休眠且无后台活跃任务时，会暂停部分网络扩展进程；或者在出门离开 Wi-Fi 切换到 5G 时短时中断旧连接。</p>
<h2 id="ondemand">二、开启按需连接（On Demand）步骤</h2>
<ol>
  <li>打开 Shadowrocket 底部 <strong>设置 → 按需连接</strong>。</li>
  <li>打开“按需连接”总开关，确保“在断开时连接”或蜂窝/Wi-Fi 触发规则处于启用状态。</li>
  <li>如某些公司内网 Wi-Fi 不希望走代理，可在“排除 SSID”里填上公司 Wi-Fi 名称。</li>
</ol>
<h2 id="rule">三、配合机场稳定性建议</h2>
<p>如果切换网络后依然长时间无法恢复，也可能是所选机场对移动端多 IP 频繁切换敏感，可结合 <a href="${rel(fp, "guides/ios/index.html")}">iOS 教程</a> 检查订阅是否支持快速重连。</p>`,
  },
  {
    section: "blog",
    slug: "linux-desktop-gnome-kde-proxy",
    category: "客户端实战",
    title: "Ubuntu/Debian 桌面端代理设置不生效？环境变量与 gsettings 检查要点 - 机场维度",
    description: "排查 Ubuntu GNOME 与 KDE 桌面环境下开启代理后部分应用仍走直连的系统设置与环境检查。",
    h1: "Ubuntu/Debian 桌面环境代理不生效排查要点",
    lead: "Linux 桌面下 Flatpak/Snap 沙盒应用、终端与原生浏览器读取的代理配置位置各不相同，需检查 GNOME gsettings、shell 变量或启用 TUN。",
    keywords: "Ubuntu 代理不生效 GNOME gsettings Linux Clash",
    toc: [
      { id: "check", label: "一、检查 GNOME 系统代理实际写入值" },
      { id: "snap", label: "二、Snap / Flatpak 与 Electron 应用问题" },
      { id: "tun", label: "三、推荐启用 TUN 虚拟网卡" },
    ],
    related: [
      { label: "Linux Clash Verge 教程", path: "guides/linux-clash-verge/index.html" },
      { label: "Linux sing-box 教程", path: "guides/linux-sing-box/index.html" },
      { label: "Docker 代理配置教程", path: "guides/docker-proxy/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="check">一、检查 GNOME 系统代理实际写入值</h2>
<pre>gsettings get org.gnome.system.proxy mode
gsettings get org.gnome.system.proxy.http host</pre>
<p>如果模式仍为 <code>'none'</code>，说明客户端未能成功写入桌面设置，可以手动在 GNOME 设置 → 网络 → 网络代理中填入 <code>127.0.0.1:7897</code>。</p>
<h2 id="snap">二、Snap / Flatpak 与 Electron 应用问题</h2>
<p>部分通过 Snap 沙盒安装的软件无法正确读取宿主桌面代理状态，或者需要单独在启动参数加上 <code>--proxy-server=http://127.0.0.1:7897</code>。</p>
<h2 id="tun">三、推荐启用 TUN 虚拟网卡</h2>
<p>在 Linux 桌面开启 <a href="${rel(fp, "guides/linux-clash-verge/index.html")}">Clash Verge Rev TUN 模式</a> 是最稳妥的全局分流方式，不再受桌面环境差异困扰。</p>`,
  },
  {
    section: "blog",
    slug: "client-auto-update-risk",
    category: "安全与排错",
    title: "代理客户端需要频繁追新吗？平衡新协议支持与软件稳定性 - 机场维度",
    description: "给普通用户的软件维护建议：不要盲目下载未知来源“魔改版”，也不要使用多年停止维护的老客户端。",
    h1: "代理客户端需要追新吗？安全与稳定平衡建议",
    lead: "客户端既不能用已经停更多年的旧内核（存在安全漏洞且不支持新协议），也没必要追逐每日测试版（Alpha/Nightly），坚持官方开源 Stable 稳定版最稳。",
    keywords: "Clash 客户端更新 开源安全 稳定版",
    toc: [
      { id: "old", label: "一、停更老客户端的隐患" },
      { id: "beta", label: "二、盲目追测试版的常见麻烦" },
      { id: "source", label: "三、验证下载源的黄金法则" },
    ],
    related: [
      { label: "自研 vs 开源客户端对比", path: "blog/custom-app-vs-open-source-client/index.html" },
      { label: "Windows 客户端教程", path: "guides/windows/index.html" },
      { label: "传输协议区别解析", path: "glossary/protocols-ss-trojan-vless/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="old">一、停更老客户端的隐患</h2>
<p>例如早已停止维护的早期原版 Clash for Windows 等旧分支，不仅缺少对 VLESS Reality、Hysteria 2 与 SS2022 的支持，还可能残留已披露的本地漏洞，建议及时迁移至活跃维护的 <a href="${rel(fp, "guides/windows/index.html")}">Clash Verge Rev</a>。</p>
<h2 id="beta">二、盲目追测试版的常见麻烦</h2>
<p>预发布版本（Pre-release）有时存在规则解析变动或 TUN 驱动回退 Bug。如果当前版本运行完全正常，每季度检查一次正式稳定版更新即可。</p>
<h2 id="source">三、验证下载源的黄金法则</h2>
<p>永远只从 GitHub 官方作者仓库 Releases 或正规海外 App Store 下载软件，拒绝搜索引擎广告置顶的来路不明镜像下载站。</p>`,
  },
];
