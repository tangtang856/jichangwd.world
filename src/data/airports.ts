export type BillingCycle = "monthly" | "quarterly" | "annual" | "one-time";

export interface Plan {
  id: string;
  name: string;
  price: number;
  currency: "CNY";
  billingCycle: BillingCycle;
  billingLabel: string;
  trafficGb: number;
  /** 节点默认/常见倍率说明，例如 1 表示 1x 无倍率，未核实时标注 */
  multiplier: number;
  multiplierNote: string;
  /** 折算月均价格（仅周期性套餐计算，不限时流量包为 null） */
  monthlyEquivalentPrice: number | null;
  /** 折算月均可用流量（GB，已按倍率折算；不限时套餐为 null） */
  monthlyEquivalentTrafficGb: number | null;
  /** 是否已核实为常规周期套餐并可参与每 GB 性价比自动计算 */
  verifiedForValueRanking: boolean;
  notes?: string;
}

export interface Airport {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;

  officialUrl?: string;
  officialUrlNote: string;
  affiliateUrl?: string;

  startingPrice?: number;
  currency?: string;
  lineType: string;

  plans: Plan[];

  protocols: string[];
  regions: string[];

  deviceLimit?: string;

  aiSupport?: string[];
  streamingSupport?: string[];

  advantages: string[];
  disadvantages: string[];
  precautions: string[];

  suitableFor: string[];

  sources: string[];
  unverifiedFields: string[];

  lastVerified?: string;

  testStatus: "tested" | "official-data" | "unverified";
  testStatusLabel: string;
  /** 基于公开可核验维度（非实测测速）的透明编辑评分，满分 100 */
  transparencyMetrics: {
    architectureScore: number; // 线路架构公开说明 (0-35)
    valueClarityScore: number; // 定价透明度与入门门槛 (0-35)
    compatibilityScore: number; // 协议与通用客户端兼容性 (0-30)
  };
}

export const SITE_CONFIG = {
  name: "机场维度",
  domain: "jichangwd.world",
  baseUrl: "https://jichangwd.world",
  lastUpdated: "2026-12-01",
  indexNowKey: "6f8c2a9d4e1b7053c8a4f9d2e6b1307a",
};

/**
 * 统一机场数据源
 * 严格遵循数据核验原则：
 * 1. 所有价格、流量、协议来自公开参考资料整理（testStatus: "official-data"）。
 * 2. 本站未进行跨运营商实时测速，不提供虚构测速数据；相关字段明确标注 "尚未核实"。
 */
export const AIRPORTS: Airport[] = [
  {
    id: "tntcloud",
    name: "TNTCloud",
    slug: "tntcloud",
    tagline: "低门槛全 IPLC 专线代表，无倍率且兼容通用客户端",
    description:
      "TNTCloud 定位轻量与中量级高性价比 IPLC 专线机场，公开资料显示其采用全 IPLC 国际专线传输并标称全节点 1x 无倍率，主打 Trojan 协议以兼顾 Clash、Shadowrocket 等通用客户端兼容性。",
    officialUrl: undefined,
    officialUrlNote: "官网域名存在动态防封更新，当前实时可用入口尚未核实",
    startingPrice: 20,
    currency: "CNY",
    lineType: "全 IPLC 专线 / 隧道优化",
    plans: [
      {
        id: "tnt-quarter-lite",
        name: "季付轻量包",
        price: 30,
        currency: "CNY",
        billingCycle: "quarterly",
        billingLabel: "季付（¥30/季）",
        trafficGb: 60,
        multiplier: 1,
        multiplierNote: "公开资料标称全节点 1x 无倍率",
        monthlyEquivalentPrice: 10,
        monthlyEquivalentTrafficGb: 60,
        verifiedForValueRanking: true,
        notes: "折合 ¥10/月（每月 60GB），门槛较低",
      },
      {
        id: "tnt-vip1",
        name: "VIP 1（月付轻量）",
        price: 20,
        currency: "CNY",
        billingCycle: "monthly",
        billingLabel: "月付（¥20/月）",
        trafficGb: 110,
        multiplier: 1,
        multiplierNote: "公开资料标称 1x 无倍率",
        monthlyEquivalentPrice: 20,
        monthlyEquivalentTrafficGb: 110,
        verifiedForValueRanking: true,
        notes: "适合日常月付试错与轻中度需求",
      },
      {
        id: "tnt-vip2",
        name: "VIP 2（月付主力）",
        price: 40,
        currency: "CNY",
        billingCycle: "monthly",
        billingLabel: "月付（¥40/月）",
        trafficGb: 220,
        multiplier: 1,
        multiplierNote: "公开资料标称 1x 无倍率",
        monthlyEquivalentPrice: 40,
        monthlyEquivalentTrafficGb: 220,
        verifiedForValueRanking: true,
      },
    ],
    protocols: ["Trojan", "V2Ray 兼容订阅"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "法国"],
    deviceLimit: "尚未核实（公开资料提及多设备，具体并发数以官网实时条款为准）",
    aiSupport: ["ChatGPT", "Gemini", "Claude（参考资料提及支持，未做实时逐节点验证）"],
    streamingSupport: ["Netflix", "Disney+", "HBO", "TikTok（参考资料提及原生 IP 解锁）"],
    advantages: [
      "提供季付 ¥30 / 每月 60GB 与月付 ¥20 / 110GB 档位，试错成本低",
      "公开资料标注全节点 1x 无倍率，流量计算直观",
      "采用标准 Trojan 协议，可配合 Clash Verge Rev、Shadowrocket、sing-box 使用",
    ],
    disadvantages: [
      "晚高峰实际跨运营商速率（电信/联通/移动）本站尚未核实",
      "官方实时最新备用域名与节点在线率需在购买前自行确认",
    ],
    precautions: [
      "建议优先通过月付 VIP 1 或季付轻量包测试本地网络兼容性，不建议首次直接大额年付。",
      "若需特定国家原生 IP，请在客户端内实际核验落地 IP 归属。",
    ],
    suitableFor: ["新手入门", "低预算月付/季付", "通用客户端用户", "轻量 AI 办公"],
    sources: [
      "公开行业评测汇总与 TNTCloud 常见套餐公开参数整理（2025–2026）",
    ],
    unverifiedFields: [
      "实时晚高峰吞吐率与丢包率（尚未核实）",
      "实时在线设备并发上限（尚未核实）",
      "当前最新可用官网域名与支付渠道状态（尚未核实）",
    ],
    lastVerified: "2026-12-01",
    testStatus: "official-data",
    testStatusLabel: "公开参考资料（未含本站实测）",
    transparencyMetrics: {
      architectureScore: 30,
      valueClarityScore: 33,
      compatibilityScore: 28,
    },
  },
  {
    id: "qingyunti",
    name: "青云梯 (QingYunTi)",
    slug: "qingyunti",
    tagline: "运营周期较长的全 IPLC 专线品牌，年付入门成本低但需注意协议限制",
    description:
      "青云梯属于运营时间较久的老牌 IPLC 专线机场之一，公开资料显示其全线采用 IPLC 专线与 Shadowsocks 协议，覆盖亚太及北美常用节点，并提供年付小包及多档月付/买断方案。",
    officialUrl: undefined,
    officialUrlNote: "公开信息曾出现 qingyun-ti.com 等引导入口，当前可用性尚未核实",
    startingPrice: 25,
    currency: "CNY",
    lineType: "全 IPLC 专线（最高标称 2.5Gbps 端口）",
    plans: [
      {
        id: "qyt-annual-mini",
        name: "年付小包（入门）",
        price: 96,
        currency: "CNY",
        billingCycle: "annual",
        billingLabel: "年付（¥96/年）",
        trafficGb: 60,
        multiplier: 1,
        multiplierNote: "倍率规则未在所有节点逐一核实，暂按常规 1x 估算参考",
        monthlyEquivalentPrice: 8,
        monthlyEquivalentTrafficGb: 60,
        verifiedForValueRanking: true,
        notes: "折合 ¥8/月，仅适合已验证可用的长期备用，新手慎选年付",
      },
      {
        id: "qyt-vip1",
        name: "VIP 1（月付标准）",
        price: 25,
        currency: "CNY",
        billingCycle: "monthly",
        billingLabel: "月付（¥25/月）",
        trafficGb: 150,
        multiplier: 1,
        multiplierNote: "部分特殊节点倍率需以客户端订阅为准",
        monthlyEquivalentPrice: 25,
        monthlyEquivalentTrafficGb: 150,
        verifiedForValueRanking: true,
      },
      {
        id: "qyt-vip2",
        name: "VIP 2（月付进阶）",
        price: 45,
        currency: "CNY",
        billingCycle: "monthly",
        billingLabel: "月付（¥45/月）",
        trafficGb: 300,
        multiplier: 1,
        multiplierNote: "部分特殊节点倍率需以客户端订阅为准",
        monthlyEquivalentPrice: 45,
        monthlyEquivalentTrafficGb: 300,
        verifiedForValueRanking: true,
      },
      {
        id: "qyt-onetime",
        name: "不限时流量买断包",
        price: 0,
        currency: "CNY",
        billingCycle: "one-time",
        billingLabel: "按量不限时（实时定价尚未核实）",
        trafficGb: 0,
        multiplier: 1,
        multiplierNote: "不限时流量包不参与月付性价比排行",
        monthlyEquivalentPrice: null,
        monthlyEquivalentTrafficGb: null,
        verifiedForValueRanking: false,
        notes: "参考资料提及存在不限时档位，具体价格与流量尚未核实",
      },
    ],
    protocols: ["Shadowsocks (SS)"],
    regions: ["香港", "日本", "新加坡", "美国"],
    deviceLimit: "尚未核实",
    aiSupport: ["ChatGPT", "Claude（参考资料提及支持，未做实时逐节点验证）"],
    streamingSupport: ["Netflix", "Disney+", "TikTok（参考资料提及原生 IP 解锁）"],
    advantages: [
      "品牌运营时间较长，在老牌 IPLC 专线梯队中知名度较高",
      "月付 ¥25 / 150GB 档位单 GB 参考成本较低",
      "兼顾年付小包、月付主力及不限时包等多种计费方式",
    ],
    disadvantages: [
      "协议以 Shadowsocks 为主，部分客户端或网络环境兼容性说明需核对官方指引",
      "年付小包虽单月折算仅 ¥8，但一次性年付存在行业固有失联风险",
      "部分节点是否存在动态倍率以及设备数限制尚未核实",
    ],
    precautions: [
      "强烈建议初次购买选择 VIP 1 月付测试，不要因为年付小包低价而直接年付。",
      "购买前确认其订阅格式是否支持您当前常用的 Clash Verge Rev 或 Shadowrocket。",
    ],
    suitableFor: ["稳定性优先用户", "老牌专线偏好者", "中度流量月付用户"],
    sources: [
      "公开社区导航与青云梯套餐参数整理（2025–2026）",
    ],
    unverifiedFields: [
      "不限时流量包实时定价与额度（尚未核实）",
      "设备并发数限制（尚未核实）",
      "实时晚高峰延迟与速度（尚未核实）",
    ],
    lastVerified: "2026-12-01",
    testStatus: "official-data",
    testStatusLabel: "公开参考资料（未含本站实测）",
    transparencyMetrics: {
      architectureScore: 31,
      valueClarityScore: 29,
      compatibilityScore: 24,
    },
  },
  {
    id: "youxinyun",
    name: "优信云 (YouXinYun)",
    slug: "youxinyun",
    tagline: "低预算入门友好的 BGP + IPLC 融合节点，多协议支持齐全",
    description:
      "优信云主打高性价比与低门槛入门体验，公开资料显示其结合 IPLC/IEPL 专线与多线 BGP 节点，并支持 Shadowsocks、V2Ray 与 Trojan 等多种主流协议，适合学生党及日常办公轻中度使用。",
    officialUrl: undefined,
    officialUrlNote: "曾有 yxyfind.net 等引导发布页，实时可用网址尚未核实",
    startingPrice: 15,
    currency: "CNY",
    lineType: "BGP 多线融合 + IPLC/IEPL 专线",
    plans: [
      {
        id: "yxy-starter",
        name: "休闲款 / 入门套餐",
        price: 15.99,
        currency: "CNY",
        billingCycle: "monthly",
        billingLabel: "月付（约 ¥15–¥15.99/月）",
        trafficGb: 50,
        multiplier: 1,
        multiplierNote: "倍率规则未全面核实，暂按基础 1x 参考",
        monthlyEquivalentPrice: 15.99,
        monthlyEquivalentTrafficGb: 50,
        verifiedForValueRanking: true,
        notes: "门槛最低的月付参考档位之一",
      },
      {
        id: "yxy-pro",
        name: "中重度流量档位",
        price: 0,
        currency: "CNY",
        billingCycle: "monthly",
        billingLabel: "多档可选（具体最新定价尚未核实）",
        trafficGb: 0,
        multiplier: 1,
        multiplierNote: "尚未核实",
        monthlyEquivalentPrice: null,
        monthlyEquivalentTrafficGb: null,
        verifiedForValueRanking: false,
      },
    ],
    protocols: ["Shadowsocks", "V2Ray (VMess/VLESS)", "Trojan"],
    regions: ["香港", "日本", "新加坡", "美国", "台湾及多国参考节点（宣称 50+ 地区，未逐一实测）"],
    deviceLimit: "尚未核实",
    aiSupport: ["ChatGPT（参考资料提及支持，其余 AI 工具尚未核实）"],
    streamingSupport: ["Netflix", "YouTube 4K（参考资料提及支持，未做实测）"],
    advantages: [
      "月付入门门槛约 ¥15–¥16，适合控制预算的初次体验用户",
      "支持 SS / V2Ray / Trojan 多协议，适配几乎所有第三方客户端",
      "覆盖常规亚太与欧美地区节点",
    ],
    disadvantages: [
      "约 ¥15.99 入门档仅包含约 50GB 基础流量，每 GB 成本并不算超低价大流量型",
      "高阶档位最新价格、设备限制与节点倍率细节尚未核实",
    ],
    precautions: [
      "注意区分“低月费门槛”与“低每 GB 单价”：如果每月视频流量超过 100GB，需核对高阶套餐单价。",
      "官方宣传的 50+ 地区与晚高峰 0 丢包属于商家宣传表述，本站未实测，请月付验证。",
    ],
    suitableFor: ["低预算入门", "多协议兼容性要求高", "轻量网页浏览与日常备用"],
    sources: [
      "公开镜像站与优信云公开介绍汇总（2025–2026）",
    ],
    unverifiedFields: [
      "高阶月付/年付套餐实时报价（尚未核实）",
      "晚高峰丢包率与 4K/8K 实测吞吐（尚未核实）",
      "设备连接数限制与节点倍率明细（尚未核实）",
    ],
    lastVerified: "2026-12-01",
    testStatus: "official-data",
    testStatusLabel: "公开参考资料（未含本站实测）",
    transparencyMetrics: {
      architectureScore: 26,
      valueClarityScore: 27,
      compatibilityScore: 29,
    },
  },
  {
    id: "ermaocloud",
    name: "二猫云 (ErmaoCloud)",
    slug: "ermaocloud",
    tagline: "轻量化 IPLC/IEPL 专线机场，侧重一键客户端体验与多区域节点",
    description:
      "二猫云是近年来关注度较高的轻量专线机场，公开资料显示其主打 IPLC/IEPL 专线及多国原生 IP 节点，提供“白猫/橘猫/牛奶猫/黑猫”四档月付结构，并侧重自研客户端的一键导入体验。",
    officialUrl: undefined,
    officialUrlNote: "公开资料曾提及 ermaocloud.sbs 分发入口，实时可访问性尚未核实",
    startingPrice: 20,
    currency: "CNY",
    lineType: "IPLC / IEPL 专线",
    plans: [
      {
        id: "em-white",
        name: "白猫套餐（入门月付）",
        price: 20,
        currency: "CNY",
        billingCycle: "monthly",
        billingLabel: "月付（¥20/月）",
        trafficGb: 100,
        multiplier: 1,
        multiplierNote: "倍率规则未见全面披露，暂按 1x 参考计算",
        monthlyEquivalentPrice: 20,
        monthlyEquivalentTrafficGb: 100,
        verifiedForValueRanking: true,
      },
      {
        id: "em-orange",
        name: "橘猫畅玩版",
        price: 40,
        currency: "CNY",
        billingCycle: "monthly",
        billingLabel: "月付（¥40/月）",
        trafficGb: 200,
        multiplier: 1,
        multiplierNote: "倍率规则未见全面披露，暂按 1x 参考计算",
        monthlyEquivalentPrice: 40,
        monthlyEquivalentTrafficGb: 200,
        verifiedForValueRanking: true,
      },
      {
        id: "em-milk",
        name: "牛奶猫尊享版",
        price: 80,
        currency: "CNY",
        billingCycle: "monthly",
        billingLabel: "月付（¥80/月）",
        trafficGb: 400,
        multiplier: 1,
        multiplierNote: "尚未核实特殊节点倍率",
        monthlyEquivalentPrice: 80,
        monthlyEquivalentTrafficGb: 400,
        verifiedForValueRanking: true,
      },
      {
        id: "em-black",
        name: "黑猫高流量版",
        price: 160,
        currency: "CNY",
        billingCycle: "monthly",
        billingLabel: "月付（¥160/月）",
        trafficGb: 800,
        multiplier: 1,
        multiplierNote: "尚未核实特殊节点倍率",
        monthlyEquivalentPrice: 160,
        monthlyEquivalentTrafficGb: 800,
        verifiedForValueRanking: true,
      },
    ],
    protocols: ["自研客户端一键接入 / 标准协议开放度需核实"],
    regions: ["香港", "日本", "新加坡", "美国", "多地区节点（宣称覆盖 30+ 国家地区）"],
    deviceLimit: "尚未核实",
    aiSupport: ["ChatGPT", "Suno", "Adobe Firefly（参考资料提及支持，未做实测）"],
    streamingSupport: ["YouTube", "Prime Video（参考资料提及支持，Netflix/Disney+ 详情尚未核实）"],
    advantages: [
      "阶梯月付定价结构清晰（¥20/100GB 起步，每档按倍递增）",
      "注重自研/定制客户端的一键使用体验，对不熟悉订阅配置的新手较友好",
      "公开资料标注覆盖地区较广，兼顾部分冷门地区需求",
    ],
    disadvantages: [
      "对第三方开源客户端（如 Clash Verge Rev、sing-box）的通用订阅开放度可能有限",
      "新兴品牌长期连续运营历史相对老牌机场较短，且官方节点倍率尚未核实",
    ],
    precautions: [
      "如果你习惯使用 Clash Verge Rev、Shadowrocket 或软路由（OpenClash），购买前务必确认是否提供标准订阅链接。",
      "避免对单一自研客户端形成依赖，建议同时保留使用通用协议的备用机场。",
    ],
    suitableFor: ["偏好一键客户端的新手", "多国家地区节点需求", "月付按需升级用户"],
    sources: [
      "公开评测及二猫云套餐结构整理（2025–2026）",
    ],
    unverifiedFields: [
      "通用第三方客户端订阅开放权限（尚未核实）",
      "各地区节点倍率详情与设备在线数上限（尚未核实）",
      "实际晚高峰速度与稳定性表现（尚未核实）",
    ],
    lastVerified: "2026-12-01",
    testStatus: "official-data",
    testStatusLabel: "公开参考资料（未含本站实测）",
    transparencyMetrics: {
      architectureScore: 28,
      valueClarityScore: 30,
      compatibilityScore: 20,
    },
  },
  {
    id: "wgetcloud",
    name: "WgetCloud (原 GaCloud)",
    slug: "wgetcloud",
    tagline: "面向高稳定性与外贸开发场景的高端 BGP + IEPL 专线品牌",
    description:
      "WgetCloud（原 GaCloud，部分用户也称奈云）是定位于中高端稳定市场的知名老牌机场，采用多线 BGP 接入与 IEPL/Global Accelerator 专线架构，主要面向外贸商务、海外开发与高稳定性要求群体。",
    officialUrl: undefined,
    officialUrlNote: "公开引导资料提及 cloud.52iplc.com 等镜像入口，实时域名尚未核实",
    startingPrice: 59,
    currency: "CNY",
    lineType: "多线 BGP + IEPL / Global Accelerator 专线",
    plans: [
      {
        id: "wc-basic",
        name: "基础专线（月付）",
        price: 59,
        currency: "CNY",
        billingCycle: "monthly",
        billingLabel: "月付（¥59–¥69/月区间参考）",
        trafficGb: 140,
        multiplier: 1,
        multiplierNote: "高端专线分组可能存在差异，具体倍率以面板为准",
        monthlyEquivalentPrice: 59,
        monthlyEquivalentTrafficGb: 140,
        verifiedForValueRanking: true,
        notes: "季付约 ¥162–¥196（200GB/月），年付约 ¥588–¥662（240GB/月）",
      },
      {
        id: "wc-pro",
        name: "优质专线（月付）",
        price: 69,
        currency: "CNY",
        billingCycle: "monthly",
        billingLabel: "月付（¥69–¥79/月区间参考）",
        trafficGb: 160,
        multiplier: 1,
        multiplierNote: "具体倍率以官网套餐分组说明为准",
        monthlyEquivalentPrice: 69,
        monthlyEquivalentTrafficGb: 160,
        verifiedForValueRanking: true,
      },
      {
        id: "wc-elite",
        name: "精品专线（月付）",
        price: 79,
        currency: "CNY",
        billingCycle: "monthly",
        billingLabel: "月付（¥79–¥89/月区间参考）",
        trafficGb: 180,
        multiplier: 1,
        multiplierNote: "提供更多高级区与 SLA 分组说明",
        monthlyEquivalentPrice: 79,
        monthlyEquivalentTrafficGb: 180,
        verifiedForValueRanking: true,
      },
    ],
    protocols: ["Trojan", "Shadowsocks", "V2Ray"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "精品专线扩展区"],
    deviceLimit: "尚未核实（公开资料提及按套餐分组限制并发设备数与峰值速率）",
    aiSupport: ["ChatGPT", "OpenAI API", "Claude（参考资料提及原生 IP 适配，未实测）"],
    streamingSupport: ["Netflix", "Disney+（参考资料提及稳定解锁）"],
    advantages: [
      "多年运营历史与高端专线定位，主打低丢包与稳定性保障",
      "支持 Trojan / SS / V2Ray 主流协议，全面兼容 Clash、Shadowrocket、Surge、sing-box",
      "明确区分基础/优质/精品三档 SLA 分组，支持支付宝与 USDT",
    ],
    disadvantages: [
      "月付起步价 ¥59 左右，明显高于常规性价比机场，不适合低预算用户",
      "不同套餐分组存在设备数或速率分级限制，购前需仔细核对面板条款",
    ],
    precautions: [
      "起步成本较高，除非有明确的远程办公、外贸或开发稳定性需求，否则日常看视频没必要直接上高端档。",
      "尽管运营周期较长，依然不建议首次直接购买年付套餐。",
    ],
    suitableFor: ["高端专线需求", "外贸与跨境开发者", "对稳定性要求高于价格的用户"],
    sources: [
      "公开 GitHub 导航与 WgetCloud 套餐分组公开资料（2025–2026）",
    ],
    unverifiedFields: [
      "各档位实时精确售价（参考区间随优惠码浮动，尚未核实）",
      "各分组并发设备数量与限速阈值（尚未核实）",
      "实时晚高峰延迟与丢包实测数据（尚未核实）",
    ],
    lastVerified: "2026-12-01",
    testStatus: "official-data",
    testStatusLabel: "公开参考资料（未含本站实测）",
    transparencyMetrics: {
      architectureScore: 34,
      valueClarityScore: 22,
      compatibilityScore: 29,
    },
  },
];
