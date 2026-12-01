import { rel } from "../templates/layout.js";
import type { ArticleDefinition } from "./content-and-trust.js";

export const BLOG_BATCH_3: ArticleDefinition[] = [
  {
    section: "blog",
    slug: "hysteria2-udp-qos-explained",
    category: "协议与网络",
    title: "为什么 Hysteria 2 在某些宽带下晚上突然变慢？深入解析运营商 UDP QoS 限速 - 机场维度",
    description: "解释 Hysteria 2 基于 QUIC UDP 在弱网抢占优势背后的运营商 UDP QoS 限速机制及应对切换策略。",
    h1: "Hysteria 2 晚上变慢？解析运营商 UDP QoS 限速",
    lead: "Hysteria 2 通过 UDP + Brutal 拥塞控制在丢包环境下跑速极快，但部分省市宽带在晚高峰会对高并发 UDP 流量实施严格 QoS 限速甚至间歇丢弃，导致体验骤降。",
    keywords: "Hysteria 2 限速 UDP QoS 晚高峰变慢",
    toc: [
      { id: "how", label: "一、Hysteria 2 为什么白天很快" },
      { id: "qos", label: "二、什么是运营商 UDP QoS 限速" },
      { id: "switch", label: "三、遇到限速如何切换协议自救" },
    ],
    related: [
      { label: "主流机场传输协议解析", path: "glossary/protocols-ss-trojan-vless/index.html" },
      { label: "隐形人（三协议支持）评测", path: "review/yinxingren/index.html" },
      { label: "Android NekoBox 教程", path: "guides/android-nekobox/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="how">一、Hysteria 2 为什么白天很快</h2>
<p>不同于依赖 TCP 滑动窗口的传统协议，Hysteria 2 构建在 QUIC（UDP）之上并主动探测带宽上限，即使公网有少量丢包也能快速拉满下行速度，因此常出现在直连或混合优化机场中。</p>
<h2 id="qos">二、什么是运营商 UDP QoS 限速</h2>
<p>由于国内骨干网资源以 TCP 网页业务为主，部分省市移动或电信出口会在 20:00–23:00 主动压缩 UDP 流量权重，表现为“白天千兆拉满、晚上 Hysteria 2 突然断流或卡死”。</p>
<h2 id="switch">三、遇到限速如何切换协议自救</h2>
<p>选购时尽量挑同时提供 <strong>Trojan / Shadowsocks / VLESS TCP</strong> 与 Hysteria 2 的多协议机场（例如支持三协议的 <a href="${rel(fp, "airport/yinxingren/index.html")}">隐形人</a>），遇 UDP 限速时一键切到 Trojan TCP 节点即可恢复稳态。</p>`,
  },
  {
    section: "blog",
    slug: "vless-reality-vs-trojan",
    category: "协议与网络",
    title: "VLESS Reality 与 Trojan 协议安全性与抗干扰能力对比：普通用户如何看待 - 机场维度",
    description: "对比现代两大 TLS 伪装协议 VLESS+Reality 与 Trojan 的握手特征、伪装机制及专线与直连场景下的选择。",
    h1: "VLESS Reality 与 Trojan 协议深度对比",
    lead: "Trojan 通过完整真域名 TLS 证书伪装成标准 HTTPS 网站，生态兼容性最好；VLESS+Reality 无需自配域名即可借用高信誉目标指纹，在公网直连环境下抗探测能力突出。",
    keywords: "VLESS Reality Trojan 对比 协议安全性",
    toc: [
      { id: "trojan", label: "一、Trojan 的设计特点与生态" },
      { id: "reality", label: "二、VLESS Reality 解决了什么痛点" },
      { id: "pick", label: "三、机场普通用户需要纠结吗" },
    ],
    related: [
      { label: "主流机场协议知识百科", path: "glossary/protocols-ss-trojan-vless/index.html" },
      { label: "微风网络（支持 VLESS/Trojan/SS）", path: "review/breezenet/index.html" },
      { label: "全球云（VLESS/Trojan 双协议）", path: "review/quanqiuyun/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="trojan">一、Trojan 的设计特点与生态</h2>
<p>Trojan 把代理载荷包裹在标准 TLS 1.3 加密流中，几乎被 100% 的主流客户端（Clash Verge Rev、v2rayN、Shadowrocket、Karing、OpenClash）无缝支持，在中转与 IPLC/IEPL 专线机场中极常见。</p>
<h2 id="reality">二、VLESS Reality 解决了什么痛点</h2>
<p>Reality 技术允许服务端借用真实大厂网站（如微软、苹果等符合条件的目标）的 TLS 握手特征与指纹校验，省去配置域名与自签证书暴露特征的风险，在直连环境防主动探测表现优异。</p>
<h2 id="pick">三、机场普通用户需要纠结吗</h2>
<p>对使用中转或专线的机场用户而言，入口在国内机房，两者稳定性都很好。若希望同时体验两者并保证最高兼容性，可重点关注同时支持 VLESS 与 Trojan 的品牌（如 <a href="${rel(fp, "airport/breezenet/index.html")}">微风网络</a>、<a href="${rel(fp, "airport/quanqiuyun/index.html")}">全球云</a>）。</p>`,
  },
  {
    section: "blog",
    slug: "ss2022-vs-legacy-ss",
    category: "协议与网络",
    title: "Shadowsocks 2022 与传统 SS 协议有什么区别？为何老协议在公网直连更容易受阻 - 机场维度",
    description: "讲解 Shadowsocks-2022 新加密规范如何修复早期 AEAD 重放与握手特征缺陷，以及为什么客户端必须升级内核。",
    h1: "Shadowsocks 2022 与传统 SS 协议的区别",
    lead: "SS2022 改进了时间戳校验与 BLAKE3 密钥派生，彻底解决早期 Shadowsocks 的重放攻击与特征识别问题；注意旧版停更客户端无法解析 SS2022 节点。",
    keywords: "Shadowsocks 2022 SS2022 传统SS 区别",
    toc: [
      { id: "legacy", label: "一、早期 SS 协议在公网的局限" },
      { id: "new", label: "二、SS2022 协议的核心改进" },
      { id: "client", label: "三、支持 SS2022 的客户端要求" },
    ],
    related: [
      { label: "跨界（SS 全专线）资料", path: "airport/kuajiecloud/index.html" },
      { label: "系统时间同步与 TLS 报错", path: "blog/system-time-sync-tls-error/index.html" },
      { label: "客户端更新安全建议", path: "blog/client-auto-update-risk/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="legacy">一、早期 SS 协议在公网的局限</h2>
<p>早期的 <code>aes-256-gcm</code> 或更老的流加密 Shadowsocks 在公网直连环境下容易被特征识别或重放探测；因此在非专线环境下仅靠传统 SS 已较难稳定穿透。</p>
<h2 id="new">二、SS2022 协议的核心改进</h2>
<p>SS2022（如 <code>2022-blake3-aes-128-gcm</code>）引入了严谨的时间窗口头部验证与强抗重放设计，同时保留了 Shadowsocks 原生超低 CPU 开销和移动端省电的优势。</p>
<h2 id="client">三、支持 SS2022 的客户端要求</h2>
<p>老版停更客户端看不到或连不上 SS2022 节点，必须使用基于 Mihomo（Clash Verge Rev）、sing-box（NekoBox/Karing）或新版 Shadowrocket 的客户端，并确保电脑手机时间准确（详见 <a href="${rel(fp, "blog/system-time-sync-tls-error/index.html")}">系统时间校准文章</a>）。</p>`,
  },
  {
    section: "blog",
    slug: "tuic-v5-protocol-intro",
    category: "协议与网络",
    title: "新兴 QUIC 协议 TUIC v5 简介：与 Hysteria 2 的异同及客户端兼容现状 - 机场维度",
    description: "科普 TUIC v5 异步多路复用协议设计原理，对比它与 Hysteria 2 在移动端 0-RTT 重连体验上的特点。",
    h1: "新兴 QUIC 协议 TUIC v5 与 Hysteria 2 对比科普",
    lead: "TUIC v5 与 Hysteria 2 同样跑在 QUIC UDP 之上，优势在于移动网络 0-RTT 快速重连与低握手开销；缺点也同样受限于部分运营商晚高峰 UDP QoS。",
    keywords: "TUIC v5 Hysteria 2 QUIC 协议对比",
    toc: [
      { id: "feat", label: "一、TUIC v5 的设计理念" },
      { id: "diff", label: "二、TUIC v5 与 Hysteria 2 的侧重点差异" },
      { id: "use", label: "三、普通用户的实际使用策略" },
    ],
    related: [
      { label: "Hysteria 2 UDP QoS 解析", path: "blog/hysteria2-udp-qos-explained/index.html" },
      { label: "Mihomo 与 sing-box 对比", path: "blog/mihomo-vs-singbox-core/index.html" },
      { label: "主流协议知识百科", path: "glossary/protocols-ss-trojan-vless/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="feat">一、TUIC v5 的设计理念</h2>
<p>TUIC 致力于最大化利用 QUIC 原生的流多路复用与连接迁移特性（Connection Migration）：当你拿着手机从公司 Wi-Fi 走到电梯切到 5G 时，理论上能更快恢复连接而减少握手停顿。</p>
<h2 id="diff">二、TUIC v5 与 Hysteria 2 的侧重点差异</h2>
<p>Hysteria 2 更强调激进的 Brutal 拥塞发包控制来对抗高丢包线路；TUIC v5 则更偏向遵循标准的拥塞算法（如 BBR）与干净的流复用。</p>
<h2 id="use">三、普通用户的实际使用策略</h2>
<p>两者在当前 Mihomo、sing-box 与 Shadowrocket 中均已获得良好支持；建议作为弱网提速或移动端切换备选，与 <a href="${rel(fp, "glossary/protocols-ss-trojan-vless/index.html")}">Trojan / VLESS TCP</a> 配合使用最稳妥。</p>`,
  },
  {
    section: "blog",
    slug: "anytls-and-future-protocols",
    category: "协议与网络",
    title: "2026 代理传输协议演进趋势：从简单加密走向全真 TLS 拟态与复用 - 机场维度",
    description: "回顾代理协议从早期混淆到 VLESS Reality、AnyTLS 等现代化抗指纹协议的演进逻辑，帮助用户理解行业技术方向。",
    h1: "2026 代理传输协议演进趋势：TLS 拟态与抗指纹",
    lead: "行业技术正从“单纯把流量加密成乱码”全面转向“精确模拟真实浏览器 TLS 握手特征与嵌套复用”，同时专线过境（IPLC/IEPL）依然是物理层最稳定的底座。",
    keywords: "2026 代理协议趋势 TLS拟态 AnyTLS Reality",
    toc: [
      { id: "shift", label: "一、为什么单纯加密不再足够" },
      { id: "tls", label: "二、现代协议拟态与 TLS 指纹对齐" },
      { id: "buy", label: "三、技术演进对用户选机场的启示" },
    ],
    related: [
      { label: "VLESS Reality 与 Trojan 对比", path: "blog/vless-reality-vs-trojan/index.html" },
      { label: "IPLC 与 IEPL 专线解析", path: "glossary/iplc-iepl/index.html" },
      { label: "如何挑选靠谱机场", path: "blog/how-to-choose-airport/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="shift">一、为什么单纯加密不再足够</h2>
<p>早期流量识别通过特征熵值即可把不明高熵 TCP 数据流标记为异常，因此简单无伪装协议在公网直连环境下存活周期越来越短。</p>
<h2 id="tls">二、现代协议拟态与 TLS 指纹对齐</h2>
<p>如今主流客户端均已整合 uTLS 指纹模拟，配合 VLESS Reality、Trojan 等使外层流量在握手包大小、JA3/JA4 指纹与证书链上与正常浏览器访问无异。</p>
<h2 id="buy">三、技术演进对用户选机场的启示</h2>
<p>选购时尽量选择拥抱活跃开源协议栈（Trojan / VLESS / SS2022 / Hysteria 2）或内网专线架构的品牌，避免使用已经过时且无法随开源客户端迭代的私有黑盒软件。选型参考 <a href="${rel(fp, "blog/how-to-choose-airport/index.html")}">选购 6 个核心维度</a>。</p>`,
  },
  {
    section: "blog",
    slug: "direct-vs-relay-vs-iplc",
    category: "协议与网络",
    title: "公网直连、国内 BGP 中转与 IPLC/IEPL 专线成本差异拆解：一分钱一分货的边界 - 机场维度",
    description: "从上游带宽采购单价角度拆解为什么直连机场可以卖很便宜而真正纯 IPLC/IEPL 专线存在价格底线。",
    h1: "直连、BGP 中转与 IPLC/IEPL 专线成本差异拆解",
    lead: "普通海外 VPS 带宽廉价，所以直连机场能低至几元；国内 BGP 入口机房和合规跨境 IPLC/IEPL 专线每 Mbps 成本成倍上升，这决定了正规专线很难做到“几块钱无限流量”。",
    keywords: "公网直连 BGP中转 IPLC成本 为什么专线贵",
    toc: [
      { id: "direct", label: "一、公网直连：极低成本但看运营商脸色" },
      { id: "bgp", label: "二、国内 BGP 中转：性价比主力区间" },
      { id: "iplc", label: "三、IPLC/IEPL 专线：物理隔离高成本区间" },
    ],
    related: [
      { label: "IPLC 与 IEPL 知识百科", path: "glossary/iplc-iepl/index.html" },
      { label: "如何判断套餐是否划算", path: "blog/how-to-calculate-value/index.html" },
      { label: "高端专线机场专题", path: "recommend/premium/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="direct">一、公网直连：极低成本但看运营商脸色</h2>
<p>直接租用境外数据中心 VPS 部署节点成本最低，但一旦遇到国际出口拥堵或 IP 被封，用户需要频繁换节点，适合低预算或配合 Reality/Hy2 做备用。</p>
<h2 id="bgp">二、国内 BGP 中转：性价比主力区间</h2>
<p>服务商租用国内多线机房作为跳板转发至海外，既能显著改善三网路由，成本又比纯企业物理专线亲民得多，撑起了市面上 ¥10–¥20 主力性价比市场。</p>
<h2 id="iplc">三、IPLC/IEPL 专线：物理隔离高成本区间</h2>
<p>过境通道不走公网，丢包率与抖动可控，但按兆计费极昂贵，因此正经 IPLC 机场通常设定在 ¥19–¥30+ 起步并严格控制并发与流量配额。参见 <a href="${rel(fp, "glossary/iplc-iepl/index.html")}">IPLC/IEPL 专线百科</a>。</p>`,
  },
  {
    section: "blog",
    slug: "anycast-vs-bgp-entry",
    category: "协议与网络",
    title: "机场常说的“多线 BGP 入口”和“Anycast 任播”是什么意思？对稳定性有何影响 - 机场维度",
    description: "拆解机场宣传中常见的 BGP 入口和 Anycast 任播技术名词，说明它们对电信联通移动就近接入与抗单点故障的作用。",
    h1: "机场宣传的多线 BGP 入口与 Anycast 是什么意思",
    lead: "多线 BGP 入口让电信、联通、移动用户走各自最顺畅的国内骨干线进入同一台入口服务器；Anycast 则让多个入口共享同一 IP 实现就近路由与故障自动切换。",
    keywords: "多线BGP入口 Anycast任播 机场架构名词",
    toc: [
      { id: "bgp", label: "一、为什么单线入口容易跨网卡顿" },
      { id: "anycast", label: "二、Anycast 任播路由如何工作" },
      { id: "verify", label: "三、如何辨别是否真多线优化" },
    ],
    related: [
      { label: "电信联通移动选机场差异", path: "blog/telecom-unicom-mobile-isp-guide/index.html" },
      { label: "稳定性架构参考榜", path: "ranking/stable/index.html" },
      { label: "IPLC 与 IEPL 专线解析", path: "glossary/iplc-iepl/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="bgp">一、为什么单线入口容易跨网卡顿</h2>
<p>如果机场的国内中转机房只有单线电信 IP，联通和移动用户连过去就需要跨运营商互联，在高峰期极易丢包；多线 BGP 机房同时接入三大运营商，各自走本网直达入口，跨网损耗大幅降低。</p>
<h2 id="anycast">二、Anycast 任播路由如何工作</h2>
<p>少数高端网络服务会把同一个接入 IP 广播在华北、华东、华南多个节点，BGP 协议自动把用户导流到物理距离最近的可用入口，单一入口维护时自动无缝切换。</p>
<h2 id="verify">三、如何辨别是否真多线优化</h2>
<p>宣传词人人都可以写，最终依然要看不同宽带晚高峰实测表现。详见 <a href="${rel(fp, "blog/telecom-unicom-mobile-isp-guide/index.html")}">三网宽带差异分析</a>。</p>`,
  },
  {
    section: "blog",
    slug: "double-isp-residential-ip",
    category: "协议与网络",
    title: "什么是双 ISP 原生住宅 IP？为什么比普通机房 IP 更难被 AI 与流媒体封禁 - 机场维度",
    description: "科普“双 ISP（Dual-ISP）”与“住宅 IP”在目标平台风控数据库中的权重优势，以及如何理性看待机场的原生落地说明。",
    h1: "什么是双 ISP 原生住宅 IP？对 AI 与流媒体有何意义",
    lead: "双 ISP / 住宅类型 IP 在 MaxMind、IPinfo 等风控数据库中被识别为当地家庭宽带或商业宽带用户，而非公共机房主机（Hosting），因此触发人机验证与封锁的概率明显更低。",
    keywords: "双ISP 住宅IP 原生IP AI解锁 流媒体解锁",
    toc: [
      { id: "isp", label: "一、数据中心 IP 与双 ISP 住宅 IP 区别" },
      { id: "use", label: "二、哪些服务最在意 IP 属性" },
      { id: "limit", label: "三、理性认知：共享出口依然有上限" },
    ],
    related: [
      { label: "什么是原生 IP 与 DNS 解锁", path: "glossary/native-ip-streaming/index.html" },
      { label: "隐形人（双 ISP 落地）评测", path: "review/yinxingren/index.html" },
      { label: "AI 服务专用机场专题", path: "recommend/ai/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="isp">一、数据中心 IP 与双 ISP 住宅 IP 区别</h2>
<p>普通机房 IP 的 ASN 类型常被标记为 <code>hosting / datacenter</code>，目标网站一看就知道是云服务器；而双 ISP 原生落地 IP 的广播路由与注册信息显示为当地电信运营商宽带（<code>isp</code>），在风控模型中接近真实本地居民。</p>
<h2 id="use">二、哪些服务最在意 IP 属性</h2>
<p>ChatGPT/Claude 高频使用、Netflix 非自制剧、Disney+、TikTok 以及海外电商后台，对机房 IP 过滤非常严，切换为双 ISP 落地节点后往往能明显减少频繁弹验证码的情况。</p>
<h2 id="limit">三、理性认知：共享出口依然有上限</h2>
<p>即便落地是双 ISP 属性，如果同时在上面跑脚本的人过多，同样会降低信誉度。因此高要求场景依然要搭配手动锁定单节点习惯。参见 <a href="${rel(fp, "glossary/native-ip-streaming/index.html")}">原生 IP 知识百科</a>。</p>`,
  },
  {
    section: "blog",
    slug: "dns-pollution-hijack-guide",
    category: "协议与网络",
    title: "什么是 DNS 污染与劫持？为什么换了优质节点有时依然解析出错误 IP - 机场维度",
    description: "解释本地 DNS 污染如何影响代理连线，以及为什么在客户端启用远端 DNS 解析或 Fake-IP 能彻底绕过污染。",
    h1: "DNS 污染与劫持解析：为什么换了好节点还是打不开",
    lead: "如果在发起代理前域名已经被本地未加密 UDP 53 端口解析成了错误或无效 IP，再强的机场节点也会连错目标；必须让境外域名交由远端代理节点或加密 DNS 解析。",
    keywords: "DNS污染 DNS劫持 代理打不开网页 Fake-IP",
    toc: [
      { id: "what", label: "一、DNS 污染是怎么发生的" },
      { id: "why", label: "二、为什么浏览器自带 DNS 有时会帮倒忙" },
      { id: "fix", label: "三、客户端正确防止 DNS 污染的配置" },
    ],
    related: [
      { label: "DNS 泄漏检测与修复教程", path: "guides/dns-leak-check/index.html" },
      { label: "DoH/DoT/DoQ 在 Clash 中的配置", path: "blog/doh-dot-doq-in-clash/index.html" },
      { label: "Fake-IP 与 Redir-Host 区别", path: "blog/fake-ip-vs-redir-host/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="what">一、DNS 污染是怎么发生的</h2>
<p>传统 DNS 查询使用明文 UDP 53 端口发送。当你在本地查询被干扰的境外域名时，在真正到达远程权威 DNS 之前，中途网络设备就会抢先伪造并返回一个错误的 IP 地址。</p>
<h2 id="why">二、为什么浏览器自带 DNS 有时会帮倒忙</h2>
<p>部分用户会在 Chrome 里手动打开“使用安全 DNS”并指向海外 DoH 地址，但在 Clash 开启 TUN 或分流时，浏览器独立发出的加密 DNS 反而可能导致 Clash 看不到原始域名，只能按 IP 兜底匹配从而错失分流规则。</p>
<h2 id="fix">三、客户端正确防止 DNS 污染的配置</h2>
<p>建议关闭浏览器内部独立 DoH，把 DNS 解析权统一交给 Clash Verge Rev（Fake-IP 模式）或 Shadowrocket，并按 <a href="${rel(fp, "guides/dns-leak-check/index.html")}">DNS 泄漏检查教程</a> 验证结果。</p>`,
  },
  {
    section: "blog",
    slug: "doh-dot-doq-in-clash",
    category: "协议与网络",
    title: "Clash 配置中的 DoH、DoT 与 DoQ 加密 DNS 有必要折腾吗？合理配置建议 - 机场维度",
    description: "讲清 Clash DNS 模块中 nameserver、fallback 与 DoH/DoT/DoQ 的分工，避免乱抄超长 DNS 列表反而拖慢国内网站打开速度。",
    h1: "Clash 里的 DoH / DoT / DoQ 加密 DNS 有必要折腾吗",
    lead: "普通用户直接沿用机场和主流规则集自带的国内直连 DNS（如阿里/腾讯 DoH）+ 远端 Fake-IP 解析即可，盲目堆砌十几个海外 DNS 反而会让国内淘宝、微信变慢。",
    keywords: "Clash DNS DoH DoT DoQ nameserver fallback",
    toc: [
      { id: "mean", label: "一、DoH、DoT 与 DoQ 分别指什么" },
      { id: "pitfall", label: "二、盲目抄网上的复杂 DNS 配置为什么变慢" },
      { id: "keep", label: "三、稳妥的最小化加密 DNS 原则" },
    ],
    related: [
      { label: "DNS 污染与劫持科普", path: "blog/dns-pollution-hijack-guide/index.html" },
      { label: "Fake-IP 与 Redir-Host 区别", path: "blog/fake-ip-vs-redir-host/index.html" },
      { label: "DNS 泄漏检测修复", path: "guides/dns-leak-check/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="mean">一、DoH、DoT 与 DoQ 分别指什么</h2>
<p>它们分别是基于 HTTPS（443）、TLS（853）与 QUIC 的加密 DNS 协议，共同目的都是防止本地网络窥探或篡改你的域名查询内容。</p>
<h2 id="pitfall">二、盲目抄网上的复杂 DNS 配置为什么变慢</h2>
<p>网上很多极客配置把国内外所有域名一律丢给海外 Cloudflare/Google DoH 并发竞速，结果国内视频与 CDN 被分配到了海外边缘节点，打开国内 App 反而卡顿。同时某些省市会干扰 853 端口的 DoT 与 QUIC。</p>
<h2 id="keep">三、稳妥的最小化加密 DNS 原则</h2>
<p><code>default-nameserver</code> 保留少量纯 IP 国内 DNS 用于引导解析，<code>nameserver</code> 使用国内主流 DoH（阿里/腾讯）保障国内 CDN 就近解析，海外域名交给 Fake-IP 远端解析即可。排查详见 <a href="${rel(fp, "guides/dns-leak-check/index.html")}">DNS 泄漏教程</a>。</p>`,
  },
  {
    section: "blog",
    slug: "webrtc-ip-leak-prevention",
    category: "安全与排错",
    title: "浏览器 WebRTC 泄漏真实公网 IP 的原理及 Chrome/Edge 防护扩展说明 - 机场维度",
    description: "说明为什么浏览器音视频通信接口 WebRTC 能在已挂代理时探测到真实本地 IP，以及如何在主流浏览器关闭或限制。",
    h1: "如何防止浏览器 WebRTC 泄漏真实公网 IP",
    lead: "WebRTC 为了实现网页端音视频点对点低延迟连接，默认会向 STUN 服务器探测本机真实内网及外网 IP；开启仅代理模式或使用专门拦截扩展可彻底封堵。",
    keywords: "WebRTC 泄漏 真实IP Chrome 防护扩展",
    toc: [
      { id: "what", label: "一、WebRTC 为什么能穿透普通代理" },
      { id: "check", label: "二、检测是否存在 WebRTC 泄漏" },
      { id: "fix", label: "三、Firefox / Chrome / Edge 防护方法" },
    ],
    related: [
      { label: "DNS 与 WebRTC 泄漏教程", path: "guides/dns-leak-check/index.html" },
      { label: "IPv6 导致分流失效", path: "blog/ipv6-leak-and-disable/index.html" },
      { label: "ZeroOmega 浏览器分流教程", path: "guides/browser-switchyomega/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="what">一、WebRTC 为什么能穿透普通代理</h2>
<p>如果你仅开启浏览器的 HTTP 系统代理或 SwitchyOmega 插件，JavaScript 调用 WebRTC 的 ICE 候选收集时，仍可能通过 UDP 绕过 HTTP 代理直接与外部 STUN 服务器通信，暴露你本地宽带的真实出口地址。</p>
<h2 id="check">二、检测是否存在 WebRTC 泄漏</h2>
<p>访问 <code>browserleaks.com/webrtc</code>，查看页面是否列出了你本地的真实外网 IPv4/IPv6 或局域网内网地址。</p>
<h2 id="fix">三、Firefox / Chrome / Edge 防护方法</h2>
<ul>
  <li><strong>Firefox：</strong>地址栏输入 <code>about:config</code>，将 <code>media.peerconnection.enabled</code> 设为 <code>false</code>。</li>
  <li><strong>Chrome / Edge：</strong>安装开源的 WebRTC Network Limiter 扩展，将策略选为“仅使用代理通道或禁用非代理 UDP（Disable non-proxied UDP）”。也可结合 <a href="${rel(fp, "guides/dns-leak-check/index.html")}">全套泄漏检测流程</a> 复检。</li>
</ul>`,
  },
  {
    section: "blog",
    slug: "system-time-sync-tls-error",
    category: "安全与排错",
    title: "电脑时间慢了两分钟导致全节点无法连接？TLS 证书与协议时间戳校验科普 - 机场维度",
    description: "很多双系统用户或主板电池耗尽电脑遇到的玄学问题：所有机场节点全超时，其实只是系统时间偏差超过 90 秒。",
    h1: "系统时间不准导致全机场节点超时？原因与校准方法",
    lead: "VMess、VLESS、Trojan TLS 与 SS2022 均依赖严格的时间戳防重放和证书有效期检查；只要本机时间与标准 UTC 时间相差超过 90 秒，几乎所有节点都会立刻断连。",
    keywords: "系统时间不准 机场连不上 TLS时间戳校验",
    toc: [
      { id: "why", label: "一、为什么双系统或旧电脑极易中招" },
      { id: "proto", label: "二、哪些协议对时间最敏感" },
      { id: "fix", label: "三、Windows / macOS 一键校准步骤" },
    ],
    related: [
      { label: "订阅导入与常见故障排查", path: "guides/subscription-setup/index.html" },
      { label: "SS2022 与传统 SS 区别", path: "blog/ss2022-vs-legacy-ss/index.html" },
      { label: "Windows 客户端教程", path: "guides/windows/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="why">一、为什么双系统或旧电脑极易中招</h2>
<p>安装了 Windows + Linux 双系统的电脑经常因硬件时钟（RTC）对 UTC 与本地时区的理解不同而错位整整 8 小时；另外长期断电的台式机主板 CMOS 电池没电也会导致开机时间回到几年前。</p>
<h2 id="proto">二、哪些协议对时间最敏感</h2>
<p>传统 VMess 和现代 SS2022 的报文头都包含时间戳验证（容差通常仅 60–90 秒），而 Trojan/VLESS 的 TLS 证书校验如果遇到年份倒退也会直接握手失败。</p>
<h2 id="fix">三、Windows / macOS 一键校准步骤</h2>
<p>Windows 右键任务栏时钟 → 调整日期和时间 → 开启“自动设置时间”并点击“立即同步”；macOS 进入系统设置 → 通用 → 日期与时间 → 开启自动设定。其他报错详见 <a href="${rel(fp, "guides/subscription-setup/index.html")}">故障排查教程</a>。</p>`,
  },
  {
    section: "blog",
    slug: "airport-website-blocked-access",
    category: "安全与排错",
    title: "机场官网打不开了是不是跑路了？区分“域名被墙”与“真失联”的排查步骤 - 机场维度",
    description: "冷静判断老机场网页打不开的真正原因：是官网入口域名遭到本地 DNS 污染，还是订阅节点也已经全线停止响应。",
    h1: "机场官网打不开了怎么办？区分域名屏蔽与服务失联",
    lead: "机场官网面板域名经常被屏蔽，但这往往不影响已导入客户端的订阅节点继续工作；挂上可用节点打开备用发布页，或用手机 5G/另一家备用节点排查即可分清。",
    keywords: "机场官网打不开 域名被墙 机场跑路判断",
    toc: [
      { id: "diff", label: "一、先看客户端里的节点还能不能连" },
      { id: "find", label: "二、找回最新官网可用域名的正规渠道" },
      { id: "plan", label: "三、日常防失联的预防动作" },
    ],
    related: [
      { label: "月付 vs 年付防失联策略", path: "blog/monthly-vs-annual-plan/index.html" },
      { label: "1+1 双机场备用组合思路", path: "blog/two-airport-backup-matrix/index.html" },
      { label: "免责声明与风险提示", path: "disclaimer/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="diff">一、先看客户端里的节点还能不能连</h2>
<p>面板网页的域名与后端代理节点的接入域名通常是分开的。如果现有节点依然能正常打开海外网页，说明服务仍在运行，只是旧官网域名遭到阻断。</p>
<h2 id="find">二、找回最新官网可用域名的正规渠道</h2>
<p>连上现有节点（或另一家备用机场）后，查看此前保存的官方发布页、公告频道或注册邮箱收到的域名变更通知；切忌直接用搜索引擎胡乱搜索同名站点以免误入仿冒钓鱼页面。</p>
<h2 id="plan">三、日常防失联的预防动作</h2>
<p>购入机场后第一时间把官方发布页书签、工单邮箱和客服频道保存好，同时按 <a href="${rel(fp, "blog/two-airport-backup-matrix/index.html")}">1+1 双机场组合方案</a> 准备一个备用通道。</p>`,
  },
  {
    section: "blog",
    slug: "subscription-token-compromise",
    category: "安全与排错",
    title: "如何判断你的机场订阅流量被盗刷？异常流量排查与防泄密清单 - 机场维度",
    description: "指导用户在发现机场月流量异常快速消耗时，区分本地后台同步（如系统更新/BT）与订阅 Token 泄露被别人盗用。",
    h1: "机场流量突然见底？判断本地偷跑与订阅泄露的方法",
    lead: "发现流量莫名耗光时，先看客户端“连接（Connections）”实时日志排除了本地网盘/系统更新偷跑后，若后台在线设备数异常增多，应立即重置订阅链接。",
    keywords: "机场流量异常 订阅泄露 重置订阅 连接日志",
    toc: [
      { id: "local", label: "一、先排查本地软件大流量偷跑" },
      { id: "token", label: "二、排查是否为订阅链接泄露被盗刷" },
      { id: "reset", label: "三、重置订阅后的安全收尾步骤" },
    ],
    related: [
      { label: "什么是机场订阅链接", path: "glossary/subscription-link/index.html" },
      { label: "在线设备数计算原理", path: "blog/device-limit-ip-counting/index.html" },
      { label: "第三方订阅转换风险", path: "blog/sub-converter-security-risks/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="local">一、先排查本地软件大流量偷跑</h2>
<p>打开 Clash Verge Rev 的 <strong>连接（Connections）</strong> 面板按上传/下载总量排序，经常能抓出在后台偷偷下载 4K 自动播放预览、Docker 大镜像、Steam 更新或云盘同步的本地进程。</p>
<h2 id="token">二、排查是否为订阅链接泄露被盗刷</h2>
<p>如果你确认电脑手机均未跑大流量且关机期间流量依然暴跌，或者机场面板显示的活跃设备 IP 归属地与你所在地不符，很可能是此前截图求助或使用不可信在线转换时泄露了订阅 URL。</p>
<h2 id="reset">三、重置订阅后的安全收尾步骤</h2>
<p>立即登录官网后台修改登录密码并点击 <strong>重置订阅链接（Reset Subscription）</strong>，随后用新链接覆盖更新自己所有设备。参见 <a href="${rel(fp, "glossary/subscription-link/index.html")}">订阅安全百科</a>。</p>`,
  },
  {
    section: "blog",
    slug: "payment-privacy-alipay-usdt",
    category: "安全与排错",
    title: "购买机场用支付宝还是 USDT？各自便利性、可追溯性与消费维权现实分析 - 机场维度",
    description: "客观分析跨境代理服务支付方式选择中的便利性、实名关联风险与支付渠道稳定性问题。",
    h1: "购买机场支付方式分析：支付宝、微信与 USDT 对比",
    lead: "主流机场通常接入第三方聚合支付（支付宝/微信）和 USDT 加密货币：前者对新手最方便，后者不绑定个人真实银行卡信息；无论哪种方式，控制单次金额（月付）才是核心风控。",
    keywords: "机场支付方式 支付宝 USDT 购买注意",
    toc: [
      { id: "fiat", label: "一、支付宝 / 微信聚合支付特点" },
      { id: "crypto", label: "二、USDT 加密货币支付适用人群" },
      { id: "limit", label: "三、不论哪种支付都应遵守的金额红线" },
    ],
    related: [
      { label: "月付 vs 年付风险控制", path: "blog/monthly-vs-annual-plan/index.html" },
      { label: "2026 买前核查清单", path: "blog/2026-airport-checklist-summary/index.html" },
      { label: "免责声明", path: "disclaimer/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="fiat">一、支付宝 / 微信聚合支付特点</h2>
<p>大部分面向普通用户的机场提供跳转第三方发卡/聚合码台的支付宝或微信支付，操作门槛低；但这类支付通道在行业内时常会遇到临时风控掉单，付款后如未秒到账请保留订单号联系工单。</p>
<h2 id="crypto">二、USDT 加密货币支付适用人群</h2>
<p>对隐私隔离要求较高的进阶用户如果本身持有数字钱包，可使用 USDT（多见 TRC20/BEP20/Polygon 等低手续费链）付款，转账时务必核对网络类型与小数点尾数。</p>
<h2 id="limit">三、不论哪种支付都应遵守的金额红线</h2>
<p>由于行业特殊性，所有第三方聚合支付或链上转账在发生服务商变故时都极难完成传统电商维权退款，因此严格把单笔支出控制在可承受的月付金额以内才是最实际的自我保护。参考 <a href="${rel(fp, "blog/monthly-vs-annual-plan/index.html")}">月付策略文章</a>。</p>`,
  },
  {
    section: "blog",
    slug: "shared-account-risks",
    category: "安全与排错",
    title: "为什么不要和陌生人合租机场账号或购买拼车节点？并发封号与隐私风险 - 机场维度",
    description: "剖析闲鱼/社交群低价“机场合租拼车”背后的三大隐患：IP 并发超限封号、账号密码随时被改与订阅被转卖。",
    h1: "为什么不建议和陌生人合租机场或买拼车账号",
    lead: "如今最低月付机场仅 ¥4.9–¥8/月，完全没必要去买十几块的“高端拼车号”；合租不仅极易因他人多开设备触发并发封号，且你的流量配额与使用稳定度毫无保障。",
    keywords: "机场合租 拼车节点 风险 并发封号",
    toc: [
      { id: "ban", label: "一、并发 IP 超限导致全员断线或封号" },
      { id: "scam", label: "二、转卖、改密与随时重置订阅风险" },
      { id: "cheap", label: "三、完全可以自己独享平价月付" },
    ],
    related: [
      { label: "10 元以内低预算机场分析", path: "blog/under-10-yuan-airports-analysis/index.html" },
      { label: "低预算机场排行榜", path: "ranking/budget/index.html" },
      { label: "在线设备数限制说明", path: "blog/device-limit-ip-counting/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="ban">一、并发 IP 超限导致全员断线或封号</h2>
<p>大多数机场基础套餐限制同时在线 3–6 台设备或限定来源 IP 数。拼车群里只要有一个人在软路由或办公室挂机分享，整车人都会被后台风控规则临时断开或直接封禁。</p>
<h2 id="scam">二、转卖、改密与随时重置订阅风险</h2>
<p>车头完全掌控后台注册邮箱与订阅重置按钮，一旦发生纠纷或想一鱼多吃，只需点一下重置订阅，所有买拼车的用户就会瞬间失联且投诉无门。</p>
<h2 id="cheap">三、完全可以自己独享平价月付</h2>
<p>目前市场上正规独立订阅月付门槛已经低至 <a href="${rel(fp, "blog/under-10-yuan-airports-analysis/index.html")}">¥4.9–¥8/月</a>，自己注册独立账号安全又可控。</p>`,
  },
  {
    section: "blog",
    slug: "free-vpn-and-free-nodes-risk",
    category: "安全与排错",
    title: "网上免费的“公益机场”和“免费 VPN 节点”能用吗？流量嗅探与木马风险警示 - 机场维度",
    description: "客观分析网络上流传的免费公益机场、GitHub 免费节点订阅池及破解版 VPN App 背后的隐私安全与稳定性风险。",
    h1: "免费机场与免费 VPN 节点能用吗？安全隐患警示",
    lead: "除了应急查找正规工具的极短时场景外，长期使用来路不明的免费 VPN 或未知公益节点风险极高：可能遭遇流量日志嗅探、广告劫持、恶意 App 捆绑以及极高的账号风控率。",
    keywords: "免费VPN 公益机场 免费节点 安全风险",
    toc: [
      { id: "privacy", label: "一、免费节点的运营成本与商业动机疑问" },
      { id: "malware", label: "二、破解版免费 VPN 安装包的木马隐患" },
      { id: "ban", label: "三、极高滥用 IP 带来的连锁封号" },
    ],
    related: [
      { label: "10 元以内正经低价机场", path: "blog/under-10-yuan-airports-analysis/index.html" },
      { label: "不限时流量包低成本备用", path: "blog/one-time-data-pack-guide/index.html" },
      { label: "隐私政策与安全原则", path: "privacy-policy/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="privacy">一、免费节点的运营成本与商业动机疑问</h2>
<p>服务器带宽和流量均需要真金白银支出。无明确背景且长期免费提供大流量节点的公开池，运营者有极低概率纯靠爱发电，更多则是为了收集流量元数据进行广告注入或中间人嗅探。</p>
<h2 id="malware">二、破解版免费 VPN 安装包的木马隐患</h2>
<p>在中文搜索结果中流传的各类“免费破解版高速梯子安装包”，经常被篡改植入后门或成为他人代理网络中的住宅出口肉鸡，严重威胁网银、剪贴板与本地文件安全。</p>
<h2 id="ban">三、极高滥用 IP 带来的连锁封号</h2>
<p>免费节点被全网爬虫与黑灰产脚本反复扫描，几乎无法正常登录 Google、ChatGPT 或 GitHub 账号。花一杯奶茶钱选个 <a href="${rel(fp, "blog/under-10-yuan-airports-analysis/index.html")}">¥4.9–¥8 正规月付方案</a> 要安全得多。</p>`,
  },
  {
    section: "blog",
    slug: "speedtest-screenshot-traps",
    category: "选购避坑",
    title: "如何识破推广软文里的“千兆测速图”？单线程、多线程与本地宽带瓶颈解读 - 机场维度",
    description: "拆解各类测速图里的常见水分：凌晨闲时测速、机房服务器本地环回测速以及多线程叠加虚高，教你理性看待评测信息。",
    h1: "如何看懂测速图里的常见水分？单线程与晚高峰真相",
    lead: "一张标注“跑满千兆”的测速截图往往是在凌晨 3 点、用百兆以上机房服务器跑多线程 Speedtest 截出来的；真正影响日常体验的是你家宽带在晚上 9 点的单线程吞吐和丢包率。",
    keywords: "机场测速图 真假 测速陷阱 单线程速度",
    toc: [
      { id: "time", label: "一、闲时测速 vs 晚高峰（20:00–23:00）" },
      { id: "thread", label: "二、多线程 Speedtest 与实际单线程体验差异" },
      { id: "policy", label: "三、为什么本站不放无法验证的测速跑分" },
    ],
    related: [
      { label: "编辑政策与核验标准", path: "editorial-policy/index.html" },
      { label: "如何辨别机场评测文章", path: "blog/how-to-read-airport-reviews/index.html" },
      { label: "Ping 延迟与真实网速区别", path: "blog/ping-latency-vs-real-speed/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="time">一、闲时测速 vs 晚高峰（20:00–23:00）</h2>
<p>凌晨三点全网几乎无人抢占带宽，再便宜的直连节点也能跑出漂亮曲线；真正考验线路质量的是工作日和周末晚上 20:00–23:00 的高并发时段。</p>
<h2 id="thread">二、多线程 Speedtest 与实际单线程体验差异</h2>
<p>网页测速工具默认开启 4–8 条并发线程叠加带宽，而普通浏览网页、拉单个文件或播视频很多时候依赖单线程 TCP 爬坡速度；丢包率只要达到 1%，多线程看着很高但实际单线程就会明显转圈。</p>
<h2 id="policy">三、为什么本站不放无法验证的测速跑分</h2>
<p>正因各地电信/联通/移动环境差异极大，本站遵循 <a href="${rel(fp, "editorial-policy/index.html")}">编辑政策</a>，绝不虚构测速跑分，所有未在本环境实测项目均坦诚标注“尚未核实”。</p>`,
  },
  {
    section: "blog",
    slug: "ping-latency-vs-real-speed",
    category: "协议与网络",
    title: "节点延迟 20ms 就一定比 150ms 快吗？看懂 TCP 握手、吞吐量与丢包率 - 机场维度",
    description: "用通俗易懂的公路比喻解释网络延迟（Ping）、带宽吞吐量（Bandwidth）和丢包率（Loss）三者的关系。",
    h1: "节点延迟 20ms 一定比 150ms 快吗？延迟与网速科普",
    lead: "延迟（ms）是反应快慢（如开网页首屏和游戏操作），带宽（Mbps）是水管粗细（如看 4K 视频和下载）。如果一个 20ms 节点严重丢包或限速，看视频远不如稳定的 140ms 节点流畅。",
    keywords: "Ping延迟 网速区别 丢包率 吞吐量",
    toc: [
      { id: "analogy", label: "一、车速（延迟）与车道宽度（带宽）" },
      { id: "loss", label: "二、为什么 1% 丢包率比多 100ms 延迟更致命" },
      { id: "pick", label: "三、选节点时的正确判断顺序" },
    ],
    related: [
      { label: "为什么小火箭测速低却打不开网页", path: "blog/shadowrocket-connectivity-test/index.html" },
      { label: "美国节点高延迟适用性", path: "blog/usa-nodes-guide/index.html" },
      { label: "远程 SSH 低抖动的重要性", path: "blog/remote-work-ssh-latency/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="analogy">一、车速（延迟）与车道宽度（带宽）</h2>
<p>Ping 延迟好比单趟快递来回的时间，香港近所以 15–30ms，美西远所以 130–160ms；带宽则决定了一秒钟能并行运送多少货物。对于下载大文件和连续播流媒体，稳定的带宽比低延迟更重要。</p>
<h2 id="loss">二、为什么 1% 丢包率比多 100ms 延迟更致命</h2>
<p>TCP 协议遇到丢包就会误判网络拥堵并主动把发送窗口减半降速。哪怕延迟只有 20ms，只要晚高峰丢包达到 2%，实际下载速度也会断崖式跌破 5 Mbps。</p>
<h2 id="pick">三、选节点时的正确判断顺序</h2>
<p>先看零丢包与连续连通性，再按用途选区：实时互动与日常刷网页优先近距离港/日/新，特定美区功能或大文件下载放心使用稳定 <a href="${rel(fp, "blog/usa-nodes-guide/index.html")}">美国节点</a>。</p>`,
  },
  {
    section: "blog",
    slug: "peak-hour-congestion-hours",
    category: "协议与网络",
    title: "什么是晚高峰（20:00–23:00）？为什么白天秒开 4K 晚上却转圈 - 机场维度",
    description: "分析每天晚上 8 点至 11 点跨境网络整体拥堵的潮汐效应，区分本地出口拥堵与机场节点超售。",
    h1: "什么是晚高峰拥堵？白天流畅晚上卡顿的深层原因",
    lead: "晚高峰（20:00–23:00）是全网家庭宽带与移动端同时上线的高潮，也是检验机场是否过度超售或依赖劣质公网路由的唯一试金石。",
    keywords: "晚高峰拥堵 机场晚上卡顿 超售鉴别",
    toc: [
      { id: "tide", label: "一、居民宽带用网潮汐与跨境出口拥堵" },
      { id: "oversell", label: "二、超售廉价机场在晚高峰的典型表现" },
      { id: "cope", label: "三、普通用户的应对与错峰技巧" },
    ],
    related: [
      { label: "直连、BGP 与 IPLC 成本差异", path: "blog/direct-vs-relay-vs-iplc/index.html" },
      { label: "三网宽带选机场差异", path: "blog/telecom-unicom-mobile-isp-guide/index.html" },
      { label: "稳定性架构参考榜", path: "ranking/stable/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="tide">一、居民宽带用网潮汐与跨境出口拥堵</h2>
<p>每天下班放学后的 20:00–23:00，海量家庭同时开始观看高清流媒体、打游戏或更新设备，普通公网国际出口排满队列；如果机场自身入口带宽不足，就会进一步雪上加霜。</p>
<h2 id="oversell">二、超售廉价机场在晚高峰的典型表现</h2>
<p>超售严重的机场往往在节点名里写着很高规格，一到晚上 9 点全线延迟暴涨、频繁重置连接。因此在月付试用期，一定要专门挑晚上 9 点左右重点试播 4K 视频和打开多个外网网页。</p>
<h2 id="cope">三、普通用户的应对与错峰技巧</h2>
<p>选正规专线（见 <a href="${rel(fp, "ranking/stable/index.html")}">稳定性参考榜</a>），同时在晚高峰如遇某个香港节点拥挤，切到新加坡、台湾或日本冷门编号节点常能瞬间顺畅。</p>`,
  },
  {
    section: "blog",
    slug: "mtu-fragmentation-and-tcp",
    category: "协议与网络",
    title: "跨境代理偶尔打开大网页半截卡住？聊聊 MTU 分片与网络稳定性调优 - 机场维度",
    description: "科普家庭 PPPoE 拨号、双层封装导致的 MTU 超限分片现象，以及何时应该微调路由器或客户端 MTU 值。",
    h1: "打开网页加载半截卡住？MTU 分片原因与排查",
    lead: "正常电脑宽带或部分客户端如果未正确调整 MTU，加上多层加密头部后总包长超过 1492/1500 字节且恰逢沿途禁 ping（PMTU 黑洞），就会导致小包通畅而大包卡死。",
    keywords: "MTU 分片 代理网页加载一半卡住 TUN MTU",
    toc: [
      { id: "what", label: "一、什么是路径 MTU 黑洞" },
      { id: "when", label: "二、什么环境最容易遇到这个问题" },
      { id: "fix", label: "三、常见排查与安全默认值建议" },
    ],
    related: [
      { label: "Clash TUN 模式教程", path: "guides/clash-tun-mode/index.html" },
      { label: "宽带光猫桥接与本地网络", path: "blog/local-isp-nat-and-ipv4/index.html" },
      { label: "订阅导入故障排查", path: "guides/subscription-setup/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="what">一、什么是路径 MTU 黑洞</h2>
<p>以太网默认最大传输单元为 1500 字节，PPPoE 宽带拨号扣除 8 字节后只有 1492 字节。经过代理虚拟网卡再包裹外层加密头后，如果分片协商异常，就会出现在 ping 时一切正常、一传大网页图片就卡住的现象。</p>
<h2 id="when">二、什么环境最容易遇到这个问题</h2>
<p>最常出现在嵌套多层隧道、软路由开启额外虚拟网口或者公司老旧防火墙内网环境下。</p>
<h2 id="fix">三、常见排查与安全默认值建议</h2>
<p>一般开源客户端的 TUN 默认 MTU（如 <code>1500</code> 或自动降为 <code>1400</code>/<code>9000</code> 自适应 MSS Clamping）无需改动；只有在软路由遇到特定半截加载卡死时，可在 OpenClash/TUN 设置尝试将 MTU 下调至 <code>1400</code> 测试。另见 <a href="${rel(fp, "blog/local-isp-nat-and-ipv4/index.html")}">本地网络设置指南</a>。</p>`,
  },
  {
    section: "blog",
    slug: "local-isp-nat-and-ipv4",
    category: "安全与排错",
    title: "宽带光猫改桥接还是路由拨号？本地网络环境对代理稳定性的实际影响 - 机场维度",
    description: "梳理本地光猫 NAT 层数、Wi-Fi 信道干扰与网线质量对机场体验的影响，避免把家里路由器卡顿当成机场问题。",
    h1: "本地光猫与路由器环境对机场代理的影响",
    lead: "有时并非机场线路坏了，而是老旧光猫自带路由功能并发表满载、Wi-Fi 2.4G 信道严重干扰或网线降速百兆所致；好路由器 + 桥接拨号能大幅减少莫名断流。",
    keywords: "光猫桥接 路由器并发 NAT 机场断流排查",
    toc: [
      { id: "modem", label: "一、光猫自带路由 NAT 连接数瓶颈" },
      { id: "wifi", label: "二、Wi-Fi 5GHz 频段与有线直连对照测试" },
      { id: "check", label: "三、30 秒定位是宽带问题还是节点问题" },
    ],
    related: [
      { label: "OpenWrt OpenClash 教程", path: "guides/openwrt-openclash/index.html" },
      { label: "家庭双网应急备份", path: "blog/dual-wan-failover-home/index.html" },
      { label: "晚高峰拥堵排查", path: "blog/peak-hour-congestion-hours/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="modem">一、光猫自带路由 NAT 连接数瓶颈</h2>
<p>运营商免费赠送的光猫内存和 CPU 很弱。当全家人手机、电视加上你的代理并发建立大量 TCP/UDP 会话时，由光猫直接拨号做 NAT 很容易卡死断流，将光猫改桥接交给独立性能较好的路由器拨号会稳得多。</p>
<h2 id="wifi">二、Wi-Fi 5GHz 频段与有线直连对照测试</h2>
<p>排查节点掉包前，先把手机或电脑连到 5GHz Wi-Fi 近距离位置（避开拥挤的 2.4G 频段），有条件用千兆网线直连电脑测试。</p>
<h2 id="check">三、30 秒定位是宽带问题还是节点问题</h2>
<p>打开手机关闭 Wi-Fi 改用 5G 流量连接同一个机场节点，如果 5G 下瞬间顺畅而家里 Wi-Fi 卡死，基本就能确定是家里宽带或路由器本地链路问题。见 <a href="${rel(fp, "blog/dual-wan-failover-home/index.html")}">双网备份指南</a>。</p>`,
  },
  {
    section: "blog",
    slug: "dual-wan-failover-home",
    category: "安全与排错",
    title: "家庭宽带如何用不同运营商或手机热点作为代理断网应急备份 - 机场维度",
    description: "当某一家宽带区域出口临时故障或施工维护时，利用不同运营商手机热点切换实现低成本无缝应急。",
    h1: "利用手机热点实现跨运营商代理应急备份",
    lead: "如果你家里主宽带是电信，手机卡正好是联通或移动，遇到极端宽带区域出口抖动时，电脑连一下手机 5G 热点往往就能瞬间恢复核心会议或代码提交。",
    keywords: "跨运营商 手机热点 代理应急备份",
    toc: [
      { id: "why", label: "一、为什么跨运营商搭配有奇效" },
      { id: "how", label: "二、热点共享下如何避免消耗大量套餐流量" },
      { id: "dual", label: "三、网络 + 机场的双重冗余思维" },
    ],
    related: [
      { label: "三网宽带选机场差异", path: "blog/telecom-unicom-mobile-isp-guide/index.html" },
      { label: "1+1 双机场备用矩阵", path: "blog/two-airport-backup-matrix/index.html" },
      { label: "iOS 锁屏断连设置", path: "blog/ios-background-vpn-disconnect/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="why">一、为什么跨运营商搭配有奇效</h2>
<p>不同运营商到达机场国内入口或直连海外的路径完全独立。单边省网出现临时线路割接或突发路由绕行时，换用另一家运营商的蜂窝热点往往丝毫不受影响。</p>
<h2 id="how">二、热点共享下如何避免消耗大量套餐流量</h2>
<p>Windows 和 macOS 连接手机热点后，在系统 Wi-Fi 属性中将其设为“按流量计费的连接”，暂时关闭云盘同步与系统自动更新，仅用来保底会议、SSH 与收发邮件。</p>
<h2 id="dual">三、网络 + 机场的双重冗余思维</h2>
<p>把“双运营商宽带/热点 + <a href="${rel(fp, "blog/two-airport-backup-matrix/index.html")}">两家独立机场订阅</a>”结合起来，重要工作几乎不可能出现长时间彻底断联。</p>`,
  },
  {
    section: "blog",
    slug: "airport-traffic-reset-date",
    category: "套餐核算",
    title: "机场“按自然月重置”和“按购买日重置”流量计费差异及选购计算 - 机场维度",
    description: "提醒新手看清机场面板的流量重置规则：按每月 1 号重置还是按下单日期每月循环重置，避免月底下单吃亏。",
    h1: "机场流量按“自然月”还是“购买日”重置？购前必看",
    lead: "如果机场实行“每月 1 号清零重置”，你在 28 号买月付套餐可能只有短短几天用来消耗当月额度（尽管有效期仍满 30 天）；下单前在结算说明看清重置周期能帮你省下冤枉钱。",
    keywords: "机场流量重置 自然月重置 购买日重置",
    toc: [
      { id: "modes", label: "一、两种常见流量重置方式" },
      { id: "tip", label: "二、月底买还是月初买最划算" },
      { id: "onetime", label: "三、不限时按量包的计费特点" },
    ],
    related: [
      { label: "如何判断套餐是否划算", path: "blog/how-to-calculate-value/index.html" },
      { label: "不限时流量包指南", path: "blog/one-time-data-pack-guide/index.html" },
      { label: "2026 购前完整核查清单", path: "blog/2026-airport-checklist-summary/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="modes">一、两种常见流量重置方式</h2>
<ul>
  <li><strong>按购买日周期重置：</strong>例如每月 15 日下单，下个月 15 日自动重置一次流量，不管哪天买都非常公平直观。</li>
  <li><strong>按自然月（1 号）统一重置：</strong>部分系统在每月 1 日 0 点统一重置所有用户流量，如果 25 号才购买，前 6 天用完流量后 1 号又会补满，但下个月到期日（25 号）前也多了一次 1 号补满（相当于跨了两个周期额度，需注意各家后端对首次周期的具体设定）。</li>
</ul>
<h2 id="tip">二、月底买还是月初买最划算</h2>
<p>购买前先扫一眼官网商品详情页对“重置日”的小字说明；若找不到说明，先买低价入门月付测试即可。</p>
<h2 id="onetime">三、不限时按量包的计费特点</h2>
<p>如果不想被任何月度重置倒计时绑架，可以额外关注不限时按量包方案（详见 <a href="${rel(fp, "blog/one-time-data-pack-guide/index.html")}">不限时流量包指南</a>）。</p>`,
  },
  {
    section: "blog",
    slug: "device-limit-ip-counting",
    category: "套餐核算",
    title: "机场后台是怎么计算“在线设备数限制”的？多终端挂机避免触发误封 - 机场维度",
    description: "解释机场后端通过活跃源 IP 数还是会话数统计“设备并发限制”，指导家庭多终端用户合理规划避免触发超限拦截。",
    h1: "机场后台如何统计在线设备限制？避免触发超限",
    lead: "多数机场限制的“4–6 台设备”通常依据同一时间段内连接节点的不同公网出口 IP 数量来判定；同一 Wi-Fi 下的设备共享同一个宽带出口 IP，通常不极易超限，但跨外网 5G 与公司/家里多处同时挂机则容易触发。",
    keywords: "机场设备数限制 在线IP限制 多设备并发",
    toc: [
      { id: "count", label: "一、按在线 IP 数计数的常见后端逻辑" },
      { id: "wifi", label: "二、同 Wi-Fi 下软路由与多设备情况" },
      { id: "multi", label: "三、多设备刚需用户怎么选套餐" },
    ],
    related: [
      { label: "5-8 台高并发机场对比", path: "blog/multi-device-8-connections-guide/index.html" },
      { label: "不要和陌生人合租拼车", path: "blog/shared-account-risks/index.html" },
      { label: "机场参数横向对比工具", path: "compare/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="count">一、按在线 IP 数计数的常见后端逻辑</h2>
<p>常见面板（如 Xboard / V2Board 等后端）会实时统计你在过去几分钟内向各个节点发起连接的<strong>不同来源公网 IP 数量</strong>。如果你把订阅装在家里电脑、公司电脑、自己手机和家人手机（各自用不同 5G 卡）同时打开，就会产生 4 个不同公网 IP。</p>
<h2 id="wifi">二、同 Wi-Fi 下软路由与多设备情况</h2>
<p>如果手机、平板和电视全在家里同一个 Wi-Fi 下，或者统一经一台软路由出口出去，外界看到的来源公网 IP 往往只有 1 个，因此较不容易触发超限；但仍不建议超过套餐标称并发数。</p>
<h2 id="multi">三、多设备刚需用户怎么选套餐</h2>
<p>如果家里和办公设备经常同时在线超过 5 台，可以直接对照 <a href="${rel(fp, "blog/multi-device-8-connections-guide/index.html")}">支持 5–8 台设备并发机场指南</a> 挑选高并发档位。</p>`,
  },
];
