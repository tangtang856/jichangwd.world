import { rel } from "../templates/layout.js";
import type { ArticleDefinition } from "./content-and-trust.js";

export const EXTRA_GUIDES: ArticleDefinition[] = [
  {
    section: "guides",
    slug: "linux-clash-verge",
    category: "桌面端教程",
    title: "Linux (Ubuntu/Debian/Arch) 安装配置 Clash Verge Rev 与系统代理教程 - 机场维度",
    description: "详述在 Ubuntu、Debian 与 Arch Linux 桌面环境下安装 Clash Verge Rev、配置系统代理及 TUN 权限步骤。",
    h1: "Linux 安装配置 Clash Verge Rev 完整教程",
    lead: "Linux 桌面用户推荐安装 Clash Verge Rev 的 .deb 或 AppImage 包，配合系统代理或授权 Mihomo 内核权限开启 TUN 模式。",
    keywords: "Linux 机场教程 Ubuntu Clash Verge Rev 系统代理",
    toc: [
      { id: "install", label: "一、安装包选择与安装命令" },
      { id: "import", label: "二、导入机场订阅与开启代理" },
      { id: "tun", label: "三、Linux 开启 TUN 模式权限处理" },
    ],
    related: [
      { label: "Windows 客户端教程", path: "guides/windows/index.html" },
      { label: "Docker 配置镜像代理教程", path: "guides/docker-proxy/index.html" },
      { label: "终端 Git/NPM 代理配置", path: "guides/terminal-git-proxy/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="install">一、安装包选择与安装命令</h2>
<p>前往 GitHub <code>clash-verge-rev/clash-verge-rev</code> Releases 页面下载对应发行版安装包：Ubuntu/Debian 选择 <code>amd64.deb</code>，通用发行版可选 <code>.AppImage</code>，Arch 用户可通过 AUR 安装。</p>
<pre>sudo apt install ./Clash.Verge_*_amd64.deb</pre>
<h2 id="import">二、导入机场订阅与开启代理</h2>
<ol>
  <li>启动后进入左侧 <strong>订阅（Profiles）</strong>，粘贴机场订阅 URL 并点击导入。</li>
  <li>选中订阅卡片，在 <strong>代理</strong> 页面选定低延迟节点（确保模式为 Rule）。</li>
  <li>在主页开启 <strong>系统代理</strong>，GNOME/KDE 桌面环境下的浏览器即可立即走规则分流。</li>
</ol>
<h2 id="tun">三、Linux 开启 TUN 模式权限处理</h2>
<p>Linux 终端命令行默认不总是读取桌面系统代理。在设置中启用 <strong>服务模式（Service Mode）</strong> 并开启 TUN 模式，或者在 <code>~/.bashrc</code> / <code>~/.zshrc</code> 配置代理端口导出。详见 <a href="${rel(fp, "guides/terminal-git-proxy/index.html")}">终端命令行代理设置指南</a>。</p>`,
  },
  {
    section: "guides",
    slug: "linux-sing-box",
    category: "桌面端教程",
    title: "Linux 服务器与桌面端命令行运行 sing-box 核心配置教程 - 机场维度",
    description: "介绍如何在无图形界面的 Linux VPS 或开发机上安装 sing-box 并通过 systemd 守护运行。",
    h1: "Linux 命令行运行 sing-box 核心教程",
    lead: "无图形界面的开发机或服务器推荐使用 sing-box 官方二进制配合 systemd 托管，资源占用极低且原生支持 VLESS、Trojan、SS 与 Hysteria 2。",
    keywords: "Linux sing-box 教程 命令行代理 systemd",
    toc: [
      { id: "install", label: "一、安装 sing-box 官方二进制" },
      { id: "config", label: "二、校验配置与启动服务" },
      { id: "verify", label: "三、测试端口连通性" },
    ],
    related: [
      { label: "Linux Clash Verge 桌面教程", path: "guides/linux-clash-verge/index.html" },
      { label: "Docker 镜像拉取代理教程", path: "guides/docker-proxy/index.html" },
      { label: "Mihomo 与 sing-box 内核对比", path: "blog/mihomo-vs-singbox-core/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="install">一、安装 sing-box 官方二进制</h2>
<p>Debian/Ubuntu 与 RHEL 系发行版可从 SagerNet 官方仓库下载对应的 <code>.deb</code> 或 <code>.rpm</code> 包安装，内置 standard systemd unit。</p>
<pre>sudo dpkg -i sing-box_*_linux_amd64.deb</pre>
<h2 id="config">二、校验配置与启动服务</h2>
<p>将适配好的 <code>config.json</code> 写入 <code>/etc/sing-box/config.json</code>，切勿直接将未转换的 Clash YAML 放入 sing-box。</p>
<pre>sudo sing-box check -c /etc/sing-box/config.json
sudo systemctl enable --now sing-box</pre>
<h2 id="verify">三、测试端口连通性</h2>
<p>服务启动后，可用 <code>curl -x http://127.0.0.1:7890 -I https://www.google.com</code> 验证出站是否成功。更多内核选型对比可参考 <a href="${rel(fp, "blog/mihomo-vs-singbox-core/index.html")}">Mihomo 与 sing-box 对比文章</a>。</p>`,
  },
  {
    section: "guides",
    slug: "ios-stash",
    category: "移动端教程",
    title: "iOS 端 Stash（Clash 规则内核）订阅导入与覆写配置教程 - 机场维度",
    description: "讲解苹果手机端 Stash 客户端如何直接导入 Clash 格式订阅、开启自动覆写与配置分流策略。",
    h1: "iOS Stash 客户端订阅导入与覆写教程",
    lead: "Stash 是 iOS 生态中兼容 Clash YAML 配置最完整的付费工具，适合电脑端习惯 Clash 规则、希望手机端无缝同步覆写规则的用户。",
    keywords: "Stash 教程 iOS Clash 客户端 覆写配置",
    toc: [
      { id: "import", label: "一、从 URL 下载机场配置" },
      { id: "override", label: "二、配置本地或远程覆写规则" },
      { id: "launch", label: "三、启动代理与规则检查" },
    ],
    related: [
      { label: "iOS 小火箭教程", path: "guides/ios/index.html" },
      { label: "Shadowrocket 与 Stash 对比", path: "blog/shadowrocket-vs-stash-vs-quantumultx/index.html" },
      { label: "Apple TV 代理配置教程", path: "guides/apple-tv-proxy/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="import">一、从 URL 下载机场配置</h2>
<ol>
  <li>使用非大陆区 Apple ID 在 App Store 下载正版 Stash。</li>
  <li>打开 Stash 进入“设置 → 配置文件”，点击 <strong>从 URL 下载</strong>。</li>
  <li>粘贴机场后台提供的 Clash 订阅链接，保存并点击激活该配置文件。</li>
</ol>
<h2 id="override">二、配置本地或远程覆写规则</h2>
<p>Stash 支持 YAML Override（覆写）功能。你可以在不修改机场原订阅的前提下，叠加自定义的 AI 域名分流或直连白名单规则，每次机场更新订阅后覆写依然自动生效。</p>
<h2 id="launch">三、启动代理与规则检查</h2>
<p>返回首页点击中央连接按钮，首次启动确认添加系统 VPN 权限。如果还不清楚小火箭、Stash 与 Quantumult X 的定位差异，可阅读 <a href="${rel(fp, "blog/shadowrocket-vs-stash-vs-quantumultx/index.html")}">iOS 三大代理客户端对比</a>。</p>`,
  },
  {
    section: "guides",
    slug: "ios-quantumult-x",
    category: "移动端教程",
    title: "iOS 端 Quantumult X（圈 X）分流规则与节点订阅导入教程 - 机场维度",
    description: "一步步教你在 iPhone 上设置 Quantumult X（圈 X）节点资源、分流规则列表与策略组切换。",
    h1: "iOS Quantumult X（圈 X）订阅与分流教程",
    lead: "Quantumult X（俗称圈 X）以高度可定制的分流规则、网络调试与策略图标著称，上手门槛略高于小火箭，适合喜欢精细化控制流量的 iOS 用户。",
    keywords: "Quantumult X 教程 圈X 订阅导入 分流规则",
    toc: [
      { id: "node", label: "一、导入节点订阅资源" },
      { id: "policy", label: "二、设置分流策略与默认模式" },
      { id: "tips", label: "三、日常使用注意事项" },
    ],
    related: [
      { label: "iOS 小火箭 Shadowrocket 教程", path: "guides/ios/index.html" },
      { label: "iOS Loon 客户端教程", path: "guides/ios-loon/index.html" },
      { label: "传输协议兼容性解析", path: "glossary/protocols-ss-trojan-vless/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="node">一、导入节点订阅资源</h2>
<ol>
  <li>点击底部风车图标进入设置页面，找到 <strong>节点 → 引用（订阅）</strong>。</li>
  <li>点击右上角加号，粘贴机场提供给 Quantumult X 的专用订阅地址并填写标签。</li>
  <li>开启“自动更新”开关，返回设置页查看节点数量是否正常拉取。</li>
</ol>
<h2 id="policy">二、设置分流策略与默认模式</h2>
<p>在“分流 → 引用”中可引入社区维护的大陆直连与海外分流规则；长按主界面风车开关可快速在“全部直连 / 规则分流 / 全部代理”之间切换，日常务必保持在<strong>规则分流</strong>状态。</p>
<h2 id="tips">三、日常使用注意事项</h2>
<p>注意核对机场是否提供 VLESS 等新协议的圈 X 兼容格式；部分仅提供 Mihomo/Xray 新协议的机场更适合配合 <a href="${rel(fp, "guides/ios/index.html")}">Shadowrocket</a> 或 <a href="${rel(fp, "guides/ios-stash/index.html")}">Stash</a>。</p>`,
  },
  {
    section: "guides",
    slug: "ios-loon",
    category: "移动端教程",
    title: "iOS 端 Loon 客户端订阅配置、策略组与重写入门教程 - 机场维度",
    description: "介绍 iOS 端 Loon 网络工具的订阅添加、分流规则引入及基础插件配置流程。",
    h1: "iOS Loon 客户端订阅配置入门教程",
    lead: "Loon 界面清晰、运行轻量且插件生态丰富，导入机场订阅后只需几步即可实现国内外智能分流与节点测速切换。",
    keywords: "Loon 教程 iOS 代理订阅 策略组配置",
    toc: [
      { id: "sub", label: "一、添加机场节点订阅" },
      { id: "rules", label: "二、配置分流与策略组" },
      { id: "connect", label: "三、开启代理与测速选择" },
    ],
    related: [
      { label: "iOS 小火箭教程", path: "guides/ios/index.html" },
      { label: "iOS Surge 5 教程", path: "guides/ios-surge/index.html" },
      { label: "AI 专用节点选择专题", path: "recommend/ai/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="sub">一、添加机场节点订阅</h2>
<ol>
  <li>打开 Loon，切换到底部“配置”栏，点击 <strong>订阅节点 → 添加订阅</strong>。</li>
  <li>填入订阅名称与机场订阅链接，点击确定后手动下拉刷新同步节点列表。</li>
</ol>
<h2 id="rules">二、配置分流与策略组</h2>
<p>在“策略组”中创建常用分组（如香港、日本、AI 专用分组），并将对应的订阅节点筛选加入；随后在“分流规则”中添加国内直连列表与海外代理列表。</p>
<h2 id="connect">三、开启代理与测速选择</h2>
<p>在主面板将运行模式选为“规则分流”，点击右上角连接开关。若需要针对 ChatGPT/Claude 单独指定落地地区，建议参考 <a href="${rel(fp, "recommend/ai/index.html")}">AI 服务节点推荐专题</a>。</p>`,
  },
  {
    section: "guides",
    slug: "ios-surge",
    category: "移动端教程",
    title: "iOS 与 macOS 端 Surge 5 导入机场托管配置与模块使用教程 - 机场维度",
    description: "讲解 Surge 客户端如何导入机场托管配置或节点策略组，以及如何通过模块化配置避免规则混乱。",
    h1: "Surge 5 导入机场配置与模块使用教程",
    lead: "Surge 定位于专业级网络调试与代理工具，在 iOS 与 macOS 间可借助 iCloud 同步配置文件，支持机场托管配置或本地策略引用。",
    keywords: "Surge 教程 iOS macOS 托管配置 模块",
    toc: [
      { id: "managed", label: "一、导入托管配置或独立策略" },
      { id: "module", label: "二、加载功能模块（Module）" },
      { id: "sync", label: "三、多苹果设备配置同步" },
    ],
    related: [
      { label: "macOS 客户端配置教程", path: "guides/macos/index.html" },
      { label: "Apple TV 代理配置教程", path: "guides/apple-tv-proxy/index.html" },
      { label: "订阅链接安全注意事项", path: "glossary/subscription-link/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="managed">一、导入托管配置或独立策略</h2>
<p>打开 Surge，点击配置文件管理中的“从 URL 下载配置”，粘贴机场提供的 Surge 托管链接。如机场仅提供通用节点链接，可先创建基础本地配置，再在 <code>[Proxy Group]</code> 中使用 <code>policy-path=</code> 引用订阅节点列表。</p>
<h2 id="module">二、加载功能模块（Module）</h2>
<p>Surge 通过 <code>.sgmodule</code> 模块按需扩展功能，无需直接改动机场托管文件，这样在机场更新托管配置时个人微调不会丢失。</p>
<h2 id="sync">三、多苹果设备配置同步</h2>
<p>开启 Surge 的 iCloud Drive 同步后，Mac 上调整好的策略组可即时同步至 iPhone 和 Apple TV。配置前请牢记 <a href="${rel(fp, "glossary/subscription-link/index.html")}">保护订阅链接安全</a>，切勿公开分享配置文件。</p>`,
  },
  {
    section: "guides",
    slug: "android-v2rayng",
    category: "移动端教程",
    title: "Android 端 v2rayNG 详细配置：路由分流、绕过局域网与中国大陆教程 - 机场维度",
    description: "安卓手机 v2rayNG 客户端深度配置教程：从订阅更新到设置“绕过局域网及中国大陆地址”防止国内 App 变慢。",
    h1: "Android v2rayNG 订阅与国内直连分流教程",
    lead: "v2rayNG 默认可能不开启大陆分流，导致微信和国内视频走代理消耗流量；安装后务必在路由设置中启用“绕过局域网及中国大陆地址”。",
    keywords: "v2rayNG 教程 安卓分流 绕过中国大陆",
    toc: [
      { id: "sub", label: "一、导入并更新机场订阅" },
      { id: "route", label: "二、开启中国大陆直连分流" },
      { id: "mux", label: "三、协议与连接稳定性设置" },
    ],
    related: [
      { label: "Android 客户端综合教程", path: "guides/android/index.html" },
      { label: "Android NekoBox 教程", path: "guides/android-nekobox/index.html" },
      { label: "节点倍率与流量计算", path: "glossary/traffic-multiplier/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="sub">一、导入并更新机场订阅</h2>
<ol>
  <li>从 GitHub <code>2dust/v2rayNG</code> Releases 下载最新版 APK。</li>
  <li>点击左上角菜单进入“订阅分组设置”，右上角加号填入备注与机场订阅地址。</li>
  <li>返回主界面点击右上角三点菜单，选择“更新订阅”。</li>
</ol>
<h2 id="route">二、开启中国大陆直连分流</h2>
<p>进入左上角“设置 → 路由设置 → 预定义规则”，选择 <strong>绕过局域网及中国大陆地址（Bypass LAN and Mainland）</strong>。这样能避免国内 App 走境外节点导致卡顿或额外扣减套餐流量。</p>
<h2 id="mux">三、协议与连接稳定性设置</h2>
<p>建议在设置中开启“允许来自局域网的连接”（如需分享代理给同 Wi-Fi 设备）以及保持“启用分片”为默认关闭状态除非特定环境需要。更多省电及后台保活操作见 <a href="${rel(fp, "guides/android/index.html")}">Android 教程主页</a>。</p>`,
  },
  {
    section: "guides",
    slug: "android-nekobox",
    category: "移动端教程",
    title: "Android 端 NekoBox (sing-box 内核) 导入订阅与 Hysteria 2 调优教程 - 机场维度",
    description: "介绍安卓端 NekoBox 客户端的订阅拉取、sing-box 内核优势以及 Hysteria 2 / VLESS Reality 连接优化。",
    h1: "Android NekoBox 客户端使用与协议调优教程",
    lead: "NekoBox 基于 sing-box 核心，对 Hysteria 2、TUIC 和 VLESS Reality 等新一代协议支持极为及时，适合搭配支持新协议的机场使用。",
    keywords: "NekoBox 教程 sing-box 安卓 Hysteria 2",
    toc: [
      { id: "add", label: "一、建立订阅分组并同步节点" },
      { id: "route", label: "二、开启绕过大陆路由与 TUN" },
      { id: "hy2", label: "三、Hysteria 2 弱网调优建议" },
    ],
    related: [
      { label: "Android v2rayNG 教程", path: "guides/android-v2rayng/index.html" },
      { label: "Hysteria 2 UDP QoS 解析", path: "blog/hysteria2-udp-qos-explained/index.html" },
      { label: "Windows Nekoray 教程", path: "guides/windows-nekoray/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="add">一、建立订阅分组并同步节点</h2>
<ol>
  <li>安装 NekoBox for Android 后，点击左上角菜单进入 <strong>分组（Groups）</strong>。</li>
  <li>右上角添加新分组，类型设为“订阅”，粘贴机场订阅 URL 并勾选“自动更新”。</li>
  <li>点击“更新”图标拉取全量节点列表。</li>
</ol>
<h2 id="route">二、开启绕过大陆路由与 TUN</h2>
<p>进入“路由设置”确认已勾选绕过中国大陆 IP 与域名；NekoBox 默认以 Android VPN（TUN）接口运行，可以接管绝大多数 App 流量。</p>
<h2 id="hy2">三、Hysteria 2 弱网调优建议</h2>
<p>若所选机场包含 Hysteria 2 节点且在移动 4G/5G 下出现偶发断流，可参考 <a href="${rel(fp, "blog/hysteria2-udp-qos-explained/index.html")}">运营商 UDP QoS 限速解析</a> 切换至 Trojan 或 VLESS TCP 节点对比测试。</p>`,
  },
  {
    section: "guides",
    slug: "android-flclash",
    category: "移动端教程",
    title: "Android 与多平台 FlClash（Flutter 版 Clash Meta）配置与 WebDAV 同步教程 - 机场维度",
    description: "讲解跨平台客户端 FlClash 的界面结构、订阅导入方法与通过 WebDAV 同步多端配置文件的操作步骤。",
    h1: "FlClash 多端配置与 WebDAV 同步教程",
    lead: "FlClash 基于 Flutter 与 Clash Meta 内核打造，在 Android、Windows 与 macOS 上拥有统一简洁的界面，并内置 WebDAV 备份同步能力。",
    keywords: "FlClash 教程 Clash Meta WebDAV 同步",
    toc: [
      { id: "import", label: "一、导入订阅配置文件" },
      { id: "proxy", label: "二、节点选择与分流模式" },
      { id: "sync", label: "三、WebDAV 跨设备配置同步" },
    ],
    related: [
      { label: "Android 综合教程", path: "guides/android/index.html" },
      { label: "多设备配置同步思路", path: "blog/multi-device-sync-profiles/index.html" },
      { label: "低预算性价比专题", path: "recommend/budget/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="import">一、导入订阅配置文件</h2>
<p>打开 FlClash 后进入 <strong>配置（Profiles）</strong> 页面，点击右下角“+”选择“从 URL 导入”，粘贴机场订阅地址保存并勾选生效。</p>
<h2 id="proxy">二、节点选择与分流模式</h2>
<p>在“代理”面板选择出站策略组及节点，确保右上角或设置中运行模式处于 <strong>Rule（规则）</strong>；点击主面板启动开关并授予系统 VPN 权限即可联网。</p>
<h2 id="sync">三、WebDAV 跨设备配置同步</h2>
<p>在“工具 → 备份与恢复”中填入坚果云等支持 WebDAV 的存储地址、账号与应用密码，即可把整理好的偏好设置同步到另一台手机或电脑。更多多端管理技巧见 <a href="${rel(fp, "blog/multi-device-sync-profiles/index.html")}">多设备配置同步指南</a>。</p>`,
  },
  {
    section: "guides",
    slug: "windows-nekoray",
    category: "桌面端教程",
    title: "Windows 端 Nekoray / Nekobox 桌面版 VLESS Reality 与多内核配置教程 - 机场维度",
    description: "Windows 桌面版 Nekoray（Nekobox）使用指南：涵盖核心切换、订阅分组添加、系统代理与 Tun 模式配置。",
    h1: "Windows Nekoray / Nekobox 使用教程",
    lead: "Nekoray / Nekobox 桌面版同时整合了 sing-box 与 Xray 核心，界面直观、占内存小，特别适合需要兼顾 VLESS Reality、Trojan 与 Hysteria 2 的 Windows 用户。",
    keywords: "Nekoray 教程 Nekobox Windows VLESS Reality",
    toc: [
      { id: "setup", label: "一、解压与核心检查" },
      { id: "sub", label: "二、添加机场订阅分组" },
      { id: "mode", label: "三、系统代理与 Tun 模式开关" },
    ],
    related: [
      { label: "Windows Clash Verge & v2rayN 教程", path: "guides/windows/index.html" },
      { label: "VLESS Reality 与 Trojan 对比", path: "blog/vless-reality-vs-trojan/index.html" },
      { label: "Windows Karing 教程", path: "guides/windows-karing/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="setup">一、解压与核心检查</h2>
<p>将压缩包解压至非中文路径文件夹（建议不要放在桌面），右键以普通权限运行主程序；若需开启全局虚拟网卡 Tun 模式，则需右键“以管理员身份运行”。</p>
<h2 id="sub">二、添加机场订阅分组</h2>
<ol>
  <li>点击顶部菜单 <strong>首选项 → 分组</strong>，点击“新建分组”。</li>
  <li>类型选择“订阅”，粘贴机场订阅链接确定；随后右键分组点击“更新订阅”。</li>
</ol>
<h2 id="mode">三、系统代理与 Tun 模式开关</h2>
<p>双击选中某个节点，在软件顶部勾选 <strong>系统代理</strong> 即可让浏览器联网；对于不支持系统代理的游戏或终端软件，勾选 <strong>Tun 模式</strong>。关于客户端差异可查阅 <a href="${rel(fp, "guides/windows/index.html")}">Windows 综合教程</a>。</p>`,
  },
  {
    section: "guides",
    slug: "windows-karing",
    category: "桌面端教程",
    title: "Windows / 全平台 Karing 客户端（sing-box 内核）新手向配置教程 - 机场维度",
    description: "面向零基础用户的全平台 Karing 客户端教程：安装向导、机场订阅导入、自动选线与地区分流设置。",
    h1: "全平台 Karing 客户端新手配置教程",
    lead: "Karing 是一款内置 sing-box 内核的跨平台开源工具，提供接近商业软件的新手引导界面，支持 Clash、V2Ray、Shadowrocket 等多种订阅格式混用。",
    keywords: "Karing 教程 sing-box 客户端 新手梯子教程",
    toc: [
      { id: "wizard", label: "一、首次启动新手向导" },
      { id: "import", label: "二、导入机场订阅与分流设置" },
      { id: "connect", label: "三、一键连接与节点切换" },
    ],
    related: [
      { label: "Karing 与 Hiddify 对比分析", path: "blog/karing-vs-hiddify/index.html" },
      { label: "新手入门机场推荐", path: "recommend/beginner/index.html" },
      { label: "Hiddify 客户端教程", path: "guides/windows-hiddify/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="wizard">一、首次启动新手向导</h2>
<p>Karing 支持 Windows、macOS、iOS 与 Android。首次打开软件时，按照向导选择语言为简体中文、地区选择“中国大陆（CN）”，软件会自动预设大陆直连规则。</p>
<h2 id="import">二、导入机场订阅与分流设置</h2>
<ol>
  <li>在主界面点击 <strong>添加配置</strong> → 选择 <strong>从剪贴板导入 / URL 导入</strong>。</li>
  <li>粘贴机场订阅 URL 后等待解析完成，无需手动转换格式。</li>
</ol>
<h2 id="connect">三、一键连接与节点切换</h2>
<p>返回主页点击中央大开关即可开启分流；点击当前节点卡片可切换到指定国家（如日本、新加坡或美国）。完整对比可参考 <a href="${rel(fp, "blog/karing-vs-hiddify/index.html")}">Karing 与 Hiddify 对比</a>。</p>`,
  },
  {
    section: "guides",
    slug: "windows-hiddify",
    category: "桌面端教程",
    title: "Windows / Android 开源客户端 Hiddify 订阅导入与极简分流教程 - 机场维度",
    description: "介绍跨平台开源软件 Hiddify（Hiddify Next）的安装、订阅导入与区域自动分流设置。",
    h1: "Hiddify 客户端安装与极简配置教程",
    lead: "Hiddify 界面极简且完全开源，基于 sing-box 内核，支持导入 Clash、V2Ray 等常见机场订阅并自动完成基础国内外分流。",
    keywords: "Hiddify 教程 开源梯子软件 订阅导入",
    toc: [
      { id: "region", label: "一、设置系统区域为 China" },
      { id: "sub", label: "二、添加机场配置链接" },
      { id: "mode", label: "三、系统代理与 VPN/TUN 切换" },
    ],
    related: [
      { label: "Karing 客户端教程", path: "guides/windows-karing/index.html" },
      { label: "Karing 与 Hiddify 对比", path: "blog/karing-vs-hiddify/index.html" },
      { label: "订阅导入常见报错排查", path: "guides/subscription-setup/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="region">一、设置系统区域为 China</h2>
<p>打开 Hiddify 后，先进入左侧 <strong>设置 → 配置选项 → 区域（Region）</strong>，务必将其选为 <strong>China (CN)</strong>，否则国内直连路由不会生效。</p>
<h2 id="sub">二、添加机场配置链接</h2>
<ol>
  <li>点击首页中间的 <strong>+ 新建配置文件（New Profile）</strong>。</li>
  <li>选择“从剪贴板添加”或手动粘贴机场订阅地址，待同步完成后选中该配置。</li>
</ol>
<h2 id="mode">三、系统代理与 VPN/TUN 切换</h2>
<p>Windows 端在“配置选项 → 模式”中可在“系统代理”与“VPN（TUN）”间切换，日常网页浏览选系统代理即可，全设备命令行需要选 VPN 模式。遇订阅解析报错可对照 <a href="${rel(fp, "guides/subscription-setup/index.html")}">订阅排错指南</a> 处理。</p>`,
  },
  {
    section: "guides",
    slug: "openwrt-openclash",
    category: "路由器教程",
    title: "软路由 OpenWrt 安装与配置 OpenClash（Fake-IP 与绕过大陆）教程 - 机场维度",
    description: "OpenWrt 软路由配置 OpenClash 实战教程：涵盖内核确认、订阅托管添加、Fake-IP 模式与大陆白名单优化。",
    h1: "OpenWrt 软路由 OpenClash 配置教程",
    lead: "在 OpenWrt 软路由部署 OpenClash 后，家中所有连入 Wi-Fi 的电视、游戏机与电脑无需再单独安装客户端即可统一分流。",
    keywords: "OpenWrt OpenClash 教程 软路由机场配置 Fake-IP",
    toc: [
      { id: "core", label: "一、确认内核版本（Meta 内核）" },
      { id: "sub", label: "二、添加配置文件订阅" },
      { id: "dns", label: "三、运行模式与 DNS 建议" },
    ],
    related: [
      { label: "OpenWrt PassWall 教程", path: "guides/openwrt-passwall/index.html" },
      { label: "OpenClash 与 PassWall 对比", path: "blog/openclash-vs-passwall/index.html" },
      { label: "Fake-IP 与 Redir-Host 区别", path: "blog/fake-ip-vs-redir-host/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="core">一、确认内核版本（Meta 内核）</h2>
<p>进入 OpenWrt 后台“服务 → OpenClash → 插件设置 → 版本更新”，确保已安装 <strong>Mihomo (Clash Meta) 内核</strong>，以完整兼容现代机场常见的 VLESS、Trojan 与 Hysteria 2 协议。</p>
<h2 id="sub">二、添加配置文件订阅</h2>
<ol>
  <li>进入 <strong>配置订阅 → 添加</strong>，填入名称与机场 Clash 订阅链接。</li>
  <li>勾选“自动更新”，点击“保存配置”后回到总览页面点击“更新订阅”。</li>
</ol>
<h2 id="dns">三、运行模式与 DNS 建议</h2>
<p>日常家庭网络建议选择 <strong>Fake-IP（增强）模式</strong> 并开启“仅允许常用端口流量”以减少 PT/BT 下载对机场流量的误消耗。想了解模式底层原理可阅读 <a href="${rel(fp, "blog/fake-ip-vs-redir-host/index.html")}">Fake-IP 与 Redir-Host 区别</a>。</p>`,
  },
  {
    section: "guides",
    slug: "openwrt-passwall",
    category: "路由器教程",
    title: "软路由 OpenWrt PassWall 插件导入节点订阅与分流设置教程 - 机场维度",
    description: "介绍 OpenWrt 软路由 PassWall 插件添加机场订阅、配置默认分流规则与主备节点自动切换方法。",
    h1: "OpenWrt PassWall 订阅导入与分流教程",
    lead: "相比 OpenClash，PassWall 结构更轻量、内存占用低，对配置较弱的硬路由或小内存软路由更加友好。",
    keywords: "OpenWrt PassWall 教程 软路由节点订阅",
    toc: [
      { id: "sub", label: "一、节点订阅设置与手动更新" },
      { id: "rule", label: "二、中国列表与分流规则更新" },
      { id: "switch", label: "三、主节点选定与故障切换" },
    ],
    related: [
      { label: "OpenWrt OpenClash 教程", path: "guides/openwrt-openclash/index.html" },
      { label: "OpenClash 与 PassWall 对比", path: "blog/openclash-vs-passwall/index.html" },
      { label: "软路由 vs 单机客户端对比", path: "blog/router-proxy-vs-device-proxy/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="sub">一、节点订阅设置与手动更新</h2>
<ol>
  <li>登录 OpenWrt 后台进入 <strong>服务 → PassWall → 节点订阅</strong>。</li>
  <li>点击“添加”，输入机场名称与通用订阅 URL（支持 Base64/SIP008/Trojan 等通用格式）。</li>
  <li>保存后点击“手动订阅”拉取节点。</li>
</ol>
<h2 id="rule">二、中国列表与分流规则更新</h2>
<p>在“规则更新”页点击更新 <code>chnlist</code>、<code>gfwlist</code> 与 <code>chnroute</code> 规则集，避免国内网站被误送入海外代理通道。</p>
<h2 id="switch">三、主节点选定与故障切换</h2>
<p>在基本设置中将 TCP/UDP 代理模式选为“中国列表以外（GFW/回国以外分流）”，选中稳定节点并开启“主开关”。软路由与客户端选型差异见 <a href="${rel(fp, "blog/openclash-vs-passwall/index.html")}">OpenClash 与 PassWall 对比</a>。</p>`,
  },
  {
    section: "guides",
    slug: "apple-tv-proxy",
    category: "大屏与开发教程",
    title: "Apple TV（tvOS）使用 Shadowrocket / Stash / Surge 观看流媒体配置教程 - 机场维度",
    description: "介绍在 Apple TV 4K（tvOS 17+）上直接运行代理客户端或通过局域网网关观看 Netflix 4K 与 YouTube 的完整步骤。",
    h1: "Apple TV（tvOS）机场代理与流媒体配置教程",
    lead: "升级至 tvOS 17 及以上版本的 Apple TV 可直接在应用商店安装 Shadowrocket、Stash 或 Surge，告别复杂的旁路由配置。",
    keywords: "Apple TV 代理教程 tvOS 小火箭 Stash Netflix 4K",
    toc: [
      { id: "direct", label: "一、tvOS 17+ 直接安装客户端方案" },
      { id: "gateway", label: "二、旁路由或 Mac 局域网共享方案" },
      { id: "stream", label: "三、4K 流媒体流量与地区建议" },
    ],
    related: [
      { label: "流媒体解锁机场推荐专题", path: "recommend/streaming/index.html" },
      { label: "iOS 小火箭教程", path: "guides/ios/index.html" },
      { label: "Netflix 4K 带宽与流量估算", path: "blog/netflix-4k-bandwidth-guide/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="direct">一、tvOS 17+ 直接安装客户端方案</h2>
<ol>
  <li>在 Apple TV 上登录已购入 Shadowrocket / Stash / Surge 的非大陆区 Apple ID 并下载应用。</li>
  <li>利用手机端同款 App 的“iCloud 同步”或扫码推送订阅链接到电视端（比遥控器打字快得多）。</li>
  <li>选定解锁 Netflix/Disney+ 的新加坡、日本或美国节点即可直接观影。</li>
</ol>
<h2 id="gateway">二、旁路由或 Mac 局域网共享方案</h2>
<p>如果是较老款系统或未在 tvOS 购买客户端，可在局域网内用 OpenWrt 软路由做网关，或将 Apple TV 的网关/DNS 指向同一局域网下开启了“允许局域网连接”的 Mac/Windows 主机。</p>
<h2 id="stream">三、4K 流媒体流量与地区建议</h2>
<p>电视大屏播放 4K HDR 每小时流量消耗可达 5–8GB，建议参考 <a href="${rel(fp, "recommend/streaming/index.html")}">流媒体专题</a> 挑选 200GB–500GB 大流量套餐。</p>`,
  },
  {
    section: "guides",
    slug: "terminal-git-proxy",
    category: "大屏与开发教程",
    title: "Windows/macOS 终端命令行配置 Git、NPM、Pip、Curl 代理教程 - 机场维度",
    description: "解决终端 git clone、npm install、pip 与 curl 不走系统代理的问题，提供各工具标准代理命令与取消指令。",
    h1: "终端命令行 Git / NPM / Pip / Curl 代理配置教程",
    lead: "即使开启了电脑的系统代理，Git Bash、PowerShell、macOS Zsh 往往仍走直连；你可以通过环境变量或工具自带 config 指向本地代理混合端口。",
    keywords: "Git 代理设置 终端代理 npm代理 pip代理 Clash端口",
    toc: [
      { id: "port", label: "一、先确认客户端本地混合端口" },
      { id: "env", label: "二、临时设置终端环境变量" },
      { id: "git", label: "三、为 Git 单独配置 HTTP/SOCKS5 代理" },
    ],
    related: [
      { label: "macOS 终端 brew/git 慢排查", path: "blog/macos-homebrew-git-slow/index.html" },
      { label: "Clash TUN 模式教程", path: "guides/clash-tun-mode/index.html" },
      { label: "VS Code 与 Cursor 代理教程", path: "guides/vscode-cursor-proxy/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="port">一、先确认客户端本地混合端口</h2>
<p>打开你的代理客户端主界面查看端口：Clash Verge Rev 默认混合端口一般为 <code>7897</code>（部分老版本为 <code>7890</code>），v2rayN 默认 SOCKS5 为 <code>10808</code>、HTTP 为 <code>10809</code>。</p>
<h2 id="env">二、临时设置终端环境变量</h2>
<pre># macOS / Linux (bash/zsh)
export http_proxy=http://127.0.0.1:7897 https_proxy=http://127.0.0.1:7897

# Windows PowerShell
$env:HTTP_PROXY="http://127.0.0.1:7897"; $env:HTTPS_PROXY="http://127.0.0.1:7897"</pre>
<h2 id="git">三、为 Git 单独配置 HTTP/SOCKS5 代理</h2>
<pre>git config --global http.proxy http://127.0.0.1:7897
git config --global https.proxy http://127.0.0.1:7897
# 如需取消：
git config --global --unset http.proxy
git config --global --unset https.proxy</pre>
<p>如果希望一劳永逸接管所有命令行软件而无需逐个设端口，直接开启 <a href="${rel(fp, "guides/clash-tun-mode/index.html")}">Clash TUN 虚拟网卡模式</a> 是最彻底的做法。</p>`,
  },
  {
    section: "guides",
    slug: "docker-proxy",
    category: "大屏与开发教程",
    title: "Linux Docker Engine 与 Docker Compose 配置 HTTP/HTTPS 镜像拉取代理教程 - 机场维度",
    description: "通过 systemd drop-in 为 Docker daemon 正确配置代理环境变量，解决 docker pull 超时问题。",
    h1: "Linux Docker Engine 配置拉取镜像代理教程",
    lead: "Docker 守护进程运行在系统后台，并不会自动继承当前终端用户的 http_proxy 变量，必须通过 systemd drop-in 文件为其单独注入代理配置。",
    keywords: "Docker 代理设置 docker pull 超时 systemd proxy",
    toc: [
      { id: "dropin", label: "一、创建 Docker systemd 代理配置" },
      { id: "reload", label: "二、重载配置并重启 Docker" },
      { id: "note", label: "三、容器内部网络与 NO_PROXY 注意" },
    ],
    related: [
      { label: "Linux sing-box 命令行教程", path: "guides/linux-sing-box/index.html" },
      { label: "终端 Git/NPM 代理教程", path: "guides/terminal-git-proxy/index.html" },
      { label: "AI 编程工具代理文章", path: "blog/copilot-cursor-ide-network/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="dropin">一、创建 Docker systemd 代理配置</h2>
<p>在 Linux 宿主机上创建配置目录与代理文件（假设本地代理运行在 <code>127.0.0.1:7897</code>）：</p>
<pre>sudo mkdir -p /etc/systemd/system/docker.service.d
sudo tee /etc/systemd/system/docker.service.d/http-proxy.conf &lt;&lt;EOF
[Service]
Environment="HTTP_PROXY=http://127.0.0.1:7897"
Environment="HTTPS_PROXY=http://127.0.0.1:7897"
Environment="NO_PROXY=localhost,127.0.0.1,docker-registry.local"
EOF</pre>
<h2 id="reload">二、重载配置并重启 Docker</h2>
<pre>sudo systemctl daemon-reload
sudo systemctl restart docker
sudo systemctl show --property=Environment docker</pre>
<h2 id="note">三、容器内部网络与 NO_PROXY 注意</h2>
<p>注意上述配置仅让宿主机执行 <code>docker pull</code> 时走代理，不会自动把代理暴露给容器内部应用；务必设置 <code>NO_PROXY</code> 避免本地私有仓库受影响。其它终端工具配置见 <a href="${rel(fp, "guides/terminal-git-proxy/index.html")}">终端代理指南</a>。</p>`,
  },
  {
    section: "guides",
    slug: "vscode-cursor-proxy",
    category: "大屏与开发教程",
    title: "VS Code、Cursor 与远程 SSH 插件通过本地端口稳定走代理教程 - 机场维度",
    description: "解决 VS Code 与 Cursor 登录异常、扩展市场下载慢及 AI 代码补全断连的 IDE 代理设置教程。",
    h1: "VS Code 与 Cursor IDE 本地代理配置教程",
    lead: "VS Code 和 Cursor 虽然通常会自动读取系统代理，但在严格网络环境下仍建议在 settings.json 中显式指定 http.proxy 并关闭不必要的 strictSSL 冲突检查（仅排错时）。",
    keywords: "VS Code 代理设置 Cursor 代理设置 Copilot 连接失败",
    toc: [
      { id: "ui", label: "一、在设置中指定本地 Http Proxy" },
      { id: "tun", label: "二、配合 TUN 模式解决 AI 流式补全断连" },
      { id: "node", label: "三、AI 节点地区选择建议" },
    ],
    related: [
      { label: "Copilot/Cursor 网络稳定性文章", path: "blog/copilot-cursor-ide-network/index.html" },
      { label: "AI 服务专用机场专题", path: "recommend/ai/index.html" },
      { label: "Clash TUN 模式教程", path: "guides/clash-tun-mode/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="ui">一、在设置中指定本地 Http Proxy</h2>
<ol>
  <li>按 <code>Ctrl + ,</code>（Mac 为 <code>Cmd + ,</code>）打开设置，搜索 <code>proxy</code>。</li>
  <li>在 <strong>Http: Proxy</strong> 填入 <code>http://127.0.0.1:7897</code>（以你客户端实际混合端口为准）。</li>
  <li>将 <strong>Http: Proxy Support</strong> 设为 <code>override</code> 或 <code>on</code>。</li>
</ol>
<h2 id="tun">二、配合 TUN 模式解决 AI 流式补全断连</h2>
<p>部分语言服务器（LSP）或底层扩展进程不读取 IDE 的代理配置，建议同时开启 <a href="${rel(fp, "guides/clash-tun-mode/index.html")}">TUN 模式</a> 确保全部子进程流量一致。</p>
<h2 id="node">三、AI 节点地区选择建议</h2>
<p>香港节点经常无法访问部分 AI 模型接口，请将 Cursor/OpenAI 流量分流到日本、新加坡或美国节点。详情见 <a href="${rel(fp, "blog/copilot-cursor-ide-network/index.html")}">Copilot 与 Cursor 网络排错</a>。</p>`,
  },
  {
    section: "guides",
    slug: "browser-switchyomega",
    category: "大屏与开发教程",
    title: "Chrome / Edge 搭配 SwitchyOmega / ZeroOmega 浏览器独立分流教程 - 机场维度",
    description: "不想影响电脑其他软件、只让某一个 Chrome/Edge 浏览器窗口走机场节点？使用 ZeroOmega/SwitchyOmega 轻松实现。",
    h1: "浏览器 SwitchyOmega / ZeroOmega 独立代理教程",
    lead: "如果你只想让特定浏览器访问海外网页，而不开启全局系统代理或 TUN 模式，使用 ZeroOmega（SwitchyOmega Manifest V3 维护版）是最轻量的解法。",
    keywords: "SwitchyOmega ZeroOmega 教程 浏览器独立代理",
    toc: [
      { id: "install", label: "一、安装 ZeroOmega 扩展" },
      { id: "profile", label: "二、新建情景模式指向本地客户端端口" },
      { id: "auto", label: "三、配置自动切换规则或直接接管" },
    ],
    related: [
      { label: "系统代理与 TUN 模式区别", path: "blog/tun-mode-vs-system-proxy/index.html" },
      { label: "Windows 客户端教程", path: "guides/windows/index.html" },
      { label: "WebRTC IP 泄漏防护", path: "blog/webrtc-ip-leak-prevention/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="install">一、安装 ZeroOmega 扩展</h2>
<p>在 Chrome 应用商店或 GitHub 安装支持 Manifest V3 的 <strong>Proxy SwitchyOmega 3 (ZeroOmega)</strong>，注意关闭 Clash Verge Rev 的“系统代理”开关以免双重代理干扰。</p>
<h2 id="profile">二、新建情景模式指向本地客户端端口</h2>
<ol>
  <li>打开扩展选项，新建情景模式（如命名为 <code>Airport</code>），类型选“代理服务器”。</li>
  <li>协议选 <code>HTTP</code> 或 <code>SOCKS5</code>，服务器填 <code>127.0.0.1</code>，端口填 <code>7897</code>（与你本地客户端一致），保存应用选项。</li>
</ol>
<h2 id="auto">三、配置自动切换规则或直接接管</h2>
<p>点击浏览器右上角插件图标选中 <code>Airport</code>，该浏览器就会全量通过本地客户端的 Rule 规则分流，而不干扰电脑上运行的其他游戏或下载软件。更多区别见 <a href="${rel(fp, "blog/tun-mode-vs-system-proxy/index.html")}">系统代理 vs TUN 模式</a>。</p>`,
  },
  {
    section: "guides",
    slug: "clash-tun-mode",
    category: "进阶规则与排错",
    title: "Clash Verge Rev 开启 TUN 虚拟网卡模式（解决游戏/客户端不走代理）教程 - 机场维度",
    description: "详细讲解如何在 Windows 和 macOS 上安装服务模式、开启 Clash TUN 虚拟网卡模式及排查端口占用冲突。",
    h1: "Clash Verge Rev 开启 TUN 虚拟网卡模式教程",
    lead: "系统代理只对遵循系统 HTTP 设置的浏览器生效；要让命令行、桌面游戏、UWP 应用或部分客户端自动走分流，需要开启 TUN 模式。",
    keywords: "Clash TUN模式 虚拟网卡 Service Mode 教程",
    toc: [
      { id: "service", label: "一、先安装 Service Mode 服务模式" },
      { id: "enable", label: "二、开启 TUN 模式开关" },
      { id: "conflict", label: "三、关闭系统代理避免重复与兼容提示" },
    ],
    related: [
      { label: "系统代理与 TUN 模式区别", path: "blog/tun-mode-vs-system-proxy/index.html" },
      { label: "Service Mode 安装失败排查", path: "blog/clash-verge-service-mode-fix/index.html" },
      { label: "Windows 客户端教程", path: "guides/windows/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="service">一、先安装 Service Mode 服务模式</h2>
<ol>
  <li>打开 Clash Verge Rev 进入 <strong>设置（Settings）</strong>。</li>
  <li>找到 <strong>Clash 设置 → 服务模式（Service Mode）</strong>，点击右侧管理按钮安装系统服务（Windows 弹出 UAC 授权、Mac 输入开机密码）。</li>
</ol>
<h2 id="enable">二、开启 TUN 模式开关</h2>
<p>服务状态显示“已安装并运行”后，回到主页即可顺利拨动 <strong>TUN 模式（虚拟网卡）</strong> 开关。此时系统网络适配器中会出现名为 Meta 的虚拟网卡。</p>
<h2 id="conflict">三、关闭系统代理避免重复与兼容提示</h2>
<p>开启 TUN 模式后一般可以关闭“系统代理”，且不要同时运行其他加速器的虚拟网卡。如遇安装失败可查看 <a href="${rel(fp, "blog/clash-verge-service-mode-fix/index.html")}">Service Mode 失败排查指南</a>。</p>`,
  },
  {
    section: "guides",
    slug: "clash-custom-rules",
    category: "进阶规则与排错",
    title: "Clash Mihomo 自定义分流规则：锁定 OpenAI/Claude 到指定国家策略组教程 - 机场维度",
    description: "手把手教你编写 Clash Verge Rev 全局扩展脚本，把 ChatGPT 与 Claude 域名永久锁定到日本或新加坡节点分组。",
    h1: "Clash 自定义分流规则：锁定 AI 节点分组教程",
    lead: "机场默认配置有时把 AI 域名归入“自动测速”主分组，导致 IP 在香港和日本之间乱跳触发封号风险；通过规则扩展即可彻底固定出口国家。",
    keywords: "Clash 分流规则 自定义规则 OpenAI 锁定节点",
    toc: [
      { id: "why", label: "一、为什么要单独锁定 AI 分流组" },
      { id: "rule", label: "二、常用 AI 域名规则示例" },
      { id: "persist", label: "三、如何在更新订阅后保留规则" },
    ],
    related: [
      { label: "AI 服务节点选择指南", path: "blog/ai-node-selection-guide/index.html" },
      { label: "全局扩展脚本保护规则", path: "blog/clash-override-script-guide/index.html" },
      { label: "GeoSite 与 GeoIP 规则解析", path: "blog/geosite-vs-geoip-rules/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="why">一、为什么要单独锁定 AI 分流组</h2>
<p>香港节点普遍不被 ChatGPT 和 Claude 支持。若主代理分组选中香港，而 AI 域名又没有单独分流组，打开网页就会提示地区不支持或触发风控。</p>
<h2 id="rule">二、常用 AI 域名规则示例</h2>
<p>在机场提供的策略组中查找是否已有 <code>AI</code> 或 <code>OpenAI</code> 分组，并将其手动固定为单个日本、新加坡或美国节点；若无此分组，可在扩展规则中前置加入：</p>
<pre>DOMAIN-SUFFIX,openai.com,🤖 AI服务
DOMAIN-SUFFIX,chatgpt.com,🤖 AI服务
DOMAIN-SUFFIX,anthropic.com,🤖 AI服务
DOMAIN-SUFFIX,claude.ai,🤖 AI服务</pre>
<h2 id="persist">三、如何在更新订阅后保留规则</h2>
<p>不要直接修改下载下来的临时订阅文件，而应使用 Clash Verge Rev 的“全局扩展配置 / 扩展脚本”进行前置插入。详情阅读 <a href="${rel(fp, "blog/clash-override-script-guide/index.html")}">Clash 扩展脚本指南</a>。</p>`,
  },
  {
    section: "guides",
    slug: "dns-leak-check",
    category: "进阶规则与排错",
    title: "如何检测并修复机场使用中的 DNS 泄漏与 WebRTC IP 泄漏教程 - 机场维度",
    description: "教你识别浏览器和系统是否把海外域名 DNS 请求发给了本地宽带运营商，以及如何排查 WebRTC 真实 IP 暴露。",
    h1: "DNS 泄漏与 WebRTC IP 泄漏检测修复教程",
    lead: "DNS 泄漏会导致你虽然连上了海外节点，但域名解析请求依然直接暴露给本地宽带运营商，引发网页打不开或跨区解锁失效。",
    keywords: "DNS泄漏检测 WebRTC泄漏 修复教程 机场安全",
    toc: [
      { id: "check", label: "一、如何判断是否发生 DNS 泄漏" },
      { id: "fixdns", label: "二、修复 DNS 泄漏的客户端设置" },
      { id: "webrtc", label: "三、关闭或限制浏览器 WebRTC 泄漏" },
    ],
    related: [
      { label: "什么是 DNS 污染与劫持", path: "blog/dns-pollution-hijack-guide/index.html" },
      { label: "WebRTC 泄漏防护文章", path: "blog/webrtc-ip-leak-prevention/index.html" },
      { label: "DoH/DoT 在 Clash 中的配置", path: "blog/doh-dot-doq-in-clash/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="check">一、如何判断是否发生 DNS 泄漏</h2>
<p>开启代理后访问主流 IP/DNS 检测页面（如 <code>browserleaks.com/dns</code> 或 <code>ipleak.net</code>），观察检测到的 DNS 服务器所在国家。如果只显示代理节点所在地区（或 Cloudflare/Google 公共出口），说明正常；如果列表中出现了中国大陆本地宽带运营商 DNS，即存在泄漏。</p>
<h2 id="fixdns">二、修复 DNS 泄漏的客户端设置</h2>
<ul>
  <li>使用 Clash 系客户端时优先启用 <strong>Fake-IP 模式</strong> 与内置加密 DNS（DoH/DoT）。</li>
  <li>确保浏览器内关闭了与代理冲突的“自定义安全 DNS”（部分情况下浏览器直连 DoH 会绕过客户端分流规则）。</li>
</ul>
<h2 id="webrtc">三、关闭或限制浏览器 WebRTC 泄漏</h2>
<p>在同一个检测页面查看 WebRTC 栏目，如暴露了内网或真实宽带出口，请参照 <a href="${rel(fp, "blog/webrtc-ip-leak-prevention/index.html")}">WebRTC IP 泄漏防护文章</a> 调整浏览器设置或安装限制插件。</p>`,
  },
  {
    section: "guides",
    slug: "us-apple-id-register",
    category: "移动端教程",
    title: "安全注册美区 Apple ID（用于下载 Shadowrocket 等工具）合规流程与避坑 - 机场维度",
    description: "指导 iOS 用户通过苹果官方页面自行注册属于自己的美区 Apple ID，严厉提示勿用他人共享账号登录 iCloud。",
    h1: "自建非大陆区 Apple ID 安全流程与避坑指南",
    lead: "苹果手机下载 Shadowrocket、Stash 或 Loon 必须拥有非中国大陆区 Apple ID；最安全的方式是自己用独立邮箱注册，且仅在 App Store 登录。",
    keywords: "美区Apple ID 注册教程 小火箭下载 苹果防锁机",
    toc: [
      { id: "prep", label: "一、准备全新邮箱与手机号" },
      { id: "reg", label: "二、通过官网创建并完善免税州地址" },
      { id: "safety", label: "三、铁律：只登 App Store 不登 iCloud" },
    ],
    related: [
      { label: "iOS 小火箭配置教程", path: "guides/ios/index.html" },
      { label: "美国机场节点用途解析", path: "blog/usa-nodes-guide/index.html" },
      { label: "iOS 代理软件选购对比", path: "blog/shadowrocket-vs-stash-vs-quantumultx/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="prep">一、准备全新邮箱与手机号</h2>
<p>准备一个从未绑定过任何 Apple ID 的邮箱（推荐 Gmail 或 Outlook），以及一个可正常接收短信验证码的手机号码（国内手机号在苹果官网注册同样可接收双因素认证短信）。</p>
<h2 id="reg">二、通过官网创建并完善免税州地址</h2>
<ol>
  <li>访问苹果官方账号管理页面 <code>account.apple.com</code> 点击创建。</li>
  <li>国家/地区选择“美国”，验证邮箱与手机后，进入 App Store 首次下载免费应用时按提示补充账单地址（支付方式选“无 / None”，州选择俄勒冈等免税州以节省后续充值税费）。</li>
</ol>
<h2 id="safety">三、铁律：只登 App Store 不登 iCloud</h2>
<p>切换账号下载软件时，<strong>务必只打开 App Store 右上角头像退出并登录</strong>；绝对不要在手机“系统设置”顶部的 iCloud 账户处登录陌生人账号！下载完成后参考 <a href="${rel(fp, "guides/ios/index.html")}">iOS 小火箭使用教程</a> 导入订阅。</p>`,
  },
  {
    section: "guides",
    slug: "android-tv-clash",
    category: "大屏与开发教程",
    title: "Android TV / 电视盒子安装 Clash/Karing 观看 YouTube 4K 教程 - 机场维度",
    description: "适配安卓智能电视、当贝盒子与 Shield TV 的代理客户端安装方法，解决遥控器输入订阅链接痛点。",
    h1: "Android TV 与电视盒子安装客户端教程",
    lead: "在 Android TV 上使用机场观看 YouTube 4K，推荐安装针对遥控器优化的 Clash Meta for Android 或 Karing，并通过局域网推送配置链接。",
    keywords: "Android TV 梯子 电视盒子 Clash YouTube 4K",
    toc: [
      { id: "apk", label: "一、挑选遥控器友好的客户端版本" },
      { id: "push", label: "二、手机扫码或局域网输入订阅链接" },
      { id: "play", label: "三、4K 视频流畅播放排查" },
    ],
    related: [
      { label: "Apple TV 代理教程", path: "guides/apple-tv-proxy/index.html" },
      { label: "YouTube 4K 缓冲排查", path: "blog/youtube-premium-adfree-notes/index.html" },
      { label: "流媒体解锁机场专题", path: "recommend/streaming/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="apk">一、挑选遥控器友好的客户端版本</h2>
<p>多数电视盒子芯片为 <code>armeabi-v7a</code> 或 <code>arm64-v8a</code>。建议优先选用 <strong>Karing</strong> 或支持 TV 遥控焦点移动的 Clash Meta/FlClash APK，通过 U 盘或局域网传输软件安装到电视。</p>
<h2 id="push">二、手机扫码或局域网输入订阅链接</h2>
<p>用电视遥控器逐个输入几十位长的订阅 Token 极不现实。可借助手机端远程输入法 App，或利用客户端提供的“局域网网页输入/扫码导入”功能把订阅 URL 一次性推入电视。</p>
<h2 id="play">三、4K 视频流畅播放排查</h2>
<p>电视硬件解码能力有限时，如果播放卡顿请先开启 YouTube 统计信息观察是“网速（Connection Speed）”不足还是“丢帧（Dropped Frames）”过高。详情参考 <a href="${rel(fp, "blog/youtube-premium-adfree-notes/index.html")}">YouTube 4K 缓冲排查文章</a>。</p>`,
  },
  {
    section: "guides",
    slug: "steam-gaming-proxy",
    category: "大屏与开发教程",
    title: "Windows 电脑使用代理工具加速 Steam 商店与外服游戏下载配置教程 - 机场维度",
    description: "说明如何利用 Clash TUN 模式或局部规则让 Steam 商店页面、社区与创意工坊正常加载而不误耗大额游戏下载流量。",
    h1: "Steam 商店加载与代理分流配置教程",
    lead: "Steam 商店与社区常遇到 105/118 错误，开启代理分流即可恢复；但下载几十 GB 大型游戏时，建议让游戏 CDN 下载直连或走低倍率节点以免耗尽套餐流量。",
    keywords: "Steam 代理设置 Steam 105错误 Clash分流",
    toc: [
      { id: "store", label: "一、解决 Steam 商店与社区无法加载" },
      { id: "cdn", label: "二、避免下载几十 GB 游戏耗光机场流量" },
      { id: "game", label: "三、游戏联机与专线延迟提示" },
    ],
    related: [
      { label: "Clash TUN 模式教程", path: "guides/clash-tun-mode/index.html" },
      { label: "主机 PS5/Switch 代理方案", path: "blog/gaming-console-ps5-switch-proxy/index.html" },
      { label: "低延迟专线机场推荐", path: "recommend/premium/index.html" },
    ],
    renderContent: (fp) => `
<h2 id="store">一、解决 Steam 商店与社区无法加载</h2>
<p>确保桌面代理客户端处于 <strong>规则（Rule）模式</strong>，开启系统代理或 <a href="${rel(fp, "guides/clash-tun-mode/index.html")}">TUN 模式</a>，大部分社区规则集已自动包含 <code>store.steampowered.com</code> 与 <code>steamcommunity.com</code>。</p>
<h2 id="cdn">二、避免下载几十 GB 游戏耗光机场流量</h2>
<p>在客户端规则中确认 <code>steamcontent.com</code> 或 Steam 下载域名处于 <strong>DIRECT（直连）</strong>，或者仅在浏览商店和创意工坊时开启代理，下载游戏本体前暂停代理直接走国内宽带 CDN。</p>
<h2 id="game">三、游戏联机与专线延迟提示</h2>
<p>普通机场主要面向 TCP 网页与视频，如果对竞技类外服网游延迟极其敏感，建议对比专用游戏加速工具或优先测试支持 UDP 稳定转发的 <a href="${rel(fp, "recommend/premium/index.html")}">IPLC/IEPL 纯专线品牌</a>。</p>`,
  },
];
