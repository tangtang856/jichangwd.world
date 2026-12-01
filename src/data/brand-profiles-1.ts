export interface BrandDeepContent {
  slug: string;
  editorialOverview: string[];
  planDeepDive: string[];
  networkAndProtocolAnalysis: string[];
  regionStrategy: string[];
  backupAndPairing: string[];
  recommendedClients: { platform: string; client: string; note: string; guidePath: string }[];
  brandFaq: { q: string; a: string }[];
  relatedArticles: { label: string; path: string }[];
}

export const BRAND_PROFILES_PART_1: Record<string, BrandDeepContent> = {
  breezenet: {
    slug: "breezenet",
    editorialOverview: [
      "微风网络 Breezenet 在本站收录的 14 个品牌中，属于极具价格竞争力的“入门专线大流量”代表。其核心吸引力在于直接把纯月付门槛压低至 ¥8/月，同时给出了高达 200GB 的起步月度配额，折算参考单价仅约 ¥0.040/GB；而高一档的进阶版 ¥18/月更提供 500GB 流量，折算单价低至 ¥0.036/GB，在纯月付周期阵营中几乎处于单 GB 成本最低梯队。",
      "从技术规格上看，微风网络并没有因为低月费而阉割协议生态，而是同时提供了 VLESS、Shadowsocks 与 Trojan 三种现代主流标准协议，这意味着你完全不需要依赖闭源定制客户端，无论是 Windows/macOS 上的 Clash Verge Rev、v2rayN，还是手机端的 Shadowrocket（小火箭）、FlClash 与 Karing 均可直接导入标准订阅使用。",
      "在客观评估边界上需要提醒读者：虽然微风网络公开资料标称采用 IEPL/IPLC 专线架构并覆盖港台日新美英 6 大区域，但越是“低月费 + 大流量”的组合，在双十一、黑五等大促或晚高峰（20:00–23:00）期间越容易出现热门节点并发拥挤现象（公开参考资料中也提及入门版高峰期可能存在智能排队）。同时本站未对其跨运营商实时带宽做连续测速，务必将其定位为“低成本高配额月付试错首选”，而非不计成本的企业级独享 SLA 专线。",
    ],
    planDeepDive: [
      "<strong>微风入门版（¥8/月 · 200GB · 4 台并发 · 500 Mbps 参考）：</strong>对于绝大多数个人用户（日常刷网页、查技术文档、使用 ChatGPT/Claude、每天 1–2 小时 1080P 流媒体），200GB 的月额度已经十分充裕。配合专属优惠码 <code>weifeng90</code> 还可尝试进一步核对首单折扣，哪怕仅当作主力之外的备份订阅，每月 8 元的持有成本也极低。",
      "<strong>微风进阶版（¥18/月 · 500GB · 6 台并发 · 1000 Mbps 参考）：</strong>如果你经常在电视或 4K 显示器上观看 Netflix/YouTube 4K UHD 视频（每小时约消耗 5–7GB，500GB 约可支撑 70–90 小时 4K 播放），或者同时拥有手机、平板、笔记本与台式机共 5–6 台设备，建议直接加 10 元选进阶版，避免月初高画质追剧后半个月流量吃紧。",
      "<strong>对比建议：</strong>微风入门版的直接竞争对手是飞V（¥4.9/100GB）与飞猫云畅享月付版（¥16/350GB）。若你的月需求超过 150GB 且想要 VLESS + 英国节点，微风优势明显；若仅仅是应急极少使用，则飞V 的 ¥29 不限时流量包更省心。",
    ],
    networkAndProtocolAnalysis: [
      "微风网络公开架构标注为 IEPL/IPLC 专线，并结合三协议共存策略。对于普通用户而言，日常在 Clash Verge Rev 或 Shadowrocket 中优先测试 <strong>Trojan</strong> 或 <strong>VLESS</strong> 节点通常兼顾较好的 TLS 握手稳定性；而在需要降低手机端电量消耗或配合老旧路由器时，可尝试切换 <strong>Shadowsocks</strong> 节点。",
      "请特别注意：参考资料提及微风网络兼容 VLESS 协议，因此客户端内核务必保持最新（Clash Verge Rev 内置 Mihomo 内核、iOS 使用新版 Shadowrocket、Android 使用 Clash Meta 或 NekoBox），早已停更的旧版 Clash for Windows 可能会因不识别新字段而无法拉取全量节点。",
    ],
    regionStrategy: [
      "<strong>日常高速与港区资源：</strong>优先使用香港节点进行 GitHub 访问、海外技术社区检索与日常网页浏览（物理距离近，首屏响应快）。",
      "<strong>AI 服务专用（ChatGPT / Claude / Perplexity）：</strong>香港 IP 普遍无法直接访问上述大模型，请在客户端规则中为 AI 域名单独锁定微风网络的<strong>日本、新加坡或美国</strong>节点，避免来回切换地区触发风控。",
      "<strong>流媒体与欧区需求：</strong>公开资料显示其支持 Netflix 4K、Disney+ 与 TikTok，并额外配备了英国伦敦节点，适合需要观看 BBC 等英区内容或访问英国电商站点的用户。",
    ],
    backupAndPairing: [
      "由于微风网络单月支出仅 ¥8–¥18，非常适合作为“1 主力 + 1 备用”组合中的高流量主力或高流量副卡。如果你对工作稳定性要求极高，建议再搭配一家 ¥19–¥24 档纯 IPLC/IEPL 专线（如无忧、隐形人或闪跃），或者备一份飞V ¥29 不限时包作为保底。",
    ],
    recommendedClients: [
      { platform: "Windows", client: "Clash Verge Rev / v2rayN", note: "完整支持 VLESS / Trojan / SS 与策略分流", guidePath: "guides/windows/index.html" },
      { platform: "iOS", client: "Shadowrocket（小火箭）", note: "开启 URL 连通性测试并设置全局路由为配置", guidePath: "guides/ios/index.html" },
      { platform: "Android", client: "Clash Meta / FlClash", note: "启用绕过大陆分流，省电稳定", guidePath: "guides/android/index.html" },
      { platform: "macOS", client: "Clash Verge Rev", note: "搭配 TUN 模式可同时接管终端 git/brew", guidePath: "guides/macos/index.html" },
    ],
    brandFaq: [
      { q: "微风网络优惠码 weifeng90 怎么用？", a: "在官方结算页面选择套餐后找到优惠码输入框填入 weifeng90 点击验证，确认实付总额扣减后再付款；实际优惠幅度与适用周期以官网实时结算页为准。" },
      { q: "为什么 ¥8 入门版能给到 200GB，会不会很快限速？", a: "参考资料提示入门版参考端口为 500 Mbps、4 台并发，但在特大促销或晚高峰期间热门节点可能触发智能排队。本站未做实测，建议先月付 ¥8 在当地宽带晚高峰（20:00–23:00）验证实际体验。" },
      { q: "微风网络支持在软路由 OpenClash 上用吗？", a: "支持，只要在 OpenWrt OpenClash 中升级到 Mihomo (Clash Meta) 内核即可完整兼容其 VLESS、Trojan 与 Shadowsocks 节点。" },
      { q: "用微风网络使用 ChatGPT 需要注意什么？", a: "切勿使用香港节点访问 OpenAI/Claude，请在策略组中专门将 AI 流量指定到日本、新加坡或美国节点并固定使用。" },
    ],
    relatedArticles: [
      { label: "微风网络 vs 飞猫云对比", path: "blog/breezenet-vs-feimaoyun/index.html" },
      { label: "10 元以内月付机场对比", path: "blog/under-10-yuan-airports-analysis/index.html" },
      { label: "300GB+ 大流量套餐横评", path: "blog/high-traffic-300gb-plans/index.html" },
    ],
  },
  muguang: {
    slug: "muguang",
    editorialOverview: [
      "暮光网络定位于“稳健月付型专线机场”，在 14 家品牌中处于最主流的 ¥20/月黄金价格带。它的产品结构非常克制且清晰：只有两档纯月付方案——基础版 ¥20/月含 120GB（4 台设备），进阶版 ¥38/月含 300GB（6 台设备），没有任何眼花缭乱的年付捆绑或文字游戏，让用户无需精算就能看清真实开销。",
      "在协议选择上，暮光网络主推 VLESS 与 Shadowsocks 组合，兼顾了现代加密协议的抗探测能力与经典协议的低功耗特性。节点地区不仅涵盖了常见的香港、台湾、日本、新加坡与美国，还额外提供了德国节点，对有欧洲电商后台管理或德语区学术资料查阅需求的用户比较友好。",
      "需要注意的是，暮光网络目前暂无公开常驻优惠码，也不提供无期限免费试用。在未获得本站本地实测数据时，其“专线节点架构”的晚高峰真实吞吐率仍需用户以 ¥20 基础月付自行检验，不过整体定价门槛与配置比例在同价位段属于相当扎实的水准。",
    ],
    planDeepDive: [
      "<strong>专线基础月付（¥20/月 · 120GB · 4 台并发 · 500 Mbps 参考）：</strong>单 GB 参考成本约 ¥0.167/GB。120GB/月足够满足常规全天候办公、ChatGPT/Claude 文本对话、代码拉取以及适度 1080P 视频播放，适合单人多端日常使用。",
      "<strong>海量进阶月付（¥38/月 · 300GB · 6 台并发 · 800 Mbps 参考）：</strong>折算单 GB 成本降至约 ¥0.127/GB，并发设备扩充至 6 台，适合对视频画质要求较高（常看 4K）或同时挂载家宽多设备的用户。",
      "<strong>同价位横向对比：</strong>与同为 ¥20/120GB 的全球云、跨界相比，暮光网络与全球云价格流量完全一致，但暮光包含德国节点且结合 SS + VLESS；若更想要优惠码与 Trojan 协议，可对照全球云；若更在意纯 SS 省电可对照跨界。",
    ],
    networkAndProtocolAnalysis: [
      "暮光网络采用专线节点架构，并围绕 <strong>VLESS</strong> 与 <strong>Shadowsocks</strong> 展开部署。VLESS 无冗余头部加密开销，配合现代传输层伪装在复杂公网环境下连接稳定性较好；而 Shadowsocks 则保证在路由器或老旧手机上依然拥有极佳兼容度。",
      "由于其同时包含 VLESS 节点，使用 Windows 端推荐 Clash Verge Rev 或 v2rayN（内置 Xray/Mihomo 内核），iOS 推荐 Shadowrocket 或 Stash，不建议继续用早已停止更新的传统单内核旧软件。",
    ],
    regionStrategy: [
      "<strong>亚洲高频办公区：</strong>香港与台湾节点适合低延迟网页与繁中内容；日本与新加坡节点适合固定挂载 AI 服务（ChatGPT / Claude / Gemini）。",
      "<strong>美欧业务拓展区：</strong>美国节点适合美区 Apple ID 与全量美区流媒体；德国法兰克福节点则适合欧区跨境电商后台与欧洲学术文献检索。",
    ],
    backupAndPairing: [
      "如果你以暮光网络 ¥20 基础版作主力，建议在手中另备一份飞V ¥29 不限时包或微风 ¥8 月付包，这样即便遇到单一团队维护更新也不影响工作衔接。",
    ],
    recommendedClients: [
      { platform: "Windows", client: "Clash Verge Rev / Nekoray", note: "完整识别 VLESS 与 Shadowsocks 分组", guidePath: "guides/windows/index.html" },
      { platform: "iOS", client: "Shadowrocket / Stash", note: "支持规则分流与 AI 单独策略组", guidePath: "guides/ios/index.html" },
      { platform: "Android", client: "NekoBox / Clash Meta", note: "对 VLESS 协议支持极佳", guidePath: "guides/android-nekobox/index.html" },
      { platform: "OpenWrt", client: "OpenClash (Meta 内核)", note: "适合作为家庭旁路由网关", guidePath: "guides/openwrt-openclash/index.html" },
    ],
    brandFaq: [
      { q: "暮光网络有优惠码吗？", a: "截至本次资料核验日期（2026-12-01），公开参考资料中暂无暮光网络的常驻公开优惠码，定价以官网面板标价为准。" },
      { q: "暮光网络与全球云同为 ¥20/120GB，怎么挑？", a: "两家同价位同流量：暮光网络支持 VLESS/SS 且多出德国节点；全球云支持 VLESS/Trojan 并提供优惠码 tt88。按你的协议偏好和是否需要德国节点二选一即可。" },
      { q: "4 台设备限制够家里用吗？", a: "通常覆盖 1 台主力电脑 + 2 部手机 + 1 台平板；若家中设备超过 5 台且经常各自走蜂窝网络，建议选择 ¥38 的 6 台并发进阶版。" },
      { q: "暮光网络支持 ChatGPT 和 Claude 吗？", a: "参考资料提及支持 ChatGPT、Claude 与 Gemini，使用时请注意切换至日本、新加坡或美国节点，不要用香港节点直接请求 AI。" },
    ],
    relatedArticles: [
      { label: "暮光网络 vs 全球云对比", path: "blog/muguang-vs-quanqiuyun/index.html" },
      { label: "¥20 档主力四家横评", path: "blog/20-yuan-tier-airports-comparison/index.html" },
      { label: "德国与英国节点用途指南", path: "blog/europe-uk-de-nodes-guide/index.html" },
    ],
  },
  feimaoyun: {
    slug: "feimaoyun",
    editorialOverview: [
      "飞猫云主打“IEPL/IPLC 专线与优质双线中转混合调度”，在性价比和流量充裕度上表现非常突出。需要特别客观指出的是：参考宣传资料中常出现的“¥7/月起（150GB）”实际上属于<strong>特惠年付折算口径</strong>（估算年付约 ¥84/年），而其真正的纯月付门槛是<strong>畅享月付版 ¥16/月（350GB 流量、6 台设备）</strong>。",
      "站在买家的真实风险控制角度，我们更推荐重点看它的 ¥16 畅享月付版：花 16 元就能在单月内享受到 350GB 超大流量配额（折算仅约 ¥0.046/GB）以及双线冗余入口调度，不需要在未测试本地宽带前一次性承担整年预付风险。",
      "协议方面，飞猫云采用极经典的 Shadowsocks 与 Trojan 组合，全平台开源客户端与路由器插件几乎 100% 开箱即用；地区覆盖香港、台湾、日本、新加坡与美国五大核心区域，满足绝大部分国内用户的日常查资料、AI 辅助与 4K 观影需求，仅冷门小众国家节点较少。",
    ],
    planDeepDive: [
      "<strong>畅享月付版（¥16/月 · 350GB · 6 台并发 · 800 Mbps 参考）：</strong>本站最推荐普通用户优先验证的档位。¥16 买 350GB 属于市面上单 GB 成本极低的纯月付选择，6 台设备并发也足以应付个人及轻量家庭共用，非常适合重度 YouTube/Netflix 追剧或大文件下载。",
      "<strong>特惠年付折算档（约 ¥7/月 · 150GB/月 · 4 台并发）：</strong>虽然折合每 GB 仅约 ¥0.047，但因需要一次性年付，务必在购买 ¥16 月付版连续试用 1–2 个月且确认完全契合当地电信/联通/移动宽带后，再作为低成本长期备用考虑。",
      "<strong>对比注意：</strong>与微风网络（¥8/200GB）相比，飞猫云纯月付贵 8 元但流量多出 150GB、并发设备多出 2 台；如果你本来每月就要用 250–350GB 流量，飞猫云畅享月付版非常合算。",
    ],
    networkAndProtocolAnalysis: [
      "飞猫云“IEPL/IPLC + 优质中转双线冗余”意味着在单一入口或链路波动时后台具备一定的调度弹性。协议采用最稳妥的 <strong>Shadowsocks</strong> 与 <strong>Trojan</strong>，不追求花哨小众新协议，换来的是极高的客户端兼容率——几乎所有版本的 Clash、Shadowrocket、v2rayNG 与 PassWall 都能零障碍导入。",
      "下单时可尝试填入公开参考优惠码 <code>flycat888</code> 核实折扣。同时由于其主要聚焦五大热门国家地区，如果你明确需要英国、德国或韩国落地节点，则需转向微风网络或隐形人。",
    ],
    regionStrategy: [
      "<strong>五大核心区精准覆盖：</strong>香港与台湾负责低延迟网页与港台限定流媒体；日本、新加坡与美国负责 ChatGPT/Gemini、YouTube 4K 及美区服务。",
      "<strong>大流量使用提示：</strong>350GB 配额下可以放心观看 1080P/4K 流媒体，但仍建议客户端开启 Rule 分流规则让国内网盘和视频直连，避免无谓消耗。",
    ],
    backupAndPairing: [
      "飞猫云畅享月付（¥16/350GB）极适合承担日常大流量观影和下载任务；如果从事需要极低抖动 SSH/Cursor 编程或需要欧韩节点的工作，可以搭配隐形人或闪跃的入门专线档互补。",
    ],
    recommendedClients: [
      { platform: "Windows", client: "Clash Verge Rev / v2rayN", note: "SS 与 Trojan 全兼容，导入即用", guidePath: "guides/windows/index.html" },
      { platform: "iOS", client: "Shadowrocket（小火箭）", note: "开启自动后台更新订阅", guidePath: "guides/ios/index.html" },
      { platform: "Android", client: "v2rayNG / Clash Meta", note: "务必勾选绕过中国大陆地址", guidePath: "guides/android-v2rayng/index.html" },
      { platform: "路由器", client: "OpenWrt PassWall / OpenClash", note: "标准协议对低内存硬路由也友好", guidePath: "guides/openwrt-passwall/index.html" },
    ],
    brandFaq: [
      { q: "飞猫云到底是 ¥7/月 还是 ¥16/月？", a: "¥7/月属于特惠年付的月均折算价格（150GB/月）；如果按单月逐月购买，月付起步档是 ¥16/月畅享版（含 350GB/月与 6 台并发）。" },
      { q: "优惠码 flycat888 适用于所有套餐吗？", a: "公开资料提及可使用优惠码 flycat888，具体适用的套餐范围与减免幅度请以官方结算页面实时提示为准。" },
      { q: "飞猫云有英国或德国节点吗？", a: "参考资料显示飞猫云节点集中在香港、台湾、日本、新加坡与美国五大区，冷门小众地区较少。如有欧洲节点刚需建议看微风网络或暮光网络。" },
      { q: "新手第一次买飞猫云建议选哪一档？", a: "强烈建议先选 ¥16 畅享月付版试用 1 个月，确认本地宽带晚高峰流畅后再决定是否转年付。" },
    ],
    relatedArticles: [
      { label: "飞猫云 vs 微风网络对比", path: "blog/breezenet-vs-feimaoyun/index.html" },
      { label: "年付折算 ¥7–¥8/月值不值得直接买", path: "blog/annual-discount-vs-monthly-trial/index.html" },
      { label: "300GB+ 大流量套餐横评", path: "blog/high-traffic-300gb-plans/index.html" },
    ],
  },
  wuyou: {
    slug: "wuyou",
    editorialOverview: [
      "无忧（无忧链接）的定位非常明确：把纯正 IPLC 内网专线的纯月付门槛拉到 ¥20 元以内（¥19/月起）。在许多老牌 IPLC 专线动辄 ¥25–¥50 起步的背景下，无忧提供了一种低成本验证 IPLC 架构体验的入口。",
      "公开资料显示其基础版 ¥19/月含 100GB（4 台设备），进阶版 ¥36/月含 260GB（6 台设备），支持 Shadowsocks 与 V2Ray 协议，并且提供专属优惠码 <code>wuyou666</code>。对于日常以网页检索、AI 辅助、文档邮件办公为主，每月实际流量并不超过 100GB 的用户来说，用不到 20 元尝试专线架构是相当务实的选择。",
      "同时我们也如实指出其局限：基础版参考端口带宽标注为 400 Mbps，且地区集中于港、台、日、新、美五大核心区域；如果你是追求 4K 超高码率多路下载的极限带宽党，可能需要升至 ¥36 进阶版或横向对比更高带宽定位的专线选手。",
    ],
    planDeepDive: [
      "<strong>无忧基础版（¥19/月 · 100GB · 4 台并发 · 400 Mbps 参考）：</strong>折算约 ¥0.190/GB。定位于低门槛专线办公与常规高清视频使用，叠加优惠码 <code>wuyou666</code> 后试错门槛更友好。",
      "<strong>无忧进阶版（¥36/月 · 260GB · 6 台并发 · 800 Mbps 参考）：</strong>折算单 GB 成本降至约 ¥0.138/GB，带宽上限翻倍且并发增至 6 台，适合对多设备与流量都有更高需求的中度用户。",
      "<strong>横向位置：</strong>相比灵猫（¥25/150GB），无忧起步便宜 6 元但少了 50GB 与英国节点；相比飞V（¥4.9/100GB 优化线路），无忧则贵在主打 IPLC 专线路由。",
    ],
    networkAndProtocolAnalysis: [
      "无忧采用 <strong>Shadowsocks</strong> 与 <strong>V2Ray</strong> 协议组合，依托 IPLC 内网过境专线架构降低公网出口拥堵干扰。这两类协议在各类桌面端、移动端以及软路由 PassWall/OpenClash 中拥有最广泛的长期兼容基础。",
      "由于其未主打冷门小众地区或 Hysteria 2 等激进 UDP 协议，在部分对 UDP 限速严重的省市宽带上反而更不易踩坑。",
    ],
    regionStrategy: [
      "<strong>主力五大区覆盖：</strong>香港与台湾满足常规极速检索与繁中资源；日本、新加坡与美国负责 ChatGPT/Claude 与主流国际流媒体解锁。",
    ],
    backupAndPairing: [
      "无忧基础版（¥19）非常适合充当办公主力，外加一份飞V 不限时包（¥29）作应急备用；或与平价大流量机场搭配，分别承担办公低抖动与大流量看剧任务。",
    ],
    recommendedClients: [
      { platform: "Windows", client: "Clash Verge Rev / v2rayN", note: "SS 与 V2Ray 双协议通吃", guidePath: "guides/windows/index.html" },
      { platform: "iOS", client: "Shadowrocket（小火箭）", note: "导入标准订阅后选配置路由模式", guidePath: "guides/ios/index.html" },
      { platform: "Android", client: "v2rayNG / Clash Meta", note: "开启绕过局域网及中国大陆地址", guidePath: "guides/android-v2rayng/index.html" },
      { platform: "macOS", client: "Clash Verge Rev", note: "适合办公终端稳定挂载", guidePath: "guides/macos/index.html" },
    ],
    brandFaq: [
      { q: "无忧 ¥19 基础版 400 Mbps 参考带宽够看 4K 吗？", a: "理论上 4K 流媒体仅需 25–50 Mbps 稳定吞吐即可；400 Mbps 参考端口在正常未拥堵状态下看视频绰绰有余，但注意 100GB 月流量观看 4K 约可看 14–18 小时，重度观影请选 ¥36 进阶版。" },
      { q: "无忧和灵猫怎么对比选择？", a: "无忧门槛更低（¥19 起步且有优惠码 wuyou666）并支持 V2Ray；灵猫起步 ¥25 但流量给到 150GB 且多出英国节点与 Trojan 协议。详见两家专项对比文。" },
      { q: "优惠码 wuyou666 使用有什么要求？", a: "下单时请直接在结算页验证输入，确认金额扣减生效后再支付，具体折扣规则以商家面板实时政策为准。" },
      { q: "支持 Claude 和 ChatGPT 吗？", a: "公开资料提及支持 ChatGPT 与 Claude，注意使用时需在客户端选择日本、新加坡或美国节点。" },
    ],
    relatedArticles: [
      { label: "无忧 vs 灵猫入门 IPLC 对比", path: "blog/wuyou-vs-lingmao/index.html" },
      { label: "什么是 IPLC 与 IEPL 专线", path: "glossary/iplc-iepl/index.html" },
      { label: "¥30 内双机场防失联组合", path: "blog/two-airport-backup-matrix/index.html" },
    ],
  },
  lingmao: {
    slug: "lingmao",
    editorialOverview: [
      "灵猫是一家定位于中高端稳定体验的 IPLC 专线机场。不同于靠超低价吸流量的入门梯子，灵猫从基础档位（¥25/月 · 150GB · 4 台设备）开始就坚持物理 IPLC 专线架构，旗舰档（¥48/月 · 350GB · 6 台设备）参考端口则给到了千兆规格。",
      "在协议与地区生态上，灵猫主推 Trojan 与 Shadowsocks 经典双协议，不仅涵盖港、台、日、新、美五大主流地区，还额外包含英国伦敦节点，且公开资料重点标注了对原生流媒体（Netflix 4K、Disney+、YouTube 4K）及主流 AI 工具（ChatGPT、Claude、Midjourney）的全面解锁支持。",
      "客观而言，¥25/月的起步门槛在 14 家收录品牌中属于中端专线常规区间，低于浪网 WaveNet（¥30）而略高于无忧（¥19）和暮光（¥20）。对于不希望频繁折腾节点、每月流量消耗在 120–150GB 左右、同时注重英美亚太流媒体与 AI 解锁的用户，灵猫提供了结构很均衡的月付体验。",
    ],
    planDeepDive: [
      "<strong>IPLC 专线版（¥25/月 · 150GB · 4 台并发 · 500 Mbps 参考）：</strong>折算每 GB 单价约 ¥0.167/GB。对比同价位梯子云（¥25/125GB）流量多出 25GB，属于较扎实的中度主力档位。",
      "<strong>旗舰大流量版（¥48/月 · 350GB · 6 台并发 · 1000 Mbps 参考）：</strong>折算单 GB 成本进一步下降至 ¥0.137/GB，并发提升至 6 台且端口参考提升至千兆，面向多终端重度观影与跨境工作需求。",
      "<strong>预算对照：</strong>当前灵猫暂无公开常驻折扣码，若想在 ¥24 档对比其他专线选手，可同步查看闪跃 FlashLeap（¥24/150GB）与隐形人（¥24/144GB）。",
    ],
    networkAndProtocolAnalysis: [
      "灵猫的 <strong>Trojan + Shadowsocks</strong> 组合在稳定性和兼容性上经过多年验证：Trojan 依托完整 TLS 伪装穿过严格内网环境，Shadowsocks 在内网专线上延迟与 CPU 负载极低。所有开源客户端均可直接拉取使用。",
      "需要提醒的是，AI 与流媒体原生解锁属于上游动态维护资源，虽然公开资料对其解锁表现评价积极，但本站未做实测，建议首次先通过 ¥25 月付验证你常看地区片库的实际可用性。",
    ],
    regionStrategy: [
      "<strong>港/台/日/新/美/英 6 区协同：</strong>日常工作用香港，AI 绘画与对话（Midjourney/Claude/ChatGPT）锁定日本/新加坡/美国，欧区资源或英区剧集切换英国节点。",
    ],
    backupAndPairing: [
      "灵猫 ¥25 月付档作为核心主力时，可以搭配一个轻量不限时按量包（如飞V ¥29/200GB）作为应急备份，确保任何突发维护下不断联。",
    ],
    recommendedClients: [
      { platform: "Windows", client: "Clash Verge Rev", note: "Trojan/SS 分组清晰，配合 TUN 使用佳", guidePath: "guides/windows/index.html" },
      { platform: "iOS", client: "Shadowrocket / Stash", note: "支持流媒体策略组一键切换", guidePath: "guides/ios-stash/index.html" },
      { platform: "Android", client: "Clash Meta / FlClash", note: "推荐 Rule 规则模式省电稳定", guidePath: "guides/android/index.html" },
      { platform: "Apple TV", client: "Shadowrocket / Stash (tvOS)", note: "适合大屏看 4K 流媒体", guidePath: "guides/apple-tv-proxy/index.html" },
    ],
    brandFaq: [
      { q: "灵猫和隐形人、闪跃 FlashLeap 同在 ¥24–¥25 档怎么选？", a: "三家均主打专线：隐形人设备并发多（5–8 台）且支持 Hysteria 2 与韩国；闪跃提供韩国节点且有优惠码 shanyue；灵猫覆盖英国节点且提供 150GB 起步配额。按你是否需要英国/韩国节点及设备数量挑选即可。" },
      { q: "灵猫支持 Midjourney 和 Claude 吗？", a: "公开参考资料提及灵猫支持 ChatGPT、Claude 与 Midjourney，使用时请注意避免选中香港节点。" },
      { q: "灵猫有没有优惠码？", a: "目前公开资料未收录灵猫的常驻优惠码，如需核实实时节日活动可点击直达官网查看公告。" },
      { q: "如何测试本地宽带连灵猫稳不稳？", a: "购买 ¥25 单月版后，重点在晚上 20:00–23:00 连续三天测试 YouTube 4K 缓冲及网页响应，满意再续费。" },
    ],
    relatedArticles: [
      { label: "灵猫 vs 无忧入门 IPLC 对比", path: "blog/wuyou-vs-lingmao/index.html" },
      { label: "¥24–¥25 纯专线四家横评", path: "blog/24-25-yuan-iplc-tier-comparison/index.html" },
      { label: "Discord 与 Midjourney 生图代理优化", path: "blog/midjourney-discord-proxy/index.html" },
    ],
  },
  flashleap: {
    slug: "flashleap",
    editorialOverview: [
      "闪跃 FlashLeap 同样主打“纯 IPLC 专线骨干”路线，拒绝混杂普通公网直连节点。在定价策略上与隐形人一样卡位 ¥24/月起，但起步月度流量给到了 150GB（折算每 GB 约 ¥0.160），进阶版 ¥46/月提供 360GB 流量（折算约 ¥0.128/GB），并支持专属优惠码 <code>shanyue</code>。",
      "地区覆盖上，闪跃 FlashLeap 除了常规香港、台湾、日本、新加坡、美国外，还专门配备了<strong>韩国首尔</strong>节点。这使其对于韩服外服游戏玩家、韩区影音爱好者以及华北/东北就近低延迟接入用户具备独特的吸引力。",
      "协议方面采用成熟的 Trojan 与 Shadowsocks 组合，重点面向低延迟稳定需求。客观不足在于本站尚未对其宣称的游戏联机实际 Ping 值做实测，且在促销季热门节点偶有抢购紧张情况，建议玩家先以 ¥24 入门版月付在晚高峰实际进游戏或流媒体测一测路由表现。",
    ],
    planDeepDive: [
      "<strong>纯专线入门版（¥24/月 · 150GB · 4 台并发 · 500 Mbps 参考）：</strong>150GB/月在同价位（¥24–¥25）纯专线阵营中容量充足，结合优惠码 <code>shanyue</code> 性价比不错。",
      "<strong>纯专线进阶版（¥46/月 · 360GB · 6 台并发 · 1000 Mbps 参考）：</strong>相比同价位其他旗舰档（多为 ¥48/350GB），闪跃进阶版价格低 2 元且多出 10GB 流量，支持 6 台并发和千兆端口参考。",
      "<strong>对比注意：</strong>如果你的设备数多于 4 台或需要英国节点及 Hysteria 2 协议，请同时对比 ¥24 起步的隐形人；如果就是看重日韩美低延迟纯 IPLC，闪跃更聚焦。",
    ],
    networkAndProtocolAnalysis: [
      "闪跃 FlashLeap 选择 <strong>Trojan + Shadowsocks</strong>，在面对 IPLC 专线透传时延迟开销最小，同时也完美适配 OpenWrt 软路由、Steam 商店分流与主流桌面客户端。",
      "对于注重游戏联机或实时语音的读者，电脑端请务必配合 Clash Verge Rev 的 TUN 虚拟网卡模式，避免传统 HTTP 系统代理漏掉游戏客户端 UDP 数据包。",
    ],
    regionStrategy: [
      "<strong>东亚电竞与影音三角（港/日/韩/台）：</strong>香港、日本与韩国构成低延迟核心圈，分别对应港服/日服/韩服联机与地区限免资源；新加坡与美国节点负责全量 AI 服务与美区流媒体。",
    ],
    backupAndPairing: [
      "纯 IPLC 专线品牌非常适合做日常高要求主力；若经常有大文件下载需求，可搭配一个平价大流量或飞V 不限时包分担流量消耗。",
    ],
    recommendedClients: [
      { platform: "Windows", client: "Clash Verge Rev (开启 TUN)", note: "联机与桌面客户端需开启虚拟网卡模式", guidePath: "guides/clash-tun-mode/index.html" },
      { platform: "iOS", client: "Shadowrocket（小火箭）", note: "移动端流畅切区", guidePath: "guides/ios/index.html" },
      { platform: "Steam/PC", client: "Clash TUN + 分流规则", note: "解决商店 105 错误并分流下载 CDN", guidePath: "guides/steam-gaming-proxy/index.html" },
      { platform: "OpenWrt", client: "OpenClash / PassWall", note: "配合旁路由可服务主机游戏机", guidePath: "guides/openwrt-openclash/index.html" },
    ],
    brandFaq: [
      { q: "闪跃 FlashLeap 的优惠码 shanyue 怎么使用？", a: "在官方选购套餐结算页面输入 shanyue 并应用校验，具体折扣以实时界面为准。" },
      { q: "闪跃支持韩国节点吗？适合玩外服游戏吗？", a: "公开资料列出闪跃覆盖香港、台湾、日本、新加坡、美国与韩国 6 区并主打纯 IPLC 低延迟。由于各地宽带到国内入口延迟不同，本站未做联机实测，建议月付自测。" },
      { q: "4 台设备够用吗？超过怎么办？", a: "入门版支持 4 台设备并发；如果家里移动设备与电脑同时在不同网络在线超过 4 台，建议升级至支持 6 台并发的 ¥46 纯专线进阶版。" },
      { q: "支持 Netflix 4K 和 ChatGPT 吗？", a: "参考资料提及支持 Netflix 4K、Disney+、ChatGPT、Claude 与 Gemini，使用时请注意把 AI 流量固定在日/新/美节点。" },
    ],
    relatedArticles: [
      { label: "闪跃 FlashLeap vs 隐形人对比", path: "blog/yinxingren-vs-flashleap/index.html" },
      { label: "韩国节点适用人群与用途", path: "blog/korea-nodes-guide/index.html" },
      { label: "Steam 商店代理分流教程", path: "guides/steam-gaming-proxy/index.html" },
    ],
  },
  firefly: {
    slug: "firefly",
    editorialOverview: [
      "萤火虫（Firefly）定位为亲民轻量型加速机场，主打“优质优化线路 + VLESS/Shadowsocks 协议”。阅读其套餐信息时最需要看清计费周期：参考宣传中的“¥8/月（60GB）”为<strong>特惠年付折算价格</strong>（参考年付约 ¥96/年，限 3 台设备）；而纯按月付款的门槛是<strong>标准月付版 ¥16/月（160GB 流量 · 5 台设备并发）</strong>。",
      "从单月实用角度来看，萤火虫的 ¥16 标准月付版（约 ¥0.100/GB，5 台设备并发、600 Mbps 参考带宽）反而比年付小包更有吸引力：不仅流量多了整整 100GB，设备并发也放宽至 5 台，且单月试错仅需 16 元，无需提前绑定一年。",
      "它比较适合对昂贵纯专线没有刚需、日常主要用于 Google Scholar 文献检索、ChatGPT/Gemini 辅助办公、常规高清视频浏览的学生党与轻中度用户。同时支持专属优惠码 <code>firefly</code>。",
    ],
    planDeepDive: [
      "<strong>标准月付版（¥16/月 · 160GB · 5 台并发 · 600 Mbps 参考）：</strong>推荐首次尝试首选。5 台设备并发在 ¥16 价位段相当慷慨，160GB 也足够日常办公与适度追剧。",
      "<strong>特惠年付折算档（约 ¥8/月 · 60GB/月 · 3 台并发 · 300 Mbps 参考）：</strong>仅适合已经通过月付验证满意、且每月流量极少（<50GB）的轻度科研/文字用户作长期备份，新手切忌未经试用直接拍年付。",
      "<strong>对比参考：</strong>相比同在 ¥16 月付档的飞猫云（350GB），萤火虫流量少一些但支持现代 VLESS 协议；相比飞V（¥4.9/100GB），萤火虫设备并发更高且带宽参考更宽裕。",
    ],
    networkAndProtocolAnalysis: [
      "萤火虫支持 <strong>VLESS</strong> 与 <strong>Shadowsocks</strong>。VLESS 协议在优质优化直连/中转混合线路中具有较低的握手特征和良好的吞吐表现，搭配新版 Clash Verge Rev、v2rayN、Shadowrocket 或 NekoBox 均可流畅运行。",
      "由于其并非全物理 IPLC 专线架构，受本地宽带运营商（电信/联通/移动）晚高峰路由波动的影响会比高价纯专线更明显，因此月付试用期间建议重点在晚 8 点至 11 点观察连接表现。",
    ],
    regionStrategy: [
      "<strong>五大常用地区覆盖：</strong>包含香港、台湾、日本、新加坡与美国。文献检索与 GitHub 可选港/台/日；使用 ChatGPT 与 Gemini 时请固定选择日本、新加坡或美国。",
    ],
    backupAndPairing: [
      "预算有限的学生党可以用萤火虫标准月付版作日常学习主力，若对重要考试/论文答辩期间防断连有更高要求，可加备一份飞V ¥29 不限时包保底。",
    ],
    recommendedClients: [
      { platform: "Windows", client: "Clash Verge Rev / v2rayN", note: "完整支持 VLESS 节点解析", guidePath: "guides/windows/index.html" },
      { platform: "Android", client: "v2rayNG / NekoBox", note: "VLESS 轻量高兼容", guidePath: "guides/android-nekobox/index.html" },
      { platform: "iOS", client: "Shadowrocket（小火箭）", note: "选规则分流模式省电省流量", guidePath: "guides/ios/index.html" },
      { platform: "全平台", client: "Hiddify / Karing", note: "新手极简向导即可上手", guidePath: "guides/windows-hiddify/index.html" },
    ],
    brandFaq: [
      { q: "萤火虫 ¥8/月 可以只买一个月吗？", a: "注意区分：¥8/月 是特惠年付档的月均折算参考价（60GB/月）；如果只想买一个月体验，标准月付版是 ¥16/月（160GB/月、5 台设备）。" },
      { q: "优惠码 firefly 怎么填？", a: "注册登录官方选购页面后，在订单结算页优惠码框输入 firefly 验证生效即可。" },
      { q: "萤火虫 60GB 年付档够看视频吗？", a: "60GB/月主要适合网页浏览、查科研文献与文本类 AI 对话；若每天看高清视频，建议直接选 ¥16/月 160GB 标准月付版或更高流量机场。" },
      { q: "需要升级客户端才能用 VLESS 吗？", a: "是的，请确保使用 Clash Verge Rev、最新版 v2rayN、Shadowrocket 或 NekoBox，不要使用早已停更多年的老版客户端。" },
    ],
    relatedArticles: [
      { label: "萤火虫 vs 飞V 轻度用户对比", path: "blog/firefly-vs-feiv/index.html" },
      { label: "年付折算 ¥7–¥8/月注意事项", path: "blog/annual-discount-vs-monthly-trial/index.html" },
      { label: "高校科研与论文检索机场指南", path: "blog/academic-research-scholar-proxy/index.html" },
    ],
  },
};
