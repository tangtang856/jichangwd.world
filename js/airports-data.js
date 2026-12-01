// 自动同步自 src/data/airports.ts，请勿手工重复维护价格数据
window.JICHANG_AIRPORTS = [
  {
    "id": "tntcloud",
    "name": "TNTCloud",
    "slug": "tntcloud",
    "tagline": "低门槛全 IPLC 专线代表，无倍率且兼容通用客户端",
    "description": "TNTCloud 定位轻量与中量级高性价比 IPLC 专线机场，公开资料显示其采用全 IPLC 国际专线传输并标称全节点 1x 无倍率，主打 Trojan 协议以兼顾 Clash、Shadowrocket 等通用客户端兼容性。",
    "officialUrlNote": "官网域名存在动态防封更新，当前实时可用入口尚未核实",
    "startingPrice": 20,
    "currency": "CNY",
    "lineType": "全 IPLC 专线 / 隧道优化",
    "plans": [
      {
        "id": "tnt-quarter-lite",
        "name": "季付轻量包",
        "price": 30,
        "currency": "CNY",
        "billingCycle": "quarterly",
        "billingLabel": "季付（¥30/季）",
        "trafficGb": 60,
        "multiplier": 1,
        "multiplierNote": "公开资料标称全节点 1x 无倍率",
        "monthlyEquivalentPrice": 10,
        "monthlyEquivalentTrafficGb": 60,
        "verifiedForValueRanking": true,
        "notes": "折合 ¥10/月（每月 60GB），门槛较低"
      },
      {
        "id": "tnt-vip1",
        "name": "VIP 1（月付轻量）",
        "price": 20,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥20/月）",
        "trafficGb": 110,
        "multiplier": 1,
        "multiplierNote": "公开资料标称 1x 无倍率",
        "monthlyEquivalentPrice": 20,
        "monthlyEquivalentTrafficGb": 110,
        "verifiedForValueRanking": true,
        "notes": "适合日常月付试错与轻中度需求"
      },
      {
        "id": "tnt-vip2",
        "name": "VIP 2（月付主力）",
        "price": 40,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥40/月）",
        "trafficGb": 220,
        "multiplier": 1,
        "multiplierNote": "公开资料标称 1x 无倍率",
        "monthlyEquivalentPrice": 40,
        "monthlyEquivalentTrafficGb": 220,
        "verifiedForValueRanking": true
      }
    ],
    "protocols": [
      "Trojan",
      "V2Ray 兼容订阅"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "法国"
    ],
    "deviceLimit": "尚未核实（公开资料提及多设备，具体并发数以官网实时条款为准）",
    "aiSupport": [
      "ChatGPT",
      "Gemini",
      "Claude（参考资料提及支持，未做实时逐节点验证）"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "HBO",
      "TikTok（参考资料提及原生 IP 解锁）"
    ],
    "advantages": [
      "提供季付 ¥30 / 每月 60GB 与月付 ¥20 / 110GB 档位，试错成本低",
      "公开资料标注全节点 1x 无倍率，流量计算直观",
      "采用标准 Trojan 协议，可配合 Clash Verge Rev、Shadowrocket、sing-box 使用"
    ],
    "disadvantages": [
      "晚高峰实际跨运营商速率（电信/联通/移动）本站尚未核实",
      "官方实时最新备用域名与节点在线率需在购买前自行确认"
    ],
    "precautions": [
      "建议优先通过月付 VIP 1 或季付轻量包测试本地网络兼容性，不建议首次直接大额年付。",
      "若需特定国家原生 IP，请在客户端内实际核验落地 IP 归属。"
    ],
    "suitableFor": [
      "新手入门",
      "低预算月付/季付",
      "通用客户端用户",
      "轻量 AI 办公"
    ],
    "sources": [
      "公开行业评测汇总与 TNTCloud 常见套餐公开参数整理（2025–2026）"
    ],
    "unverifiedFields": [
      "实时晚高峰吞吐率与丢包率（尚未核实）",
      "实时在线设备并发上限（尚未核实）",
      "当前最新可用官网域名与支付渠道状态（尚未核实）"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "testStatusLabel": "公开参考资料（未含本站实测）",
    "transparencyMetrics": {
      "architectureScore": 30,
      "valueClarityScore": 33,
      "compatibilityScore": 28
    }
  },
  {
    "id": "qingyunti",
    "name": "青云梯 (QingYunTi)",
    "slug": "qingyunti",
    "tagline": "运营周期较长的全 IPLC 专线品牌，年付入门成本低但需注意协议限制",
    "description": "青云梯属于运营时间较久的老牌 IPLC 专线机场之一，公开资料显示其全线采用 IPLC 专线与 Shadowsocks 协议，覆盖亚太及北美常用节点，并提供年付小包及多档月付/买断方案。",
    "officialUrlNote": "公开信息曾出现 qingyun-ti.com 等引导入口，当前可用性尚未核实",
    "startingPrice": 25,
    "currency": "CNY",
    "lineType": "全 IPLC 专线（最高标称 2.5Gbps 端口）",
    "plans": [
      {
        "id": "qyt-annual-mini",
        "name": "年付小包（入门）",
        "price": 96,
        "currency": "CNY",
        "billingCycle": "annual",
        "billingLabel": "年付（¥96/年）",
        "trafficGb": 60,
        "multiplier": 1,
        "multiplierNote": "倍率规则未在所有节点逐一核实，暂按常规 1x 估算参考",
        "monthlyEquivalentPrice": 8,
        "monthlyEquivalentTrafficGb": 60,
        "verifiedForValueRanking": true,
        "notes": "折合 ¥8/月，仅适合已验证可用的长期备用，新手慎选年付"
      },
      {
        "id": "qyt-vip1",
        "name": "VIP 1（月付标准）",
        "price": 25,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥25/月）",
        "trafficGb": 150,
        "multiplier": 1,
        "multiplierNote": "部分特殊节点倍率需以客户端订阅为准",
        "monthlyEquivalentPrice": 25,
        "monthlyEquivalentTrafficGb": 150,
        "verifiedForValueRanking": true
      },
      {
        "id": "qyt-vip2",
        "name": "VIP 2（月付进阶）",
        "price": 45,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥45/月）",
        "trafficGb": 300,
        "multiplier": 1,
        "multiplierNote": "部分特殊节点倍率需以客户端订阅为准",
        "monthlyEquivalentPrice": 45,
        "monthlyEquivalentTrafficGb": 300,
        "verifiedForValueRanking": true
      },
      {
        "id": "qyt-onetime",
        "name": "不限时流量买断包",
        "price": 0,
        "currency": "CNY",
        "billingCycle": "one-time",
        "billingLabel": "按量不限时（实时定价尚未核实）",
        "trafficGb": 0,
        "multiplier": 1,
        "multiplierNote": "不限时流量包不参与月付性价比排行",
        "monthlyEquivalentPrice": null,
        "monthlyEquivalentTrafficGb": null,
        "verifiedForValueRanking": false,
        "notes": "参考资料提及存在不限时档位，具体价格与流量尚未核实"
      }
    ],
    "protocols": [
      "Shadowsocks (SS)"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "尚未核实",
    "aiSupport": [
      "ChatGPT",
      "Claude（参考资料提及支持，未做实时逐节点验证）"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "TikTok（参考资料提及原生 IP 解锁）"
    ],
    "advantages": [
      "品牌运营时间较长，在老牌 IPLC 专线梯队中知名度较高",
      "月付 ¥25 / 150GB 档位单 GB 参考成本较低",
      "兼顾年付小包、月付主力及不限时包等多种计费方式"
    ],
    "disadvantages": [
      "协议以 Shadowsocks 为主，部分客户端或网络环境兼容性说明需核对官方指引",
      "年付小包虽单月折算仅 ¥8，但一次性年付存在行业固有失联风险",
      "部分节点是否存在动态倍率以及设备数限制尚未核实"
    ],
    "precautions": [
      "强烈建议初次购买选择 VIP 1 月付测试，不要因为年付小包低价而直接年付。",
      "购买前确认其订阅格式是否支持您当前常用的 Clash Verge Rev 或 Shadowrocket。"
    ],
    "suitableFor": [
      "稳定性优先用户",
      "老牌专线偏好者",
      "中度流量月付用户"
    ],
    "sources": [
      "公开社区导航与青云梯套餐参数整理（2025–2026）"
    ],
    "unverifiedFields": [
      "不限时流量包实时定价与额度（尚未核实）",
      "设备并发数限制（尚未核实）",
      "实时晚高峰延迟与速度（尚未核实）"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "testStatusLabel": "公开参考资料（未含本站实测）",
    "transparencyMetrics": {
      "architectureScore": 31,
      "valueClarityScore": 29,
      "compatibilityScore": 24
    }
  },
  {
    "id": "youxinyun",
    "name": "优信云 (YouXinYun)",
    "slug": "youxinyun",
    "tagline": "低预算入门友好的 BGP + IPLC 融合节点，多协议支持齐全",
    "description": "优信云主打高性价比与低门槛入门体验，公开资料显示其结合 IPLC/IEPL 专线与多线 BGP 节点，并支持 Shadowsocks、V2Ray 与 Trojan 等多种主流协议，适合学生党及日常办公轻中度使用。",
    "officialUrlNote": "曾有 yxyfind.net 等引导发布页，实时可用网址尚未核实",
    "startingPrice": 15,
    "currency": "CNY",
    "lineType": "BGP 多线融合 + IPLC/IEPL 专线",
    "plans": [
      {
        "id": "yxy-starter",
        "name": "休闲款 / 入门套餐",
        "price": 15.99,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（约 ¥15–¥15.99/月）",
        "trafficGb": 50,
        "multiplier": 1,
        "multiplierNote": "倍率规则未全面核实，暂按基础 1x 参考",
        "monthlyEquivalentPrice": 15.99,
        "monthlyEquivalentTrafficGb": 50,
        "verifiedForValueRanking": true,
        "notes": "门槛最低的月付参考档位之一"
      },
      {
        "id": "yxy-pro",
        "name": "中重度流量档位",
        "price": 0,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "多档可选（具体最新定价尚未核实）",
        "trafficGb": 0,
        "multiplier": 1,
        "multiplierNote": "尚未核实",
        "monthlyEquivalentPrice": null,
        "monthlyEquivalentTrafficGb": null,
        "verifiedForValueRanking": false
      }
    ],
    "protocols": [
      "Shadowsocks",
      "V2Ray (VMess/VLESS)",
      "Trojan"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国",
      "台湾及多国参考节点（宣称 50+ 地区，未逐一实测）"
    ],
    "deviceLimit": "尚未核实",
    "aiSupport": [
      "ChatGPT（参考资料提及支持，其余 AI 工具尚未核实）"
    ],
    "streamingSupport": [
      "Netflix",
      "YouTube 4K（参考资料提及支持，未做实测）"
    ],
    "advantages": [
      "月付入门门槛约 ¥15–¥16，适合控制预算的初次体验用户",
      "支持 SS / V2Ray / Trojan 多协议，适配几乎所有第三方客户端",
      "覆盖常规亚太与欧美地区节点"
    ],
    "disadvantages": [
      "约 ¥15.99 入门档仅包含约 50GB 基础流量，每 GB 成本并不算超低价大流量型",
      "高阶档位最新价格、设备限制与节点倍率细节尚未核实"
    ],
    "precautions": [
      "注意区分“低月费门槛”与“低每 GB 单价”：如果每月视频流量超过 100GB，需核对高阶套餐单价。",
      "官方宣传的 50+ 地区与晚高峰 0 丢包属于商家宣传表述，本站未实测，请月付验证。"
    ],
    "suitableFor": [
      "低预算入门",
      "多协议兼容性要求高",
      "轻量网页浏览与日常备用"
    ],
    "sources": [
      "公开镜像站与优信云公开介绍汇总（2025–2026）"
    ],
    "unverifiedFields": [
      "高阶月付/年付套餐实时报价（尚未核实）",
      "晚高峰丢包率与 4K/8K 实测吞吐（尚未核实）",
      "设备连接数限制与节点倍率明细（尚未核实）"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "testStatusLabel": "公开参考资料（未含本站实测）",
    "transparencyMetrics": {
      "architectureScore": 26,
      "valueClarityScore": 27,
      "compatibilityScore": 29
    }
  },
  {
    "id": "ermaocloud",
    "name": "二猫云 (ErmaoCloud)",
    "slug": "ermaocloud",
    "tagline": "轻量化 IPLC/IEPL 专线机场，侧重一键客户端体验与多区域节点",
    "description": "二猫云是近年来关注度较高的轻量专线机场，公开资料显示其主打 IPLC/IEPL 专线及多国原生 IP 节点，提供“白猫/橘猫/牛奶猫/黑猫”四档月付结构，并侧重自研客户端的一键导入体验。",
    "officialUrlNote": "公开资料曾提及 ermaocloud.sbs 分发入口，实时可访问性尚未核实",
    "startingPrice": 20,
    "currency": "CNY",
    "lineType": "IPLC / IEPL 专线",
    "plans": [
      {
        "id": "em-white",
        "name": "白猫套餐（入门月付）",
        "price": 20,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥20/月）",
        "trafficGb": 100,
        "multiplier": 1,
        "multiplierNote": "倍率规则未见全面披露，暂按 1x 参考计算",
        "monthlyEquivalentPrice": 20,
        "monthlyEquivalentTrafficGb": 100,
        "verifiedForValueRanking": true
      },
      {
        "id": "em-orange",
        "name": "橘猫畅玩版",
        "price": 40,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥40/月）",
        "trafficGb": 200,
        "multiplier": 1,
        "multiplierNote": "倍率规则未见全面披露，暂按 1x 参考计算",
        "monthlyEquivalentPrice": 40,
        "monthlyEquivalentTrafficGb": 200,
        "verifiedForValueRanking": true
      },
      {
        "id": "em-milk",
        "name": "牛奶猫尊享版",
        "price": 80,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥80/月）",
        "trafficGb": 400,
        "multiplier": 1,
        "multiplierNote": "尚未核实特殊节点倍率",
        "monthlyEquivalentPrice": 80,
        "monthlyEquivalentTrafficGb": 400,
        "verifiedForValueRanking": true
      },
      {
        "id": "em-black",
        "name": "黑猫高流量版",
        "price": 160,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥160/月）",
        "trafficGb": 800,
        "multiplier": 1,
        "multiplierNote": "尚未核实特殊节点倍率",
        "monthlyEquivalentPrice": 160,
        "monthlyEquivalentTrafficGb": 800,
        "verifiedForValueRanking": true
      }
    ],
    "protocols": [
      "自研客户端一键接入 / 标准协议开放度需核实"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国",
      "多地区节点（宣称覆盖 30+ 国家地区）"
    ],
    "deviceLimit": "尚未核实",
    "aiSupport": [
      "ChatGPT",
      "Suno",
      "Adobe Firefly（参考资料提及支持，未做实测）"
    ],
    "streamingSupport": [
      "YouTube",
      "Prime Video（参考资料提及支持，Netflix/Disney+ 详情尚未核实）"
    ],
    "advantages": [
      "阶梯月付定价结构清晰（¥20/100GB 起步，每档按倍递增）",
      "注重自研/定制客户端的一键使用体验，对不熟悉订阅配置的新手较友好",
      "公开资料标注覆盖地区较广，兼顾部分冷门地区需求"
    ],
    "disadvantages": [
      "对第三方开源客户端（如 Clash Verge Rev、sing-box）的通用订阅开放度可能有限",
      "新兴品牌长期连续运营历史相对老牌机场较短，且官方节点倍率尚未核实"
    ],
    "precautions": [
      "如果你习惯使用 Clash Verge Rev、Shadowrocket 或软路由（OpenClash），购买前务必确认是否提供标准订阅链接。",
      "避免对单一自研客户端形成依赖，建议同时保留使用通用协议的备用机场。"
    ],
    "suitableFor": [
      "偏好一键客户端的新手",
      "多国家地区节点需求",
      "月付按需升级用户"
    ],
    "sources": [
      "公开评测及二猫云套餐结构整理（2025–2026）"
    ],
    "unverifiedFields": [
      "通用第三方客户端订阅开放权限（尚未核实）",
      "各地区节点倍率详情与设备在线数上限（尚未核实）",
      "实际晚高峰速度与稳定性表现（尚未核实）"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "testStatusLabel": "公开参考资料（未含本站实测）",
    "transparencyMetrics": {
      "architectureScore": 28,
      "valueClarityScore": 30,
      "compatibilityScore": 20
    }
  },
  {
    "id": "wgetcloud",
    "name": "WgetCloud (原 GaCloud)",
    "slug": "wgetcloud",
    "tagline": "面向高稳定性与外贸开发场景的高端 BGP + IEPL 专线品牌",
    "description": "WgetCloud（原 GaCloud，部分用户也称奈云）是定位于中高端稳定市场的知名老牌机场，采用多线 BGP 接入与 IEPL/Global Accelerator 专线架构，主要面向外贸商务、海外开发与高稳定性要求群体。",
    "officialUrlNote": "公开引导资料提及 cloud.52iplc.com 等镜像入口，实时域名尚未核实",
    "startingPrice": 59,
    "currency": "CNY",
    "lineType": "多线 BGP + IEPL / Global Accelerator 专线",
    "plans": [
      {
        "id": "wc-basic",
        "name": "基础专线（月付）",
        "price": 59,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥59–¥69/月区间参考）",
        "trafficGb": 140,
        "multiplier": 1,
        "multiplierNote": "高端专线分组可能存在差异，具体倍率以面板为准",
        "monthlyEquivalentPrice": 59,
        "monthlyEquivalentTrafficGb": 140,
        "verifiedForValueRanking": true,
        "notes": "季付约 ¥162–¥196（200GB/月），年付约 ¥588–¥662（240GB/月）"
      },
      {
        "id": "wc-pro",
        "name": "优质专线（月付）",
        "price": 69,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥69–¥79/月区间参考）",
        "trafficGb": 160,
        "multiplier": 1,
        "multiplierNote": "具体倍率以官网套餐分组说明为准",
        "monthlyEquivalentPrice": 69,
        "monthlyEquivalentTrafficGb": 160,
        "verifiedForValueRanking": true
      },
      {
        "id": "wc-elite",
        "name": "精品专线（月付）",
        "price": 79,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥79–¥89/月区间参考）",
        "trafficGb": 180,
        "multiplier": 1,
        "multiplierNote": "提供更多高级区与 SLA 分组说明",
        "monthlyEquivalentPrice": 79,
        "monthlyEquivalentTrafficGb": 180,
        "verifiedForValueRanking": true
      }
    ],
    "protocols": [
      "Trojan",
      "Shadowsocks",
      "V2Ray"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "精品专线扩展区"
    ],
    "deviceLimit": "尚未核实（公开资料提及按套餐分组限制并发设备数与峰值速率）",
    "aiSupport": [
      "ChatGPT",
      "OpenAI API",
      "Claude（参考资料提及原生 IP 适配，未实测）"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+（参考资料提及稳定解锁）"
    ],
    "advantages": [
      "多年运营历史与高端专线定位，主打低丢包与稳定性保障",
      "支持 Trojan / SS / V2Ray 主流协议，全面兼容 Clash、Shadowrocket、Surge、sing-box",
      "明确区分基础/优质/精品三档 SLA 分组，支持支付宝与 USDT"
    ],
    "disadvantages": [
      "月付起步价 ¥59 左右，明显高于常规性价比机场，不适合低预算用户",
      "不同套餐分组存在设备数或速率分级限制，购前需仔细核对面板条款"
    ],
    "precautions": [
      "起步成本较高，除非有明确的远程办公、外贸或开发稳定性需求，否则日常看视频没必要直接上高端档。",
      "尽管运营周期较长，依然不建议首次直接购买年付套餐。"
    ],
    "suitableFor": [
      "高端专线需求",
      "外贸与跨境开发者",
      "对稳定性要求高于价格的用户"
    ],
    "sources": [
      "公开 GitHub 导航与 WgetCloud 套餐分组公开资料（2025–2026）"
    ],
    "unverifiedFields": [
      "各档位实时精确售价（参考区间随优惠码浮动，尚未核实）",
      "各分组并发设备数量与限速阈值（尚未核实）",
      "实时晚高峰延迟与丢包实测数据（尚未核实）"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "testStatusLabel": "公开参考资料（未含本站实测）",
    "transparencyMetrics": {
      "architectureScore": 34,
      "valueClarityScore": 22,
      "compatibilityScore": 29
    }
  }
];
window.JICHANG_SEARCH_INDEX = [
  {
    "title": "机场推荐与 VPN 节点选购指南（2026）：性价比梯子排行、评测与对比",
    "desc": "机场维度专注中文用户的机场推荐与 VPN 节点参数核验，提供性价比机场排行、独立评测、多品牌横向对比、Windows/iOS/Android 客户端教程及知识百科。",
    "path": "index.html",
    "keywords": "机场推荐 机场节点 性价比机场 梯子推荐 vpn vpn机场 vpn节点 vpn推荐 首页",
    "featured": true
  },
  {
    "title": "机场推荐专题分类：按预算、专线稳定性、AI 与流媒体需求筛选",
    "desc": "按低预算、高端 IPLC/IEPL 专线、新手入门、稳定性优先、AI 服务（ChatGPT/Claude）与流媒体解锁六大场景筛选机场推荐方案。",
    "path": "recommend/index.html",
    "keywords": "机场推荐 专题分类 梯子推荐 场景筛选",
    "featured": true
  },
  {
    "title": "低预算性价比机场推荐：月付入门方案与每 GB 成本核算",
    "desc": "整理月付 ¥15–¥25 起步的低预算与高性价比机场参考方案，说明入门月费与每 GB 单价的区别及选购注意点。",
    "path": "recommend/budget/index.html",
    "keywords": "低预算与高性价比机场推荐 机场推荐 TNTCloud 优信云 (YouXinYun) 二猫云 (ErmaoCloud) 青云梯 (QingYunTi)",
    "featured": false
  },
  {
    "title": "高端 IPLC/IEPL 专线机场推荐：低延迟与高可靠性方案整理",
    "desc": "面向外贸办公、远程开发与稳定需求用户，整理采用 BGP + IEPL 或全 IPLC 专线的机场参考资料与选购建议。",
    "path": "recommend/premium/index.html",
    "keywords": "高端专线机场推荐：IPLC 与 IEPL 方案解析 机场推荐 WgetCloud (原 GaCloud) 青云梯 (QingYunTi) TNTCloud",
    "featured": false
  },
  {
    "title": "新手入门梯子与机场推荐：客户端简单、支持月付试用的方案",
    "desc": "为首次接触机场与 VPN 节点的新手整理入门方案：优先支持月付、兼容 Clash Verge Rev 或 Shadowrocket 并附完整配置教程。",
    "path": "recommend/beginner/index.html",
    "keywords": "新手入门机场与梯子推荐指南 机场推荐 TNTCloud 二猫云 (ErmaoCloud) 优信云 (YouXinYun)",
    "featured": false
  },
  {
    "title": "稳定性优先 VPN 机场推荐：专线架构与公开运营记录分析",
    "desc": "从专线架构、协议鲁棒性与多品牌分散备份角度，梳理以稳定性为首要目标的 VPN 机场选型方法。",
    "path": "recommend/stable/index.html",
    "keywords": "稳定性优先机场推荐：架构与风险控制 机场推荐 WgetCloud (原 GaCloud) 青云梯 (QingYunTi) TNTCloud",
    "featured": false
  },
  {
    "title": "AI 服务专用机场节点推荐：ChatGPT、Claude 与 Gemini 适配说明",
    "desc": "介绍使用 ChatGPT、Claude 与 Gemini 时对机场节点地区、IP 纯净度及分流规则的要求，并整理公开提及支持 AI 的参考品牌。",
    "path": "recommend/ai/index.html",
    "keywords": "AI 服务专用机场与节点选择指南 机场推荐 TNTCloud WgetCloud (原 GaCloud) 青云梯 (QingYunTi) 二猫云 (ErmaoCloud)",
    "featured": false
  },
  {
    "title": "流媒体解锁机场推荐：Netflix、Disney+ 与 TikTok 节点说明",
    "desc": "解析流媒体平台如何识别代理 IP，对比公开标注支持原生 IP 解锁的机场方案，并提示 4K 观影流量消耗计算要点。",
    "path": "recommend/streaming/index.html",
    "keywords": "流媒体解锁机场与原生 IP 节点指南 机场推荐 TNTCloud 青云梯 (QingYunTi) WgetCloud (原 GaCloud) 优信云 (YouXinYun)",
    "featured": false
  },
  {
    "title": "机场排行榜中心：综合榜、性价比榜、低预算榜与稳定性榜",
    "desc": "机场维度四大专业排行榜：公开评分规则的综合榜、严格区分月付年付与倍率的每 GB 性价比榜、低预算榜与专线稳定性参考榜。",
    "path": "ranking/index.html",
    "keywords": "机场排行榜 综合榜 性价比榜 低预算榜 稳定性榜",
    "featured": true
  },
  {
    "title": "2026 机场综合排行榜：基于公开可核验维度的客观排序",
    "desc": "公开透明的 2026 机场综合排行榜：从线路架构、定价透明度与协议兼容性三项可核验维度评估，拒绝虚构测速跑分。",
    "path": "ranking/overall/index.html",
    "keywords": "机场综合排行榜 2026 机场排名 梯子推荐 公开评分规则",
    "featured": true
  },
  {
    "title": "机场性价比排行榜：每 GB 单价自动核算（区分月付、年付与倍率）",
    "desc": "严格区分月付、季付、年付及流量倍率的机场性价比排行榜：公开每 GB 单价计算公式，自动排除不限时与未核实套餐。",
    "path": "ranking/value/index.html",
    "keywords": "性价比机场 排行榜 每GB单价 月付 年付 倍率",
    "featured": true
  },
  {
    "title": "低预算机场排行榜：入门月付套餐与基础流量对比",
    "desc": "按最低月付入门支出排序的低预算机场排行榜：对比 ¥15–¥59 起步门槛、入门流量额度及新手避坑建议。",
    "path": "ranking/budget/index.html",
    "keywords": "低预算机场 便宜机场 月付起步 排行榜",
    "featured": false
  },
  {
    "title": "机场稳定性架构参考榜：基于 IPLC/IEPL 专线架构与运营周期整理",
    "desc": "从 BGP 多线接入、IPLC/IEPL 专线公开架构与协议成熟度评估机场稳定性参考排序，明确标示未实测晚高峰速率。",
    "path": "ranking/stable/index.html",
    "keywords": "稳定机场 专线机场 IPLC IEPL 稳定性排行榜",
    "featured": false
  },
  {
    "title": "机场横向对比工具：价格、流量、每 GB 成本与协议参数并排比较",
    "desc": "交互式机场横向比较工具：自由选择 2 至 4 家机场，从价格、套餐流量、每 GB 成本、节点地区、协议、AI 与流媒体支持并排对比。",
    "path": "compare/index.html",
    "keywords": "机场对比 横向比较 机场价格比较 每GB成本对比",
    "featured": true
  },
  {
    "title": "独立机场评测中心：区分官方公开资料与实测状态",
    "desc": "机场维度独立评测汇总：按照 17 项标准模板整理 TNTCloud、青云梯、二猫云、优信云与 WgetCloud 的套餐、协议及未核实风险项。",
    "path": "review/index.html",
    "keywords": "机场评测 独立评测 核验报告 机场怎么样",
    "featured": true
  },
  {
    "title": "TNTCloud 机场资料页：套餐价格、协议与节点参数整理",
    "desc": "TNTCloud 结构化资料档案：收录公开套餐价格（¥20/月起）、全 IPLC 专线 / 隧道优化、支持协议与尚未核实事项。",
    "path": "airport/tntcloud/index.html",
    "keywords": "TNTCloud tntcloud 资料 套餐 价格 Trojan V2Ray 兼容订阅",
    "featured": false
  },
  {
    "title": "TNTCloud 深度评测与核验报告：套餐、线路与注意事项",
    "desc": "TNTCloud 独立评测：严格区分官方公开资料与尚未核实项，拆解月付成本、全 IPLC 专线 / 隧道优化、客户端支持与购买前检查要点。",
    "path": "review/tntcloud/index.html",
    "keywords": "TNTCloud 评测 怎么样 价格 套餐 全 IPLC 专线 / 隧道优化",
    "featured": false
  },
  {
    "title": "青云梯 (QingYunTi) 机场资料页：套餐价格、协议与节点参数整理",
    "desc": "青云梯 (QingYunTi) 结构化资料档案：收录公开套餐价格（¥25/月起）、全 IPLC 专线（最高标称 2.5Gbps 端口）、支持协议与尚未核实事项。",
    "path": "airport/qingyunti/index.html",
    "keywords": "青云梯 (QingYunTi) qingyunti 资料 套餐 价格 Shadowsocks (SS)",
    "featured": false
  },
  {
    "title": "青云梯 (QingYunTi) 深度评测与核验报告：套餐、线路与注意事项",
    "desc": "青云梯 (QingYunTi) 独立评测：严格区分官方公开资料与尚未核实项，拆解月付成本、全 IPLC 专线（最高标称 2.5Gbps 端口）、客户端支持与购买前检查要点。",
    "path": "review/qingyunti/index.html",
    "keywords": "青云梯 (QingYunTi) 评测 怎么样 价格 套餐 全 IPLC 专线（最高标称 2.5Gbps 端口）",
    "featured": false
  },
  {
    "title": "优信云 (YouXinYun) 机场资料页：套餐价格、协议与节点参数整理",
    "desc": "优信云 (YouXinYun) 结构化资料档案：收录公开套餐价格（¥15.99/月起）、BGP 多线融合 + IPLC/IEPL 专线、支持协议与尚未核实事项。",
    "path": "airport/youxinyun/index.html",
    "keywords": "优信云 (YouXinYun) youxinyun 资料 套餐 价格 Shadowsocks V2Ray (VMess/VLESS) Trojan",
    "featured": false
  },
  {
    "title": "优信云 (YouXinYun) 深度评测与核验报告：套餐、线路与注意事项",
    "desc": "优信云 (YouXinYun) 独立评测：严格区分官方公开资料与尚未核实项，拆解月付成本、BGP 多线融合 + IPLC/IEPL 专线、客户端支持与购买前检查要点。",
    "path": "review/youxinyun/index.html",
    "keywords": "优信云 (YouXinYun) 评测 怎么样 价格 套餐 BGP 多线融合 + IPLC/IEPL 专线",
    "featured": false
  },
  {
    "title": "二猫云 (ErmaoCloud) 机场资料页：套餐价格、协议与节点参数整理",
    "desc": "二猫云 (ErmaoCloud) 结构化资料档案：收录公开套餐价格（¥20/月起）、IPLC / IEPL 专线、支持协议与尚未核实事项。",
    "path": "airport/ermaocloud/index.html",
    "keywords": "二猫云 (ErmaoCloud) ermaocloud 资料 套餐 价格 自研客户端一键接入 / 标准协议开放度需核实",
    "featured": false
  },
  {
    "title": "二猫云 (ErmaoCloud) 深度评测与核验报告：套餐、线路与注意事项",
    "desc": "二猫云 (ErmaoCloud) 独立评测：严格区分官方公开资料与尚未核实项，拆解月付成本、IPLC / IEPL 专线、客户端支持与购买前检查要点。",
    "path": "review/ermaocloud/index.html",
    "keywords": "二猫云 (ErmaoCloud) 评测 怎么样 价格 套餐 IPLC / IEPL 专线",
    "featured": false
  },
  {
    "title": "WgetCloud (原 GaCloud) 机场资料页：套餐价格、协议与节点参数整理",
    "desc": "WgetCloud (原 GaCloud) 结构化资料档案：收录公开套餐价格（¥59/月起）、多线 BGP + IEPL / Global Accelerator 专线、支持协议与尚未核实事项。",
    "path": "airport/wgetcloud/index.html",
    "keywords": "WgetCloud (原 GaCloud) wgetcloud 资料 套餐 价格 Trojan Shadowsocks V2Ray",
    "featured": false
  },
  {
    "title": "WgetCloud (原 GaCloud) 深度评测与核验报告：套餐、线路与注意事项",
    "desc": "WgetCloud (原 GaCloud) 独立评测：严格区分官方公开资料与尚未核实项，拆解月付成本、多线 BGP + IEPL / Global Accelerator 专线、客户端支持与购买前检查要点。",
    "path": "review/wgetcloud/index.html",
    "keywords": "WgetCloud (原 GaCloud) 评测 怎么样 价格 套餐 多线 BGP + IEPL / Global Accelerator 专线",
    "featured": false
  },
  {
    "title": "机场客户端使用教程中心：Windows、Android、iOS 与 macOS 配置指南",
    "desc": "覆盖 Windows（Clash Verge Rev / v2rayN）、Android（Clash Meta / v2rayNG）、iOS（Shadowrocket 小火箭）与 macOS 的完整机场配置与排错教程。",
    "path": "guides/index.html",
    "keywords": "客户端教程 Windows Android iOS macOS 小火箭 Clash Verge",
    "featured": true
  },
  {
    "title": "Windows 机场使用教程：Clash Verge Rev 与 v2rayN 下载及订阅配置",
    "desc": "2026 Windows 机场客户端完整教程：详解 Clash Verge Rev 与 v2rayN 下载源验证、机场订阅导入、系统代理与 TUN 模式开启步骤。",
    "path": "guides/windows/index.html",
    "keywords": "Windows 机场教程 Clash Verge Rev v2rayN 订阅导入 TUN模式",
    "featured": false
  },
  {
    "title": "Android 安卓机场教程：Clash Meta 与 v2rayNG 导入节点步骤",
    "desc": "Android 手机与平板使用 VPN 机场节点教程：涵盖 Clash Meta for Android 与 v2rayNG 的订阅导入、分流模式选择与后台保活设置。",
    "path": "guides/android/index.html",
    "keywords": "Android 机场教程 安卓梯子 Clash Meta v2rayNG",
    "featured": false
  },
  {
    "title": "iOS 苹果机场教程：Shadowrocket（小火箭）下载与订阅配置说明",
    "desc": "iPhone 与 iPad 使用机场服务教程：说明非大陆区 Apple ID 准备、Shadowrocket 订阅添加、全局路由“配置”分流及自动更新设置。",
    "path": "guides/ios/index.html",
    "keywords": "iOS 机场教程 小火箭 Shadowrocket 苹果手机怎么用梯子",
    "featured": false
  },
  {
    "title": "macOS 机场使用教程：Clash Verge Rev 系统代理与 TUN 模式配置",
    "desc": "MacBook 与 iMac 机场客户端配置教程：涵盖 Apple Silicon/Intel 版本选择、Clash Verge Rev 订阅导入、Helper 安装与终端代理环境变量设置。",
    "path": "guides/macos/index.html",
    "keywords": "macOS 机场教程 Mac 梯子 Clash Verge Rev 终端代理",
    "featured": false
  },
  {
    "title": "机场订阅链接导入教程：分流规则、节点更新与常见报错排查",
    "desc": "通用机场订阅导入排错教程：解决 Failed to fetch、节点全超时、规则分流失效及订阅泄露重置等常见问题。",
    "path": "guides/subscription-setup/index.html",
    "keywords": "机场订阅教程 订阅更新失败 分流规则 节点超时排查",
    "featured": false
  },
  {
    "title": "机场选购指南与深度文章：避坑清单、协议对比与实战经验",
    "desc": "机场维度原创选购指南专栏：解答怎么选靠谱机场、VPN 与机场的区别、如何计算每 GB 成本、AI 节点选择与月付防失联策略。",
    "path": "blog/index.html",
    "keywords": "机场博客 选购指南 避坑文章",
    "featured": true
  },
  {
    "title": "如何挑选靠谱的机场？2026 购买前必查的 6 个核心维度",
    "desc": "摆脱营销话术与虚假测速截图，从计费周期、每 GB 成本、线路架构、协议兼容、备用发布页与多节点分散 6 个维度挑选靠谱机场。",
    "path": "blog/how-to-choose-airport/index.html",
    "keywords": "怎么选机场 机场挑选指南 靠谱机场 梯子避坑",
    "featured": false
  },
  {
    "title": "传统 VPN 与机场有什么区别？普通用户应该如何选择",
    "desc": "深度比较传统商业 VPN 与代理订阅机场在传输协议、分流体验、多设备兼容、价格结构及隐私侧重点上的核心差异。",
    "path": "blog/vpn-vs-airport/index.html",
    "keywords": "VPN和机场的区别 vpn机场 传统vpn 梯子推荐",
    "featured": false
  },
  {
    "title": "如何判断机场套餐是否划算？每 GB 单价、倍率与折算公式详解",
    "desc": "手把手教你核算性价比机场套餐的真实每 GB 成本，揭开倍率流量、季付年付折算以及不限时流量包的常见定价误区。",
    "path": "blog/how-to-calculate-value/index.html",
    "keywords": "性价比机场 每GB单价 节点倍率 机场套餐怎么算划算",
    "featured": false
  },
  {
    "title": "使用 ChatGPT、Claude 与 Gemini 如何选择机场节点？原生 IP 与分流要点",
    "desc": "分析 AI 服务封号与频繁验证常见诱因，讲解如何为 ChatGPT、Claude 和 Gemini 挑选合适地区节点并设置专属客户端分流规则。",
    "path": "blog/ai-node-selection-guide/index.html",
    "keywords": "ChatGPT机场推荐 Claude机场节点 Gemini 梯子 分流",
    "featured": false
  },
  {
    "title": "机场选月付还是年付？降低失联与跑路风险的实用策略",
    "desc": "从行业波动特征、资金安全边际与多服务商备份成本分析：为什么强烈建议机场先月付再考虑短周期续费。",
    "path": "blog/monthly-vs-annual-plan/index.html",
    "keywords": "机场月付还是年付 防止机场跑路 机场备用策略",
    "featured": false
  },
  {
    "title": "机场与 VPN 节点知识百科：专线、协议、倍率与原生 IP 术语解析",
    "desc": "中文机场术语知识百科：深入浅出解释 IPLC/IEPL 专线、SS/Trojan/VLESS/Hysteria 2 协议、流量倍率、订阅链接安全与原生 IP。",
    "path": "glossary/index.html",
    "keywords": "知识百科 术语 IPLC IEPL 倍率 原生IP",
    "featured": false
  },
  {
    "title": "什么是 IPLC 与 IEPL 专线？和普通直连、BGP 中继有什么区别",
    "desc": "通俗解析 IPLC、IEPL 过境专线、BGP 国内中转与公网直连线路在物理路径、晚高峰丢包及价格成本上的区别。",
    "path": "glossary/iplc-iepl/index.html",
    "keywords": "IPLC IEPL 专线机场 BGP中继 直连节点 区别",
    "featured": false
  },
  {
    "title": "Shadowsocks、Trojan、VLESS Reality 与 Hysteria 2 协议有什么区别",
    "desc": "对比 Shadowsocks (SS)、Trojan、VLESS Reality 与 Hysteria 2 四大主流机场代理协议的加密伪装特性、速度表现与客户端支持情况。",
    "path": "glossary/protocols-ss-trojan-vless/index.html",
    "keywords": "Shadowsocks Trojan VLESS Reality Hysteria2 协议区别",
    "featured": false
  },
  {
    "title": "什么是机场节点倍率？1x、2x 与 0.5x 倍率如何影响可用流量",
    "desc": "解释机场节点 1x、2x、0.5x 倍率计费规则及双向统计区别，帮你避免误把高倍率套餐当成高性价比方案。",
    "path": "glossary/traffic-multiplier/index.html",
    "keywords": "机场节点倍率 流量倍率 1x 2x 倍率怎么算",
    "featured": false
  },
  {
    "title": "什么是机场订阅链接？安全保管、重置与防泄漏指南",
    "desc": "介绍机场订阅链接（Subscription URL）的工作原理，为什么绝对不能公开分享，以及发现流量异常消耗后如何重置链接。",
    "path": "glossary/subscription-link/index.html",
    "keywords": "机场订阅链接 Subscription URL 订阅泄露 重置订阅",
    "featured": false
  },
  {
    "title": "什么是原生 IP 与 DNS 解锁？流媒体和 AI 服务识别机制解析",
    "desc": "科普“原生 IP”、“广播 IP”与“DNS 解锁”的区别，解释为什么普通机房节点看不了 Netflix 非自制剧或容易被 AI 平台拒绝访问。",
    "path": "glossary/native-ip-streaming/index.html",
    "keywords": "原生IP 流媒体解锁 DNS解锁 Netflix解锁 ChatGPT IP",
    "featured": false
  },
  {
    "title": "关于我们 - 机场维度（jichangwd.world）",
    "desc": "了解机场维度（jichangwd.world）的建站目标、结构化资料整理方法以及我们坚持的客观透明核验原则。",
    "path": "about/index.html",
    "keywords": "关于机场维度（jichangwd.world） about",
    "featured": false
  },
  {
    "title": "联系方式与勘误反馈",
    "desc": "向机场维度提交套餐价格变动通知、机场域名变更勘误、教程修正建议或技术问题反馈。",
    "path": "contact/index.html",
    "keywords": "联系方式与数据勘误 contact",
    "featured": false
  },
  {
    "title": "编辑政策、资料核验标准与排行榜评分说明",
    "desc": "公开披露机场维度的内容来源、推荐标准、排行榜计算公式、更新机制、商业合作与联盟推广披露原则。",
    "path": "editorial-policy/index.html",
    "keywords": "编辑政策与数据核验标准 editorial-policy",
    "featured": false
  },
  {
    "title": "隐私政策",
    "desc": "机场维度（jichangwd.world）隐私政策：说明纯静态网站的数据收集原则、本地交互与第三方托管日志说明。",
    "path": "privacy-policy/index.html",
    "keywords": "隐私政策 privacy-policy",
    "featured": false
  },
  {
    "title": "免责声明与风险提示",
    "desc": "机场维度免责声明：本站仅提供公开网络技术资料整理与客户端科普教程，不运营任何跨境代理服务器。",
    "path": "disclaimer/index.html",
    "keywords": "免责声明与风险提示 disclaimer",
    "featured": false
  }
];
