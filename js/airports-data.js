// 自动同步自 src/data/airports.ts，请勿手工重复维护价格数据
window.JICHANG_AIRPORTS = [
  {
    "id": "breezenet",
    "name": "微风网络 Breezenet",
    "slug": "breezenet",
    "tagline": "IEPL/IPLC 专线网络 · ¥8/月起享 200GB 大流量与 VLESS 协议",
    "description": "微风网络 Breezenet 主打低门槛 IEPL/IPLC 专线架构，月付 ¥8 起即可获得 200GB 起步月度流量，支持 VLESS、Shadowsocks 与 Trojan 多协议及 4–6 台设备并发，适合新手与大流量日常用户。",
    "officialUrlNote": "可通过下方推广直达链接访问最新官方注册入口",
    "affiliateUrl": "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    "couponCode": "weifeng90",
    "startingPrice": 8,
    "currency": "CNY",
    "lineType": "IEPL / IPLC 专线",
    "plans": [
      {
        "id": "breezenet-starter",
        "name": "微风入门版",
        "price": 8,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥8/月）",
        "trafficGb": 200,
        "multiplier": 1,
        "multiplierNote": "按参考资料标准 1x 估算（具体倍率以面板为准）",
        "monthlyEquivalentPrice": 8,
        "monthlyEquivalentTrafficGb": 200,
        "verifiedForValueRanking": true,
        "notes": "500 Mbps 端口参考，4 台设备并发，优惠码 weifeng90"
      },
      {
        "id": "breezenet-pro",
        "name": "微风进阶版",
        "price": 18,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥18/月）",
        "trafficGb": 500,
        "multiplier": 1,
        "multiplierNote": "按参考资料标准 1x 估算",
        "monthlyEquivalentPrice": 18,
        "monthlyEquivalentTrafficGb": 500,
        "verifiedForValueRanking": true,
        "notes": "1000 Mbps 端口参考，6 台设备并发"
      }
    ],
    "protocols": [
      "VLESS",
      "Shadowsocks",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT Plus",
      "Claude 3.5 Sonnet",
      "Perplexity",
      "Midjourney"
    ],
    "streamingSupport": [
      "Netflix 4K",
      "Disney+",
      "YouTube 4K",
      "TikTok"
    ],
    "advantages": [
      "¥8/月超低月付起步，提供高达 200GB 流量配额",
      "IEPL/IPLC 专线架构，兼顾低门槛与多协议兼容",
      "支持 VLESS / SS / Trojan 三种主流协议，专属优惠码 weifeng90"
    ],
    "disadvantages": [
      "入门版在特大促销期热门节点可能需要智能排队或切换备用区",
      "本站尚未实测其晚高峰跨网实时吞吐率"
    ],
    "precautions": [
      "首次购买建议先选 ¥8 入门月付测试本地宽带连通性，结算时留意优惠码 weifeng90 是否有效。",
      "若重度使用 AI 工具，建议在客户端分流规则中锁定日本或新加坡节点。"
    ],
    "suitableFor": [
      "低预算性价比",
      "新手入门",
      "大流量 4K 观影",
      "AI 办公"
    ],
    "categories": [
      "budget",
      "beginner",
      "streaming",
      "ai",
      "stable"
    ],
    "sources": [
      "公开收录资料整理自 jiediantuijian.shop（2026-12-01）与品牌推广页参数"
    ],
    "unverifiedFields": [
      "本站实测晚高峰延迟与丢包率（尚未核实）",
      "优惠码实时折扣比例与节点倍率明细（尚未核实）"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "testStatusLabel": "公开参考资料（未含本站实测）",
    "transparencyMetrics": {
      "architectureScore": 32,
      "valueClarityScore": 35,
      "compatibilityScore": 30
    }
  },
  {
    "id": "muguang",
    "name": "暮光网络",
    "slug": "muguang",
    "tagline": "专线节点架构 · ¥20/月起 120GB 配额与 VLESS 协议",
    "description": "暮光网络采用专线节点架构并全面支持 VLESS 与 Shadowsocks 协议，基础月付 ¥20 提供 120GB 月度流量，进阶档 ¥38 提供 300GB 流量，覆盖亚太及欧美常用地区。",
    "officialUrlNote": "可通过下方推广直达链接访问最新官方注册入口",
    "affiliateUrl": "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    "startingPrice": 20,
    "currency": "CNY",
    "lineType": "专线节点架构",
    "plans": [
      {
        "id": "muguang-basic",
        "name": "专线基础月付",
        "price": 20,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥20/月）",
        "trafficGb": 120,
        "multiplier": 1,
        "multiplierNote": "按参考资料标准 1x 估算",
        "monthlyEquivalentPrice": 20,
        "monthlyEquivalentTrafficGb": 120,
        "verifiedForValueRanking": true,
        "notes": "500 Mbps 端口参考，4 台设备并发"
      },
      {
        "id": "muguang-pro",
        "name": "海量进阶月付",
        "price": 38,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥38/月）",
        "trafficGb": 300,
        "multiplier": 1,
        "multiplierNote": "按参考资料标准 1x 估算",
        "monthlyEquivalentPrice": 38,
        "monthlyEquivalentTrafficGb": 300,
        "verifiedForValueRanking": true,
        "notes": "800 Mbps 端口参考，6 台设备并发"
      }
    ],
    "protocols": [
      "VLESS",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "德国"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube Premium"
    ],
    "advantages": [
      "专线节点架构搭配 VLESS 协议，兼顾传输隐蔽性与稳定性",
      "¥20/120GB 与 ¥38/300GB 月付梯度清晰，无需长周期绑定",
      "覆盖港台日新美德常用区域，满足视频与 AI 日常使用"
    ],
    "disadvantages": [
      "设备并发限制为 4–6 台，无免费长期试用",
      "当前无公开专属折扣码记录"
    ],
    "precautions": [
      "使用 VLESS 协议时请确保客户端内核为 Clash Meta (Mihomo)、v2rayN 或 Shadowrocket 最新版本。",
      "建议月付起步验证当地运营商晚高峰表现。"
    ],
    "suitableFor": [
      "月付稳妥型用户",
      "VLESS 协议偏好者",
      "日常追剧与 AI 辅助"
    ],
    "categories": [
      "budget",
      "beginner",
      "streaming",
      "stable"
    ],
    "sources": [
      "公开收录资料整理自 jiediantuijian.shop（2026-12-01）与品牌推广页参数"
    ],
    "unverifiedFields": [
      "本站实测晚高峰延迟与速度（尚未核实）",
      "特殊地区节点倍率规则（尚未核实）"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "testStatusLabel": "公开参考资料（未含本站实测）",
    "transparencyMetrics": {
      "architectureScore": 30,
      "valueClarityScore": 31,
      "compatibilityScore": 28
    }
  },
  {
    "id": "feimaoyun",
    "name": "飞猫云",
    "slug": "feimaoyun",
    "tagline": "IEPL/IPLC 与优质中转融合 · 年付折算约 ¥7/月起享 150GB",
    "description": "飞猫云采用 IEPL/IPLC 专线与优质双线中转混合调度，年付折算约 ¥7/月（¥84/年估算参考）享 150GB/月流量，纯月付 ¥16/月享 350GB 流量，支持 Shadowsocks 与 Trojan 协议。",
    "officialUrlNote": "可通过下方推广直达链接访问最新官方注册入口",
    "affiliateUrl": "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    "couponCode": "flycat888",
    "startingPrice": 7,
    "currency": "CNY",
    "lineType": "IEPL/IPLC / 优质中转线路",
    "plans": [
      {
        "id": "feimaoyun-annual",
        "name": "特惠年付折算档",
        "price": 84,
        "currency": "CNY",
        "billingCycle": "annual",
        "billingLabel": "年付折算（约 ¥7/月，参考年付 ¥84）",
        "trafficGb": 150,
        "multiplier": 1,
        "multiplierNote": "按参考资料标准 1x 估算",
        "monthlyEquivalentPrice": 7,
        "monthlyEquivalentTrafficGb": 150,
        "verifiedForValueRanking": true,
        "notes": "400 Mbps 端口参考，4 台设备并发，优惠码 flycat888；注意此为年付折算价格"
      },
      {
        "id": "feimaoyun-monthly",
        "name": "畅享月付版",
        "price": 16,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥16/月）",
        "trafficGb": 350,
        "multiplier": 1,
        "multiplierNote": "按参考资料标准 1x 估算",
        "monthlyEquivalentPrice": 16,
        "monthlyEquivalentTrafficGb": 350,
        "verifiedForValueRanking": true,
        "notes": "800 Mbps 端口参考，6 台设备并发，双线冗余智能调度"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Gemini"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K"
    ],
    "advantages": [
      "月付 ¥16 即可获得 350GB 大流量，单 GB 参考成本极低（约 ¥0.046/GB）",
      "双线中转与 IEPL/IPLC 混合调度，兼顾成本与基础稳定性",
      "提供优惠码 flycat888，支持 Shadowsocks/Trojan 通用订阅"
    ],
    "disadvantages": [
      "约 ¥7/月为年付折算口径，纯按月付需选择 ¥16 畅享月付版",
      "冷门小众国家节点较少，主要集中于常用五大区"
    ],
    "precautions": [
      "新手初次体验建议直接选 ¥16 畅享月付版试错，确认满意后再考虑年付折算档。",
      "冷门欧非南美地区需求用户购买前请先核对节点清单。"
    ],
    "suitableFor": [
      "高性价比大流量",
      "新手月付试错",
      "日常流媒体观影"
    ],
    "categories": [
      "beginner",
      "budget",
      "streaming"
    ],
    "sources": [
      "公开收录资料整理自 jiediantuijian.shop（2026-12-01）与品牌推广页参数"
    ],
    "unverifiedFields": [
      "本站实测晚高峰速率与丢包率（尚未核实）",
      "年付实付总额以官网结算页实时显示为准（尚未核实）"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "testStatusLabel": "公开参考资料（未含本站实测）",
    "transparencyMetrics": {
      "architectureScore": 28,
      "valueClarityScore": 34,
      "compatibilityScore": 28
    }
  },
  {
    "id": "wuyou",
    "name": "无忧",
    "slug": "wuyou",
    "tagline": "真实 IPLC 专线链路 · ¥19/月起 100GB 均衡配额",
    "description": "无忧（无忧链接）主打纯正 IPLC 内网专线传输，基础版 ¥19/月提供 100GB 流量，进阶版 ¥36/月提供 260GB 流量，支持 Shadowsocks 与 V2Ray 协议，兼顾专线稳定性与亲民月付门槛。",
    "officialUrlNote": "可通过下方推广直达链接访问最新官方注册入口",
    "affiliateUrl": "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    "couponCode": "wuyou666",
    "startingPrice": 19,
    "currency": "CNY",
    "lineType": "IPLC 专线",
    "plans": [
      {
        "id": "wuyou-basic",
        "name": "无忧基础版",
        "price": 19,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥19/月）",
        "trafficGb": 100,
        "multiplier": 1,
        "multiplierNote": "按参考资料标准 1x 估算",
        "monthlyEquivalentPrice": 19,
        "monthlyEquivalentTrafficGb": 100,
        "verifiedForValueRanking": true,
        "notes": "400 Mbps 端口参考，4 台设备并发，优惠码 wuyou666"
      },
      {
        "id": "wuyou-pro",
        "name": "无忧进阶版",
        "price": 36,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥36/月）",
        "trafficGb": 260,
        "multiplier": 1,
        "multiplierNote": "按参考资料标准 1x 估算",
        "monthlyEquivalentPrice": 36,
        "monthlyEquivalentTrafficGb": 260,
        "verifiedForValueRanking": true,
        "notes": "800 Mbps 端口参考，6 台设备并发"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "V2Ray"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude"
    ],
    "streamingSupport": [
      "Netflix",
      "YouTube Premium"
    ],
    "advantages": [
      "¥19/月亲民起步即可体验 IPLC 专线架构",
      "支持 Shadowsocks 与 V2Ray 多协议，客户端兼容广",
      "支持专属优惠码 wuyou666"
    ],
    "disadvantages": [
      "基础版参考带宽上限（400 Mbps）低于千兆高阶专线档",
      "节点地区集中于五大主流地区，冷门区较少"
    ],
    "precautions": [
      "适用于日常办公、查资料与常规高清视频；若有极高带宽并发需求可评估 ¥36 进阶版。"
    ],
    "suitableFor": [
      "低门槛专线尝试",
      "日常办公学习",
      "新手月付用户"
    ],
    "categories": [
      "budget",
      "stable",
      "beginner"
    ],
    "sources": [
      "公开收录资料整理自 jiediantuijian.shop（2026-12-01）与品牌推广页参数"
    ],
    "unverifiedFields": [
      "本站实测晚高峰延迟与速度（尚未核实）",
      "优惠码 wuyou666 实时折扣额度（尚未核实）"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "testStatusLabel": "公开参考资料（未含本站实测）",
    "transparencyMetrics": {
      "architectureScore": 31,
      "valueClarityScore": 31,
      "compatibilityScore": 27
    }
  },
  {
    "id": "lingmao",
    "name": "灵猫",
    "slug": "lingmao",
    "tagline": "真实 IPLC 专线网络 · ¥25/月起 150GB 充足月度流量",
    "description": "灵猫采用 IPLC 物理专线架构，基础档 ¥25/月提供 150GB 流量，旗舰档 ¥48/月提供 350GB 流量，覆盖亚太及欧洲主要枢纽，主打低延迟与原生流媒体及 AI 工具解锁。",
    "officialUrlNote": "可通过下方推广直达链接访问最新官方注册入口",
    "affiliateUrl": "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    "startingPrice": 25,
    "currency": "CNY",
    "lineType": "IPLC 专线",
    "plans": [
      {
        "id": "lingmao-iplc",
        "name": "IPLC 专线版",
        "price": 25,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥25/月）",
        "trafficGb": 150,
        "multiplier": 1,
        "multiplierNote": "按参考资料标准 1x 估算",
        "monthlyEquivalentPrice": 25,
        "monthlyEquivalentTrafficGb": 150,
        "verifiedForValueRanking": true,
        "notes": "500 Mbps 端口参考，4 台设备并发"
      },
      {
        "id": "lingmao-flagship",
        "name": "旗舰大流量版",
        "price": 48,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥48/月）",
        "trafficGb": 350,
        "multiplier": 1,
        "multiplierNote": "按参考资料标准 1x 估算",
        "monthlyEquivalentPrice": 48,
        "monthlyEquivalentTrafficGb": 350,
        "verifiedForValueRanking": true,
        "notes": "1000 Mbps 端口参考，6 台设备并发"
      }
    ],
    "protocols": [
      "Trojan",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Midjourney"
    ],
    "streamingSupport": [
      "Netflix 4K",
      "Disney+",
      "YouTube 4K"
    ],
    "advantages": [
      "IPLC 专线架构叠加 Trojan/SS 标准协议，兼容各类客户端",
      "¥25/150GB 单 GB 成本约 ¥0.167，在专线阵营中较为均衡",
      "公开资料标注原生流媒体与主流 AI 工具解锁齐全"
    ],
    "disadvantages": [
      "¥25 起步月费高于百元内中转入门机场",
      "暂无公开常驻折扣码"
    ],
    "precautions": [
      "AI 与流媒体原生解锁状态随上游 IP 动态变化，建议先月付核验后再长期使用。"
    ],
    "suitableFor": [
      "稳定性优先专线用户",
      "AI 与流媒体兼顾",
      "中度流量月付"
    ],
    "categories": [
      "stable",
      "premium",
      "streaming",
      "ai"
    ],
    "sources": [
      "公开收录资料整理自 jiediantuijian.shop（2026-12-01）与品牌推广页参数"
    ],
    "unverifiedFields": [
      "本站实测晚高峰速度与丢包率（尚未核实）",
      "各地区节点具体倍率（尚未核实）"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "testStatusLabel": "公开参考资料（未含本站实测）",
    "transparencyMetrics": {
      "architectureScore": 32,
      "valueClarityScore": 30,
      "compatibilityScore": 28
    }
  },
  {
    "id": "flashleap",
    "name": "闪跃 FlashLeap",
    "slug": "flashleap",
    "tagline": "IPLC 纯专线骨干 · ¥24/月起 150GB 大流量与低延迟导向",
    "description": "闪跃 FlashLeap 定位纯 IPLC 专线骨干机场，拒绝混杂廉价公网线路，¥24/月起提供 150GB 流量，进阶版 ¥46/月提供 360GB 流量，支持 Trojan 与 Shadowsocks 协议。",
    "officialUrlNote": "可通过下方推广直达链接访问最新官方注册入口",
    "affiliateUrl": "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    "couponCode": "shanyue",
    "startingPrice": 24,
    "currency": "CNY",
    "lineType": "IPLC 纯专线",
    "plans": [
      {
        "id": "flashleap-basic",
        "name": "纯专线入门版",
        "price": 24,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥24/月）",
        "trafficGb": 150,
        "multiplier": 1,
        "multiplierNote": "按参考资料标准 1x 估算",
        "monthlyEquivalentPrice": 24,
        "monthlyEquivalentTrafficGb": 150,
        "verifiedForValueRanking": true,
        "notes": "500 Mbps 端口参考，4 台设备并发，优惠码 shanyue"
      },
      {
        "id": "flashleap-pro",
        "name": "纯专线进阶版",
        "price": 46,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥46/月）",
        "trafficGb": 360,
        "multiplier": 1,
        "multiplierNote": "按参考资料标准 1x 估算",
        "monthlyEquivalentPrice": 46,
        "monthlyEquivalentTrafficGb": 360,
        "verifiedForValueRanking": true,
        "notes": "1000 Mbps 端口参考，6 台设备并发"
      }
    ],
    "protocols": [
      "Trojan",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "韩国"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "streamingSupport": [
      "Netflix 4K",
      "Disney+",
      "YouTube Premium"
    ],
    "advantages": [
      "主打纯 IPLC 专线骨干与低延迟路由，包含韩国节点",
      "¥24/150GB 档折算 ¥0.160/GB，支持优惠码 shanyue",
      "Trojan 与 SS 协议通吃电脑、手机与软路由"
    ],
    "disadvantages": [
      "促销活动期部分热门节点或限量套餐可能需要关注库存",
      "本站尚未对游戏联机实际 Ping 值做实测"
    ],
    "precautions": [
      "如需外服低延迟联机，请在购买 ¥24 入门版后实测本地到香港/日本/韩国入口的抖动。"
    ],
    "suitableFor": [
      "低延迟专线需求",
      "流媒体与 AI 用户",
      "日韩美节点偏好者"
    ],
    "categories": [
      "stable",
      "premium",
      "streaming"
    ],
    "sources": [
      "公开收录资料整理自 jiediantuijian.shop（2026-12-01）与品牌推广页参数"
    ],
    "unverifiedFields": [
      "本站实测外服延迟与晚高峰吞吐（尚未核实）",
      "优惠码 shanyue 实时有效期（尚未核实）"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "testStatusLabel": "公开参考资料（未含本站实测）",
    "transparencyMetrics": {
      "architectureScore": 33,
      "valueClarityScore": 31,
      "compatibilityScore": 28
    }
  },
  {
    "id": "firefly",
    "name": "萤火虫（Firefly）",
    "slug": "firefly",
    "tagline": "优质线路保障 · 年付折算约 ¥8/月起与 VLESS 协议",
    "description": "萤火虫（Firefly）采用优质优化线路与 VLESS 协议，年付折算约 ¥8/月（参考年付 ¥96/年，每月 60GB），标准月付 ¥16/月享 160GB 流量，适合轻中度网页查阅与 AI 工具使用。",
    "officialUrlNote": "可通过下方推广直达链接访问最新官方注册入口",
    "affiliateUrl": "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    "couponCode": "firefly",
    "startingPrice": 8,
    "currency": "CNY",
    "lineType": "优质优化线路",
    "plans": [
      {
        "id": "firefly-annual",
        "name": "特惠年付折算档",
        "price": 96,
        "currency": "CNY",
        "billingCycle": "annual",
        "billingLabel": "年付折算（约 ¥8/月，参考年付 ¥96）",
        "trafficGb": 60,
        "multiplier": 1,
        "multiplierNote": "按参考资料标准 1x 估算",
        "monthlyEquivalentPrice": 8,
        "monthlyEquivalentTrafficGb": 60,
        "verifiedForValueRanking": true,
        "notes": "300 Mbps 端口参考，3 台设备并发，优惠码 firefly；注意此为年付折算"
      },
      {
        "id": "firefly-monthly",
        "name": "标准月付版",
        "price": 16,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥16/月）",
        "trafficGb": 160,
        "multiplier": 1,
        "multiplierNote": "按参考资料标准 1x 估算",
        "monthlyEquivalentPrice": 16,
        "monthlyEquivalentTrafficGb": 160,
        "verifiedForValueRanking": true,
        "notes": "600 Mbps 端口参考，5 台设备并发"
      }
    ],
    "protocols": [
      "VLESS",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "3–5 台设备",
    "aiSupport": [
      "ChatGPT",
      "Gemini"
    ],
    "streamingSupport": [
      "Netflix",
      "YouTube"
    ],
    "advantages": [
      "标准月付 ¥16 即享 160GB（¥0.10/GB），且支持 VLESS 现代协议",
      "另有年付折算约 ¥8/月轻量档供备用选择，支持优惠码 firefly",
      "门槛温和，适合学生党与文字科研查阅"
    ],
    "disadvantages": [
      "特惠年付档仅含 60GB/月与 3 台设备，不适合重度 4K 视频用户",
      "非全 IPLC 专线定位，跨网晚高峰表现需按月实测"
    ],
    "precautions": [
      "区分 ¥8 年付折算档与 ¥16 标准月付档，首次尝试推荐选 ¥16 月付版。"
    ],
    "suitableFor": [
      "低预算轻中度用户",
      "学生党科研查资料",
      "备用节点"
    ],
    "categories": [
      "budget",
      "beginner"
    ],
    "sources": [
      "公开收录资料整理自 jiediantuijian.shop（2026-12-01）与品牌推广页参数"
    ],
    "unverifiedFields": [
      "本站实测晚高峰稳定性（尚未核实）",
      "年付实付金额以官网实时结算为准（尚未核实）"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "testStatusLabel": "公开参考资料（未含本站实测）",
    "transparencyMetrics": {
      "architectureScore": 26,
      "valueClarityScore": 33,
      "compatibilityScore": 27
    }
  },
  {
    "id": "kuajiecloud",
    "name": "跨界",
    "slug": "kuajiecloud",
    "tagline": "全专线网络架构 · ¥20/月起 120GB 与轻量 Shadowsocks 协议",
    "description": "跨界（跨界云）突出全专线网络架构设计，不使用廉价公网直连，基础版 ¥20/月提供 120GB 流量，旗舰版 ¥42/月提供 320GB 流量，采用轻量 Shadowsocks 协议以降低移动设备功耗。",
    "officialUrlNote": "可通过下方推广直达链接访问最新官方注册入口",
    "affiliateUrl": "https://vip02.kuajieaff.com/#/?code=CpJKZicY",
    "startingPrice": 20,
    "currency": "CNY",
    "lineType": "全专线架构",
    "plans": [
      {
        "id": "kuajie-basic",
        "name": "全专线基础版",
        "price": 20,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥20/月）",
        "trafficGb": 120,
        "multiplier": 1,
        "multiplierNote": "按参考资料标准 1x 估算",
        "monthlyEquivalentPrice": 20,
        "monthlyEquivalentTrafficGb": 120,
        "verifiedForValueRanking": true,
        "notes": "500 Mbps 端口参考，4 台设备并发"
      },
      {
        "id": "kuajie-flagship",
        "name": "全专线旗舰版",
        "price": 42,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥42/月）",
        "trafficGb": 320,
        "multiplier": 1,
        "multiplierNote": "按参考资料标准 1x 估算",
        "monthlyEquivalentPrice": 42,
        "monthlyEquivalentTrafficGb": 320,
        "verifiedForValueRanking": true,
        "notes": "1000 Mbps 端口参考，6 台设备并发"
      }
    ],
    "protocols": [
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "德国"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K"
    ],
    "advantages": [
      "¥20/月起即采用全专线架构，单 GB 参考成本约 ¥0.167",
      "Shadowsocks 协议极为轻量，手机端与路由器端省电兼容好",
      "提供 120GB 与 320GB 两档清晰月付选择"
    ],
    "disadvantages": [
      "仅主推 Shadowsocks 单协议，部分偏好 VLESS 的用户选择余地较少",
      "热门月付档偶有售罄需等补货"
    ],
    "precautions": [
      "购买前确认你使用的客户端完整支持其面板提供的 Shadowsocks 加密方式（如 SS2022/AEAD）。"
    ],
    "suitableFor": [
      "全专线性价比偏好",
      "路由器/移动端轻功耗用户",
      "流媒体观影"
    ],
    "categories": [
      "stable",
      "premium",
      "streaming"
    ],
    "sources": [
      "公开收录资料整理自 jiediantuijian.shop（2026-12-01）与品牌推广页参数"
    ],
    "unverifiedFields": [
      "本站实测晚高峰速率（尚未核实）",
      "具体 SS 加密套件版本与节点倍率（尚未核实）"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "testStatusLabel": "公开参考资料（未含本站实测）",
    "transparencyMetrics": {
      "architectureScore": 31,
      "valueClarityScore": 31,
      "compatibilityScore": 25
    }
  },
  {
    "id": "yinxingren",
    "name": "隐形人",
    "slug": "yinxingren",
    "tagline": "IEPL 纯专线架构 · ¥24/月起 144GB 流量与多协议双 ISP 落地",
    "description": "隐形人采用 IEPL 纯专线架构，入门版 ¥24/月提供 144GB 流量（5 台设备并发），主力版 ¥48/月提供 350GB 流量（8 台设备并发），支持 Shadowsocks、Trojan 与 Hysteria 2 三协议。",
    "officialUrlNote": "可通过下方推广直达链接访问最新官方注册入口",
    "affiliateUrl": "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    "couponCode": "yxr888",
    "startingPrice": 24,
    "currency": "CNY",
    "lineType": "IEPL 纯专线",
    "plans": [
      {
        "id": "yinxingren-starter",
        "name": "纯专线入门版",
        "price": 24,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥24/月）",
        "trafficGb": 144,
        "multiplier": 1,
        "multiplierNote": "按参考资料标准 1x 估算",
        "monthlyEquivalentPrice": 24,
        "monthlyEquivalentTrafficGb": 144,
        "verifiedForValueRanking": true,
        "notes": "500 Mbps 端口参考，5 台设备并发，优惠码 yxr888"
      },
      {
        "id": "yinxingren-pro",
        "name": "纯专线主力版",
        "price": 48,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥48/月）",
        "trafficGb": 350,
        "multiplier": 1,
        "multiplierNote": "按参考资料标准 1x 估算",
        "monthlyEquivalentPrice": 48,
        "monthlyEquivalentTrafficGb": 350,
        "verifiedForValueRanking": true,
        "notes": "1000 Mbps 端口参考，8 台设备并发"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan",
      "Hysteria2"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "韩国"
    ],
    "deviceLimit": "5–8 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude 3.5",
      "Midjourney",
      "Gemini",
      "Copilot"
    ],
    "streamingSupport": [
      "Netflix 4K",
      "Disney+",
      "YouTube Premium",
      "HBO Max"
    ],
    "advantages": [
      "IEPL 纯专线叠加 5–8 台设备高并发，适合多设备个人与工作室",
      "支持 Shadowsocks / Trojan / Hysteria 2 协议，弱网抗干扰能力强",
      "公开资料突出 AI 与流媒体双 ISP 原生落地，支持优惠码 yxr888"
    ],
    "disadvantages": [
      "¥24 起步月费高于百元内中转入门品牌",
      "不支持无限制免费试用"
    ],
    "precautions": [
      "Hysteria 2 协议在部分地区宽带可能受到 UDP QoS 限制，如遇限速请切换 Trojan 或 SS 节点。"
    ],
    "suitableFor": [
      "高端纯专线需求",
      "AI 重度开发者",
      "多设备家庭/工作室"
    ],
    "categories": [
      "premium",
      "stable",
      "ai",
      "streaming"
    ],
    "sources": [
      "公开收录资料整理自 jiediantuijian.shop（2026-12-01）与品牌推广页参数"
    ],
    "unverifiedFields": [
      "本站实测晚高峰丢包与下载吞吐（尚未核实）",
      "双 ISP 落地节点具体覆盖列表（尚未核实）"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "testStatusLabel": "公开参考资料（未含本站实测）",
    "transparencyMetrics": {
      "architectureScore": 34,
      "valueClarityScore": 30,
      "compatibilityScore": 30
    }
  },
  {
    "id": "feiv",
    "name": "飞V",
    "slug": "feiv",
    "tagline": "¥4.9/月超低起步价 · 优化线路与罕见不限时按量套餐",
    "description": "飞V以极低试错门槛著称，轻量入门月付仅 ¥4.9/月（100GB），另提供 ¥29/200GB 不限时海量流量包（不清零），采用 Trojan 主流安全协议，非常适合超低预算用户与断连应急备用。",
    "officialUrlNote": "可通过下方推广直达链接访问最新官方注册入口",
    "affiliateUrl": "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    "startingPrice": 4.9,
    "currency": "CNY",
    "lineType": "优化线路",
    "plans": [
      {
        "id": "feiv-lite",
        "name": "轻量入门版",
        "price": 4.9,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥4.9/月）",
        "trafficGb": 100,
        "multiplier": 1,
        "multiplierNote": "按参考资料标准 1x 估算",
        "monthlyEquivalentPrice": 4.9,
        "monthlyEquivalentTrafficGb": 100,
        "verifiedForValueRanking": true,
        "notes": "300 Mbps 端口参考，3 台设备并发"
      },
      {
        "id": "feiv-onetime",
        "name": "不限时海量版",
        "price": 29,
        "currency": "CNY",
        "billingCycle": "one-time",
        "billingLabel": "不限时按量（¥29 / 200GB）",
        "trafficGb": 200,
        "multiplier": 1,
        "multiplierNote": "不限时流量包不清零，按规则不混入月付性价比自动排序",
        "monthlyEquivalentPrice": null,
        "monthlyEquivalentTrafficGb": null,
        "verifiedForValueRanking": false,
        "notes": "500 Mbps 端口参考，5 台设备并发，适合作为第二备用订阅"
      }
    ],
    "protocols": [
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "3–5 台设备",
    "aiSupport": [
      "ChatGPT",
      "Gemini"
    ],
    "streamingSupport": [
      "Netflix",
      "YouTube"
    ],
    "advantages": [
      "¥4.9/月 100GB 月付门槛极低，试错成本接近于零",
      "提供 ¥29 / 200GB 永久不清零不限时包，极适合做备用机场",
      "采用通用 Trojan 协议，兼容所有常见开源客户端"
    ],
    "disadvantages": [
      "优化线路定位并非高端 IPLC 专线，晚高峰带宽上限（300–500 Mbps）相对保守",
      "节点数量相对精简，入门档限 3 台设备"
    ],
    "precautions": [
      "不限时套餐适合低频应急备用；若长期高强度看 4K 视频，建议搭配高带宽专线主力机场。"
    ],
    "suitableFor": [
      "极低预算入门",
      "备用不限时订阅",
      "轻量网页查询"
    ],
    "categories": [
      "budget",
      "beginner"
    ],
    "sources": [
      "公开收录资料整理自 jiediantuijian.shop（2026-12-01）与品牌推广页参数"
    ],
    "unverifiedFields": [
      "本站实测晚高峰速度表现（尚未核实）",
      "不限时包实际有效期边界条款（尚未核实）"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "testStatusLabel": "公开参考资料（未含本站实测）",
    "transparencyMetrics": {
      "architectureScore": 24,
      "valueClarityScore": 34,
      "compatibilityScore": 28
    }
  },
  {
    "id": "laddercloud",
    "name": "梯子云 LadderCloud",
    "slug": "laddercloud",
    "tagline": "优化中转与专线结合 · ¥25/月起 125GB 至 500GB 弹性流量",
    "description": "梯子云 LadderCloud 结合优化中转与专线路由，基础档 ¥25/月提供 125GB，海量专线版 ¥48/月提供 350GB（最高可扩展至 500GB 方案），支持 Trojan 与 Shadowsocks 协议。",
    "officialUrlNote": "可通过下方推广直达链接访问最新官方注册入口",
    "affiliateUrl": "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    "startingPrice": 25,
    "currency": "CNY",
    "lineType": "优化中转 / 专线结合",
    "plans": [
      {
        "id": "ladder-basic",
        "name": "中转基础版",
        "price": 25,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥25/月）",
        "trafficGb": 125,
        "multiplier": 1,
        "multiplierNote": "按参考资料标准 1x 估算",
        "monthlyEquivalentPrice": 25,
        "monthlyEquivalentTrafficGb": 125,
        "verifiedForValueRanking": true,
        "notes": "500 Mbps 端口参考，4 台设备并发"
      },
      {
        "id": "ladder-pro",
        "name": "海量专线版",
        "price": 48,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥48/月）",
        "trafficGb": 350,
        "multiplier": 1,
        "multiplierNote": "按参考资料标准 1x 估算",
        "monthlyEquivalentPrice": 48,
        "monthlyEquivalentTrafficGb": 350,
        "verifiedForValueRanking": true,
        "notes": "1000 Mbps 端口参考，6 台设备并发（支持最高 500GB 高阶方案）"
      }
    ],
    "protocols": [
      "Trojan",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "德国"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "streamingSupport": [
      "Netflix 4K",
      "Disney+",
      "YouTube 4K"
    ],
    "advantages": [
      "中转与专线混合架构，兼顾大流量下载需求与多区覆盖",
      "进阶版提供 1000 Mbps 端口参考及 6 台并发，弹性空间大",
      "支持 Trojan 与 SS 通用协议"
    ],
    "disadvantages": [
      "基础月付 ¥25/125GB（¥0.20/GB）起步价略高于部分平价专线",
      "暂无公开常驻折扣码"
    ],
    "precautions": [
      "适合需要较高流量上限和大文件下载场景的用户；轻度用户对比基础单价后可按需选择。"
    ],
    "suitableFor": [
      "大流量下载需求",
      "多设备共用",
      "流媒体与日常稳定使用"
    ],
    "categories": [
      "streaming",
      "stable"
    ],
    "sources": [
      "公开收录资料整理自 jiediantuijian.shop（2026-12-01）与品牌推广页参数"
    ],
    "unverifiedFields": [
      "本站实测晚高峰下载吞吐（尚未核实）",
      "500GB 最高档位具体实时定价（尚未核实）"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "testStatusLabel": "公开参考资料（未含本站实测）",
    "transparencyMetrics": {
      "architectureScore": 29,
      "valueClarityScore": 28,
      "compatibilityScore": 28
    }
  },
  {
    "id": "wavenet",
    "name": "浪网 WaveNet",
    "slug": "wavenet",
    "tagline": "自研客户端优化线路 · ¥30/月起 150GB 高流量与 VLESS/Trojan 协议",
    "description": "浪网 WaveNet 主打自研客户端优化线路与 VLESS/Trojan 双协议，基础版 ¥30/月提供 150GB 流量（5 台设备），旗舰版 ¥58/月提供 360GB 流量（8 台设备），定位注重抗干扰能力的中进阶用户。",
    "officialUrlNote": "可通过下方推广直达链接访问最新官方注册入口",
    "affiliateUrl": "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    "startingPrice": 30,
    "currency": "CNY",
    "lineType": "自研客户端优化线路",
    "plans": [
      {
        "id": "wavenet-basic",
        "name": "自研优化版",
        "price": 30,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥30/月）",
        "trafficGb": 150,
        "multiplier": 1,
        "multiplierNote": "按参考资料标准 1x 估算",
        "monthlyEquivalentPrice": 30,
        "monthlyEquivalentTrafficGb": 150,
        "verifiedForValueRanking": true,
        "notes": "600 Mbps 端口参考，5 台设备并发"
      },
      {
        "id": "wavenet-flagship",
        "name": "自研旗舰版",
        "price": 58,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥58/月）",
        "trafficGb": 360,
        "multiplier": 1,
        "multiplierNote": "按参考资料标准 1x 估算",
        "monthlyEquivalentPrice": 58,
        "monthlyEquivalentTrafficGb": 360,
        "verifiedForValueRanking": true,
        "notes": "1000 Mbps 端口参考，8 台设备并发"
      }
    ],
    "protocols": [
      "VLESS",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "德国"
    ],
    "deviceLimit": "5–8 台设备",
    "aiSupport": [
      "ChatGPT Plus",
      "Claude 3.5 Sonnet",
      "Perplexity"
    ],
    "streamingSupport": [
      "Netflix 4K",
      "Disney+",
      "YouTube 4K"
    ],
    "advantages": [
      "同时支持 VLESS/Trojan 标准协议与自研客户端优化路线",
      "入门即享 5 台设备并发（旗舰版 8 台），覆盖欧亚美 7 大常用地区",
      "在抗干扰与 AI 服务适配方面定位清晰"
    ],
    "disadvantages": [
      "¥30 起步月费面向中进阶用户，低于 ¥20 预算区间不适用",
      "本站尚未实测自研客户端与第三方客户端的速度差异"
    ],
    "precautions": [
      "如果你习惯使用 Clash Verge Rev 或软路由，购买前请确认通用订阅链接的完整导入支持。"
    ],
    "suitableFor": [
      "进阶稳定用户",
      "AI 与跨境办公",
      "多设备并发需求"
    ],
    "categories": [
      "premium",
      "stable",
      "streaming",
      "ai"
    ],
    "sources": [
      "公开收录资料整理自 jiediantuijian.shop（2026-12-01）与品牌推广页参数"
    ],
    "unverifiedFields": [
      "本站实测晚高峰速率与丢包（尚未核实）",
      "自研客户端功能细节与第三方订阅限制（尚未核实）"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "testStatusLabel": "公开参考资料（未含本站实测）",
    "transparencyMetrics": {
      "architectureScore": 31,
      "valueClarityScore": 27,
      "compatibilityScore": 27
    }
  },
  {
    "id": "lingdongcloud",
    "name": "灵动云",
    "slug": "lingdongcloud",
    "tagline": "优化节点加速 · ¥20/月起 100GB 均衡配置与 Trojan 协议",
    "description": "灵动云提供结构简洁均衡的月付方案：基础版 ¥20/月含 100GB 流量（4 台设备），畅享版 ¥36/月含 260GB 流量（6 台设备），统一采用 Trojan 安全协议，适合追求简单省心的日常用户。",
    "officialUrlNote": "可通过下方推广直达链接访问最新官方注册入口",
    "affiliateUrl": "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    "startingPrice": 20,
    "currency": "CNY",
    "lineType": "优化节点加速",
    "plans": [
      {
        "id": "lingdong-basic",
        "name": "均衡基础版",
        "price": 20,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥20/月）",
        "trafficGb": 100,
        "multiplier": 1,
        "multiplierNote": "按参考资料标准 1x 估算",
        "monthlyEquivalentPrice": 20,
        "monthlyEquivalentTrafficGb": 100,
        "verifiedForValueRanking": true,
        "notes": "400 Mbps 端口参考，4 台设备并发"
      },
      {
        "id": "lingdong-pro",
        "name": "畅享月付版",
        "price": 36,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥36/月）",
        "trafficGb": 260,
        "multiplier": 1,
        "multiplierNote": "按参考资料标准 1x 估算",
        "monthlyEquivalentPrice": 36,
        "monthlyEquivalentTrafficGb": 260,
        "verifiedForValueRanking": true,
        "notes": "800 Mbps 端口参考，6 台设备并发"
      }
    ],
    "protocols": [
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Gemini"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube"
    ],
    "advantages": [
      "定价与流量阶梯清晰透明（¥20/100GB、¥36/260GB）",
      "Trojan 协议隐蔽性较好且几乎全平台客户端开箱兼容",
      "无需复杂套餐选择，适合新手快速决策"
    ],
    "disadvantages": [
      "促销优惠活动相对较少，基础档每 GB 单价为 ¥0.20",
      "节点覆盖以五大主流地区为主"
    ],
    "precautions": [
      "若每月流量超过 150GB，直接对比 ¥36 畅享版（约 ¥0.138/GB）比买基础版更划算。"
    ],
    "suitableFor": [
      "新手入门",
      "追求省心均衡配置",
      "日常视频与资料查阅"
    ],
    "categories": [
      "beginner",
      "budget",
      "streaming"
    ],
    "sources": [
      "公开收录资料整理自 jiediantuijian.shop（2026-12-01）与品牌推广页参数"
    ],
    "unverifiedFields": [
      "本站实测晚高峰延迟与速度（尚未核实）",
      "节点倍率细则（尚未核实）"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "testStatusLabel": "公开参考资料（未含本站实测）",
    "transparencyMetrics": {
      "architectureScore": 27,
      "valueClarityScore": 30,
      "compatibilityScore": 28
    }
  },
  {
    "id": "quanqiuyun",
    "name": "全球云",
    "slug": "quanqiuyun",
    "tagline": "深度优化中转架构 · ¥20/月起 120GB 与 VLESS/Trojan 双协议",
    "description": "全球云采用深度优化中转架构，经典版 ¥20/月含 120GB 流量（4 台设备），海量版 ¥38/月含 300GB 流量（6 台设备），同时支持 VLESS 与 Trojan 两种现代加密协议。",
    "officialUrlNote": "可通过下方推广直达链接访问最新官方注册入口",
    "affiliateUrl": "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    "couponCode": "tt88",
    "startingPrice": 20,
    "currency": "CNY",
    "lineType": "深度优化中转",
    "plans": [
      {
        "id": "quanqiu-classic",
        "name": "中转经典版",
        "price": 20,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥20/月）",
        "trafficGb": 120,
        "multiplier": 1,
        "multiplierNote": "按参考资料标准 1x 估算",
        "monthlyEquivalentPrice": 20,
        "monthlyEquivalentTrafficGb": 120,
        "verifiedForValueRanking": true,
        "notes": "500 Mbps 端口参考，4 台设备并发，优惠码 tt88"
      },
      {
        "id": "quanqiu-pro",
        "name": "中转海量版",
        "price": 38,
        "currency": "CNY",
        "billingCycle": "monthly",
        "billingLabel": "月付（¥38/月）",
        "trafficGb": 300,
        "multiplier": 1,
        "multiplierNote": "按参考资料标准 1x 估算",
        "monthlyEquivalentPrice": 38,
        "monthlyEquivalentTrafficGb": 300,
        "verifiedForValueRanking": true,
        "notes": "800 Mbps 端口参考，6 台设备并发"
      }
    ],
    "protocols": [
      "VLESS",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "4–6 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K"
    ],
    "advantages": [
      "VLESS 与 Trojan 双主流安全协议支持，适配 Clash Verge Rev、v2rayN 与 Shadowrocket",
      "¥20/120GB 与 ¥38/300GB 实用均衡，支持专属优惠码 tt88",
      "深度优化中转线路在日常浏览与流媒体上性价比较高"
    ],
    "disadvantages": [
      "中转架构理论延迟略高于纯物理内网专线",
      "覆盖地区主要集中于港台日新美五大区"
    ],
    "precautions": [
      "下单时可尝试输入优惠码 tt88 核实折后实付价格；建议月付起用。"
    ],
    "suitableFor": [
      "新手均衡入门",
      "流媒体观影",
      "双协议兼容用户"
    ],
    "categories": [
      "beginner",
      "streaming"
    ],
    "sources": [
      "公开收录资料整理自 jiediantuijian.shop（2026-12-01）与品牌推广页参数"
    ],
    "unverifiedFields": [
      "本站实测晚高峰延迟与下载速度（尚未核实）",
      "优惠码 tt88 实时折扣规则（尚未核实）"
    ],
    "lastVerified": "2026-12-01",
    "testStatus": "official-data",
    "testStatusLabel": "公开参考资料（未含本站实测）",
    "transparencyMetrics": {
      "architectureScore": 28,
      "valueClarityScore": 31,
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
    "desc": "整理月付 ¥4.9–¥20 起步的低预算与高性价比机场参考方案，说明月付入门与年付折算的区别及选购注意点。",
    "path": "recommend/budget/index.html",
    "keywords": "低预算与高性价比机场推荐 机场推荐 微风网络 Breezenet 飞V 飞猫云 萤火虫（Firefly） 无忧 暮光网络 灵动云",
    "featured": false
  },
  {
    "title": "高端 IPLC/IEPL 专线机场推荐：低延迟与高可靠性方案整理",
    "desc": "面向外贸办公、远程开发与稳定需求用户，整理采用 IEPL/IPLC 纯专线与高并发架构的机场参考资料与选购建议。",
    "path": "recommend/premium/index.html",
    "keywords": "高端专线机场推荐：IPLC 与 IEPL 方案解析 机场推荐 隐形人 闪跃 FlashLeap 灵猫 跨界 浪网 WaveNet",
    "featured": false
  },
  {
    "title": "新手入门梯子与机场推荐：客户端简单、支持月付试用的方案",
    "desc": "为首次接触机场与 VPN 节点的新手整理入门方案：优先支持月付、兼容 Clash Verge Rev 或 Shadowrocket 并附完整配置教程。",
    "path": "recommend/beginner/index.html",
    "keywords": "新手入门机场与梯子推荐指南 机场推荐 微风网络 Breezenet 飞猫云 无忧 暮光网络 飞V 灵动云 全球云 萤火虫（Firefly）",
    "featured": false
  },
  {
    "title": "稳定性优先 VPN 机场推荐：专线架构与公开运营记录分析",
    "desc": "从专线架构、协议鲁棒性与多品牌分散备份角度，梳理以稳定性为首要目标的 VPN 机场选型方法。",
    "path": "recommend/stable/index.html",
    "keywords": "稳定性优先机场推荐：架构与风险控制 机场推荐 隐形人 微风网络 Breezenet 闪跃 FlashLeap 灵猫 跨界 浪网 WaveNet 无忧 暮光网络 梯子云 LadderCloud",
    "featured": false
  },
  {
    "title": "AI 服务专用机场节点推荐：ChatGPT、Claude 与 Gemini 适配说明",
    "desc": "介绍使用 ChatGPT、Claude 与 Gemini 时对机场节点地区、IP 纯净度及分流规则的要求，并整理公开提及支持 AI 的参考品牌。",
    "path": "recommend/ai/index.html",
    "keywords": "AI 服务专用机场与节点选择指南 机场推荐 隐形人 微风网络 Breezenet 浪网 WaveNet 灵猫",
    "featured": false
  },
  {
    "title": "流媒体解锁机场推荐：Netflix、Disney+ 与 TikTok 节点说明",
    "desc": "解析流媒体平台如何识别代理 IP，对比公开标注支持原生 IP 解锁的机场方案，并提示 4K 观影流量消耗计算要点。",
    "path": "recommend/streaming/index.html",
    "keywords": "流媒体解锁机场与原生 IP 节点指南 机场推荐 微风网络 Breezenet 隐形人 飞猫云 灵猫 闪跃 FlashLeap 梯子云 LadderCloud 全球云 暮光网络",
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
    "desc": "机场维度独立评测汇总：按照 17 项标准模板整理微风网络、暮光网络、飞猫云、无忧、灵猫、闪跃、萤火虫、跨界、隐形人、飞V、梯子云、浪网、灵动云与全球云的套餐与风险核验。",
    "path": "review/index.html",
    "keywords": "机场评测 独立评测 核验报告 机场怎么样",
    "featured": true
  },
  {
    "title": "微风网络 Breezenet 机场资料页：套餐价格、协议与节点参数整理",
    "desc": "微风网络 Breezenet 结构化资料档案：收录公开套餐价格（¥8/月起）、IEPL / IPLC 专线、支持协议与尚未核实事项。",
    "path": "airport/breezenet/index.html",
    "keywords": "微风网络 Breezenet breezenet 资料 套餐 价格 VLESS Shadowsocks Trojan",
    "featured": false
  },
  {
    "title": "微风网络 Breezenet 深度评测与核验报告：套餐、线路与注意事项",
    "desc": "微风网络 Breezenet 独立评测：严格区分官方公开资料与尚未核实项，拆解月付成本、IEPL / IPLC 专线、客户端支持与购买前检查要点。",
    "path": "review/breezenet/index.html",
    "keywords": "微风网络 Breezenet 评测 怎么样 价格 套餐 IEPL / IPLC 专线",
    "featured": false
  },
  {
    "title": "暮光网络 机场资料页：套餐价格、协议与节点参数整理",
    "desc": "暮光网络 结构化资料档案：收录公开套餐价格（¥20/月起）、专线节点架构、支持协议与尚未核实事项。",
    "path": "airport/muguang/index.html",
    "keywords": "暮光网络 muguang 资料 套餐 价格 VLESS Shadowsocks",
    "featured": false
  },
  {
    "title": "暮光网络 深度评测与核验报告：套餐、线路与注意事项",
    "desc": "暮光网络 独立评测：严格区分官方公开资料与尚未核实项，拆解月付成本、专线节点架构、客户端支持与购买前检查要点。",
    "path": "review/muguang/index.html",
    "keywords": "暮光网络 评测 怎么样 价格 套餐 专线节点架构",
    "featured": false
  },
  {
    "title": "飞猫云 机场资料页：套餐价格、协议与节点参数整理",
    "desc": "飞猫云 结构化资料档案：收录公开套餐价格（¥16/月起）、IEPL/IPLC / 优质中转线路、支持协议与尚未核实事项。",
    "path": "airport/feimaoyun/index.html",
    "keywords": "飞猫云 feimaoyun 资料 套餐 价格 Shadowsocks Trojan",
    "featured": false
  },
  {
    "title": "飞猫云 深度评测与核验报告：套餐、线路与注意事项",
    "desc": "飞猫云 独立评测：严格区分官方公开资料与尚未核实项，拆解月付成本、IEPL/IPLC / 优质中转线路、客户端支持与购买前检查要点。",
    "path": "review/feimaoyun/index.html",
    "keywords": "飞猫云 评测 怎么样 价格 套餐 IEPL/IPLC / 优质中转线路",
    "featured": false
  },
  {
    "title": "无忧 机场资料页：套餐价格、协议与节点参数整理",
    "desc": "无忧 结构化资料档案：收录公开套餐价格（¥19/月起）、IPLC 专线、支持协议与尚未核实事项。",
    "path": "airport/wuyou/index.html",
    "keywords": "无忧 wuyou 资料 套餐 价格 Shadowsocks V2Ray",
    "featured": false
  },
  {
    "title": "无忧 深度评测与核验报告：套餐、线路与注意事项",
    "desc": "无忧 独立评测：严格区分官方公开资料与尚未核实项，拆解月付成本、IPLC 专线、客户端支持与购买前检查要点。",
    "path": "review/wuyou/index.html",
    "keywords": "无忧 评测 怎么样 价格 套餐 IPLC 专线",
    "featured": false
  },
  {
    "title": "灵猫 机场资料页：套餐价格、协议与节点参数整理",
    "desc": "灵猫 结构化资料档案：收录公开套餐价格（¥25/月起）、IPLC 专线、支持协议与尚未核实事项。",
    "path": "airport/lingmao/index.html",
    "keywords": "灵猫 lingmao 资料 套餐 价格 Trojan Shadowsocks",
    "featured": false
  },
  {
    "title": "灵猫 深度评测与核验报告：套餐、线路与注意事项",
    "desc": "灵猫 独立评测：严格区分官方公开资料与尚未核实项，拆解月付成本、IPLC 专线、客户端支持与购买前检查要点。",
    "path": "review/lingmao/index.html",
    "keywords": "灵猫 评测 怎么样 价格 套餐 IPLC 专线",
    "featured": false
  },
  {
    "title": "闪跃 FlashLeap 机场资料页：套餐价格、协议与节点参数整理",
    "desc": "闪跃 FlashLeap 结构化资料档案：收录公开套餐价格（¥24/月起）、IPLC 纯专线、支持协议与尚未核实事项。",
    "path": "airport/flashleap/index.html",
    "keywords": "闪跃 FlashLeap flashleap 资料 套餐 价格 Trojan Shadowsocks",
    "featured": false
  },
  {
    "title": "闪跃 FlashLeap 深度评测与核验报告：套餐、线路与注意事项",
    "desc": "闪跃 FlashLeap 独立评测：严格区分官方公开资料与尚未核实项，拆解月付成本、IPLC 纯专线、客户端支持与购买前检查要点。",
    "path": "review/flashleap/index.html",
    "keywords": "闪跃 FlashLeap 评测 怎么样 价格 套餐 IPLC 纯专线",
    "featured": false
  },
  {
    "title": "萤火虫（Firefly） 机场资料页：套餐价格、协议与节点参数整理",
    "desc": "萤火虫（Firefly） 结构化资料档案：收录公开套餐价格（¥16/月起）、优质优化线路、支持协议与尚未核实事项。",
    "path": "airport/firefly/index.html",
    "keywords": "萤火虫（Firefly） firefly 资料 套餐 价格 VLESS Shadowsocks",
    "featured": false
  },
  {
    "title": "萤火虫（Firefly） 深度评测与核验报告：套餐、线路与注意事项",
    "desc": "萤火虫（Firefly） 独立评测：严格区分官方公开资料与尚未核实项，拆解月付成本、优质优化线路、客户端支持与购买前检查要点。",
    "path": "review/firefly/index.html",
    "keywords": "萤火虫（Firefly） 评测 怎么样 价格 套餐 优质优化线路",
    "featured": false
  },
  {
    "title": "跨界 机场资料页：套餐价格、协议与节点参数整理",
    "desc": "跨界 结构化资料档案：收录公开套餐价格（¥20/月起）、全专线架构、支持协议与尚未核实事项。",
    "path": "airport/kuajiecloud/index.html",
    "keywords": "跨界 kuajiecloud 资料 套餐 价格 Shadowsocks",
    "featured": false
  },
  {
    "title": "跨界 深度评测与核验报告：套餐、线路与注意事项",
    "desc": "跨界 独立评测：严格区分官方公开资料与尚未核实项，拆解月付成本、全专线架构、客户端支持与购买前检查要点。",
    "path": "review/kuajiecloud/index.html",
    "keywords": "跨界 评测 怎么样 价格 套餐 全专线架构",
    "featured": false
  },
  {
    "title": "隐形人 机场资料页：套餐价格、协议与节点参数整理",
    "desc": "隐形人 结构化资料档案：收录公开套餐价格（¥24/月起）、IEPL 纯专线、支持协议与尚未核实事项。",
    "path": "airport/yinxingren/index.html",
    "keywords": "隐形人 yinxingren 资料 套餐 价格 Shadowsocks Trojan Hysteria2",
    "featured": false
  },
  {
    "title": "隐形人 深度评测与核验报告：套餐、线路与注意事项",
    "desc": "隐形人 独立评测：严格区分官方公开资料与尚未核实项，拆解月付成本、IEPL 纯专线、客户端支持与购买前检查要点。",
    "path": "review/yinxingren/index.html",
    "keywords": "隐形人 评测 怎么样 价格 套餐 IEPL 纯专线",
    "featured": false
  },
  {
    "title": "飞V 机场资料页：套餐价格、协议与节点参数整理",
    "desc": "飞V 结构化资料档案：收录公开套餐价格（¥4.9/月起）、优化线路、支持协议与尚未核实事项。",
    "path": "airport/feiv/index.html",
    "keywords": "飞V feiv 资料 套餐 价格 Trojan",
    "featured": false
  },
  {
    "title": "飞V 深度评测与核验报告：套餐、线路与注意事项",
    "desc": "飞V 独立评测：严格区分官方公开资料与尚未核实项，拆解月付成本、优化线路、客户端支持与购买前检查要点。",
    "path": "review/feiv/index.html",
    "keywords": "飞V 评测 怎么样 价格 套餐 优化线路",
    "featured": false
  },
  {
    "title": "梯子云 LadderCloud 机场资料页：套餐价格、协议与节点参数整理",
    "desc": "梯子云 LadderCloud 结构化资料档案：收录公开套餐价格（¥25/月起）、优化中转 / 专线结合、支持协议与尚未核实事项。",
    "path": "airport/laddercloud/index.html",
    "keywords": "梯子云 LadderCloud laddercloud 资料 套餐 价格 Trojan Shadowsocks",
    "featured": false
  },
  {
    "title": "梯子云 LadderCloud 深度评测与核验报告：套餐、线路与注意事项",
    "desc": "梯子云 LadderCloud 独立评测：严格区分官方公开资料与尚未核实项，拆解月付成本、优化中转 / 专线结合、客户端支持与购买前检查要点。",
    "path": "review/laddercloud/index.html",
    "keywords": "梯子云 LadderCloud 评测 怎么样 价格 套餐 优化中转 / 专线结合",
    "featured": false
  },
  {
    "title": "浪网 WaveNet 机场资料页：套餐价格、协议与节点参数整理",
    "desc": "浪网 WaveNet 结构化资料档案：收录公开套餐价格（¥30/月起）、自研客户端优化线路、支持协议与尚未核实事项。",
    "path": "airport/wavenet/index.html",
    "keywords": "浪网 WaveNet wavenet 资料 套餐 价格 VLESS Trojan",
    "featured": false
  },
  {
    "title": "浪网 WaveNet 深度评测与核验报告：套餐、线路与注意事项",
    "desc": "浪网 WaveNet 独立评测：严格区分官方公开资料与尚未核实项，拆解月付成本、自研客户端优化线路、客户端支持与购买前检查要点。",
    "path": "review/wavenet/index.html",
    "keywords": "浪网 WaveNet 评测 怎么样 价格 套餐 自研客户端优化线路",
    "featured": false
  },
  {
    "title": "灵动云 机场资料页：套餐价格、协议与节点参数整理",
    "desc": "灵动云 结构化资料档案：收录公开套餐价格（¥20/月起）、优化节点加速、支持协议与尚未核实事项。",
    "path": "airport/lingdongcloud/index.html",
    "keywords": "灵动云 lingdongcloud 资料 套餐 价格 Trojan",
    "featured": false
  },
  {
    "title": "灵动云 深度评测与核验报告：套餐、线路与注意事项",
    "desc": "灵动云 独立评测：严格区分官方公开资料与尚未核实项，拆解月付成本、优化节点加速、客户端支持与购买前检查要点。",
    "path": "review/lingdongcloud/index.html",
    "keywords": "灵动云 评测 怎么样 价格 套餐 优化节点加速",
    "featured": false
  },
  {
    "title": "全球云 机场资料页：套餐价格、协议与节点参数整理",
    "desc": "全球云 结构化资料档案：收录公开套餐价格（¥20/月起）、深度优化中转、支持协议与尚未核实事项。",
    "path": "airport/quanqiuyun/index.html",
    "keywords": "全球云 quanqiuyun 资料 套餐 价格 VLESS Trojan",
    "featured": false
  },
  {
    "title": "全球云 深度评测与核验报告：套餐、线路与注意事项",
    "desc": "全球云 独立评测：严格区分官方公开资料与尚未核实项，拆解月付成本、深度优化中转、客户端支持与购买前检查要点。",
    "path": "review/quanqiuyun/index.html",
    "keywords": "全球云 评测 怎么样 价格 套餐 深度优化中转",
    "featured": false
  },
  {
    "title": "机场客户端使用教程中心（共 30 篇）：全平台配置与排错指南",
    "desc": "覆盖 Windows、Android、iOS、macOS、Linux、OpenWrt 软路由、Apple TV、开发终端与防泄漏排查的 30 篇完整图文教程。",
    "path": "guides/index.html",
    "keywords": "客户端教程 Windows Android iOS macOS Linux OpenWrt 小火箭 Clash Verge",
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
    "title": "Linux (Ubuntu/Debian/Arch) 安装配置 Clash Verge Rev 与系统代理教程",
    "desc": "详述在 Ubuntu、Debian 与 Arch Linux 桌面环境下安装 Clash Verge Rev、配置系统代理及 TUN 权限步骤。",
    "path": "guides/linux-clash-verge/index.html",
    "keywords": "Linux 机场教程 Ubuntu Clash Verge Rev 系统代理",
    "featured": false
  },
  {
    "title": "Linux 服务器与桌面端命令行运行 sing-box 核心配置教程",
    "desc": "介绍如何在无图形界面的 Linux VPS 或开发机上安装 sing-box 并通过 systemd 守护运行。",
    "path": "guides/linux-sing-box/index.html",
    "keywords": "Linux sing-box 教程 命令行代理 systemd",
    "featured": false
  },
  {
    "title": "iOS 端 Stash（Clash 规则内核）订阅导入与覆写配置教程",
    "desc": "讲解苹果手机端 Stash 客户端如何直接导入 Clash 格式订阅、开启自动覆写与配置分流策略。",
    "path": "guides/ios-stash/index.html",
    "keywords": "Stash 教程 iOS Clash 客户端 覆写配置",
    "featured": false
  },
  {
    "title": "iOS 端 Quantumult X（圈 X）分流规则与节点订阅导入教程",
    "desc": "一步步教你在 iPhone 上设置 Quantumult X（圈 X）节点资源、分流规则列表与策略组切换。",
    "path": "guides/ios-quantumult-x/index.html",
    "keywords": "Quantumult X 教程 圈X 订阅导入 分流规则",
    "featured": false
  },
  {
    "title": "iOS 端 Loon 客户端订阅配置、策略组与重写入门教程",
    "desc": "介绍 iOS 端 Loon 网络工具的订阅添加、分流规则引入及基础插件配置流程。",
    "path": "guides/ios-loon/index.html",
    "keywords": "Loon 教程 iOS 代理订阅 策略组配置",
    "featured": false
  },
  {
    "title": "iOS 与 macOS 端 Surge 5 导入机场托管配置与模块使用教程",
    "desc": "讲解 Surge 客户端如何导入机场托管配置或节点策略组，以及如何通过模块化配置避免规则混乱。",
    "path": "guides/ios-surge/index.html",
    "keywords": "Surge 教程 iOS macOS 托管配置 模块",
    "featured": false
  },
  {
    "title": "Android 端 v2rayNG 详细配置：路由分流、绕过局域网与中国大陆教程",
    "desc": "安卓手机 v2rayNG 客户端深度配置教程：从订阅更新到设置“绕过局域网及中国大陆地址”防止国内 App 变慢。",
    "path": "guides/android-v2rayng/index.html",
    "keywords": "v2rayNG 教程 安卓分流 绕过中国大陆",
    "featured": false
  },
  {
    "title": "Android 端 NekoBox (sing-box 内核) 导入订阅与 Hysteria 2 调优教程",
    "desc": "介绍安卓端 NekoBox 客户端的订阅拉取、sing-box 内核优势以及 Hysteria 2 / VLESS Reality 连接优化。",
    "path": "guides/android-nekobox/index.html",
    "keywords": "NekoBox 教程 sing-box 安卓 Hysteria 2",
    "featured": false
  },
  {
    "title": "Android 与多平台 FlClash（Flutter 版 Clash Meta）配置与 WebDAV 同步教程",
    "desc": "讲解跨平台客户端 FlClash 的界面结构、订阅导入方法与通过 WebDAV 同步多端配置文件的操作步骤。",
    "path": "guides/android-flclash/index.html",
    "keywords": "FlClash 教程 Clash Meta WebDAV 同步",
    "featured": false
  },
  {
    "title": "Windows 端 Nekoray / Nekobox 桌面版 VLESS Reality 与多内核配置教程",
    "desc": "Windows 桌面版 Nekoray（Nekobox）使用指南：涵盖核心切换、订阅分组添加、系统代理与 Tun 模式配置。",
    "path": "guides/windows-nekoray/index.html",
    "keywords": "Nekoray 教程 Nekobox Windows VLESS Reality",
    "featured": false
  },
  {
    "title": "Windows / 全平台 Karing 客户端（sing-box 内核）新手向配置教程",
    "desc": "面向零基础用户的全平台 Karing 客户端教程：安装向导、机场订阅导入、自动选线与地区分流设置。",
    "path": "guides/windows-karing/index.html",
    "keywords": "Karing 教程 sing-box 客户端 新手梯子教程",
    "featured": false
  },
  {
    "title": "Windows / Android 开源客户端 Hiddify 订阅导入与极简分流教程",
    "desc": "介绍跨平台开源软件 Hiddify（Hiddify Next）的安装、订阅导入与区域自动分流设置。",
    "path": "guides/windows-hiddify/index.html",
    "keywords": "Hiddify 教程 开源梯子软件 订阅导入",
    "featured": false
  },
  {
    "title": "软路由 OpenWrt 安装与配置 OpenClash（Fake-IP 与绕过大陆）教程",
    "desc": "OpenWrt 软路由配置 OpenClash 实战教程：涵盖内核确认、订阅托管添加、Fake-IP 模式与大陆白名单优化。",
    "path": "guides/openwrt-openclash/index.html",
    "keywords": "OpenWrt OpenClash 教程 软路由机场配置 Fake-IP",
    "featured": false
  },
  {
    "title": "软路由 OpenWrt PassWall 插件导入节点订阅与分流设置教程",
    "desc": "介绍 OpenWrt 软路由 PassWall 插件添加机场订阅、配置默认分流规则与主备节点自动切换方法。",
    "path": "guides/openwrt-passwall/index.html",
    "keywords": "OpenWrt PassWall 教程 软路由节点订阅",
    "featured": false
  },
  {
    "title": "Apple TV（tvOS）使用 Shadowrocket / Stash / Surge 观看流媒体配置教程",
    "desc": "介绍在 Apple TV 4K（tvOS 17+）上直接运行代理客户端或通过局域网网关观看 Netflix 4K 与 YouTube 的完整步骤。",
    "path": "guides/apple-tv-proxy/index.html",
    "keywords": "Apple TV 代理教程 tvOS 小火箭 Stash Netflix 4K",
    "featured": false
  },
  {
    "title": "Windows/macOS 终端命令行配置 Git、NPM、Pip、Curl 代理教程",
    "desc": "解决终端 git clone、npm install、pip 与 curl 不走系统代理的问题，提供各工具标准代理命令与取消指令。",
    "path": "guides/terminal-git-proxy/index.html",
    "keywords": "Git 代理设置 终端代理 npm代理 pip代理 Clash端口",
    "featured": false
  },
  {
    "title": "Linux Docker Engine 与 Docker Compose 配置 HTTP/HTTPS 镜像拉取代理教程",
    "desc": "通过 systemd drop-in 为 Docker daemon 正确配置代理环境变量，解决 docker pull 超时问题。",
    "path": "guides/docker-proxy/index.html",
    "keywords": "Docker 代理设置 docker pull 超时 systemd proxy",
    "featured": false
  },
  {
    "title": "VS Code、Cursor 与远程 SSH 插件通过本地端口稳定走代理教程",
    "desc": "解决 VS Code 与 Cursor 登录异常、扩展市场下载慢及 AI 代码补全断连的 IDE 代理设置教程。",
    "path": "guides/vscode-cursor-proxy/index.html",
    "keywords": "VS Code 代理设置 Cursor 代理设置 Copilot 连接失败",
    "featured": false
  },
  {
    "title": "Chrome / Edge 搭配 SwitchyOmega / ZeroOmega 浏览器独立分流教程",
    "desc": "不想影响电脑其他软件、只让某一个 Chrome/Edge 浏览器窗口走机场节点？使用 ZeroOmega/SwitchyOmega 轻松实现。",
    "path": "guides/browser-switchyomega/index.html",
    "keywords": "SwitchyOmega ZeroOmega 教程 浏览器独立代理",
    "featured": false
  },
  {
    "title": "Clash Verge Rev 开启 TUN 虚拟网卡模式（解决游戏/客户端不走代理）教程",
    "desc": "详细讲解如何在 Windows 和 macOS 上安装服务模式、开启 Clash TUN 虚拟网卡模式及排查端口占用冲突。",
    "path": "guides/clash-tun-mode/index.html",
    "keywords": "Clash TUN模式 虚拟网卡 Service Mode 教程",
    "featured": false
  },
  {
    "title": "Clash Mihomo 自定义分流规则：锁定 OpenAI/Claude 到指定国家策略组教程",
    "desc": "手把手教你编写 Clash Verge Rev 全局扩展脚本，把 ChatGPT 与 Claude 域名永久锁定到日本或新加坡节点分组。",
    "path": "guides/clash-custom-rules/index.html",
    "keywords": "Clash 分流规则 自定义规则 OpenAI 锁定节点",
    "featured": false
  },
  {
    "title": "如何检测并修复机场使用中的 DNS 泄漏与 WebRTC IP 泄漏教程",
    "desc": "教你识别浏览器和系统是否把海外域名 DNS 请求发给了本地宽带运营商，以及如何排查 WebRTC 真实 IP 暴露。",
    "path": "guides/dns-leak-check/index.html",
    "keywords": "DNS泄漏检测 WebRTC泄漏 修复教程 机场安全",
    "featured": false
  },
  {
    "title": "安全注册美区 Apple ID（用于下载 Shadowrocket 等工具）合规流程与避坑",
    "desc": "指导 iOS 用户通过苹果官方页面自行注册属于自己的美区 Apple ID，严厉提示勿用他人共享账号登录 iCloud。",
    "path": "guides/us-apple-id-register/index.html",
    "keywords": "美区Apple ID 注册教程 小火箭下载 苹果防锁机",
    "featured": false
  },
  {
    "title": "Android TV / 电视盒子安装 Clash/Karing 观看 YouTube 4K 教程",
    "desc": "适配安卓智能电视、当贝盒子与 Shield TV 的代理客户端安装方法，解决遥控器输入订阅链接痛点。",
    "path": "guides/android-tv-clash/index.html",
    "keywords": "Android TV 梯子 电视盒子 Clash YouTube 4K",
    "featured": false
  },
  {
    "title": "Windows 电脑使用代理工具加速 Steam 商店与外服游戏下载配置教程",
    "desc": "说明如何利用 Clash TUN 模式或局部规则让 Steam 商店页面、社区与创意工坊正常加载而不误耗大额游戏下载流量。",
    "path": "guides/steam-gaming-proxy/index.html",
    "keywords": "Steam 代理设置 Steam 105错误 Clash分流",
    "featured": false
  },
  {
    "title": "机场选购指南与深度文章（共 100 篇）：避坑清单、协议对比与实战经验",
    "desc": "机场维度 100 篇原创深度解析专栏：涵盖客户端对比、分流规则、节点地区、AI/流媒体场景、协议原理、安全排错与 14 品牌参数横评。",
    "path": "blog/index.html",
    "keywords": "机场博客 选购指南 避坑文章 协议解析",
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
    "title": "Clash Verge Rev 和 v2rayN 怎么选？Windows 两大主流客户端深度对比",
    "desc": "从内核架构、规则分流体验、界面易用性与协议支持维度对比 Clash Verge Rev 与 v2rayN，帮你选对 Windows 客户端。",
    "path": "blog/clash-verge-rev-vs-v2rayn/index.html",
    "keywords": "Clash Verge Rev v2rayN 对比 Windows 机场客户端",
    "featured": false
  },
  {
    "title": "iOS 代理软件对比：Shadowrocket 小火箭、Stash 与 Quantumult X 选购指南",
    "desc": "全面比较苹果手机三大主流代理工具：小火箭 Shadowrocket、Stash 与 Quantumult X 在价格、规则兼容性及上手难度上的差异。",
    "path": "blog/shadowrocket-vs-stash-vs-quantumultx/index.html",
    "keywords": "Shadowrocket Stash Quantumult X 对比 小火箭 圈X",
    "featured": false
  },
  {
    "title": "Mihomo（Clash Meta）与 sing-box 内核对比：协议支持、内存占用与规则生态",
    "desc": "深入对比当下两大开源代理内核 Mihomo 与 sing-box 的配置格式、性能表现及适用终端平台。",
    "path": "blog/mihomo-vs-singbox-core/index.html",
    "keywords": "Mihomo Clash Meta sing-box 内核对比",
    "featured": false
  },
  {
    "title": "软路由插件对比：OpenClash 和 PassWall 在家庭宽带环境下如何抉择",
    "desc": "对比 OpenWrt 两大代理插件 OpenClash 与 PassWall 的资源占用、规则管理复杂度及稳定性表现。",
    "path": "blog/openclash-vs-passwall/index.html",
    "keywords": "OpenClash PassWall 对比 OpenWrt 软路由",
    "featured": false
  },
  {
    "title": "新一代全平台开源客户端对比：Karing 与 Hiddify 优缺点分析",
    "desc": "比较 Karing 与 Hiddify 两款基于 sing-box 的全平台免费开源工具在多订阅融合、新手引导和分流灵活性上的区别。",
    "path": "blog/karing-vs-hiddify/index.html",
    "keywords": "Karing Hiddify 对比 开源梯子客户端",
    "featured": false
  },
  {
    "title": "机场自研一键客户端与第三方开源客户端哪个更安全？优劣势深度剖析",
    "desc": "客观分析商家定制一键客户端与 Clash Verge Rev、Shadowrocket 等通用客户端在隐私透明度、迁移自由度和上手难度上的利弊。",
    "path": "blog/custom-app-vs-open-source-client/index.html",
    "keywords": "机场自研客户端 开源客户端 安全性对比",
    "featured": false
  },
  {
    "title": "Clash 分流中的 Fake-IP 与 Redir-Host 模式有什么区别？该用哪一个",
    "desc": "用通俗语言解释 Clash/OpenClash 中 Fake-IP（198.18.0.0/16）与 Redir-Host 两种 DNS 映射模式的工作原理与适用场景。",
    "path": "blog/fake-ip-vs-redir-host/index.html",
    "keywords": "Fake-IP Redir-Host 区别 Clash 模式选择",
    "featured": false
  },
  {
    "title": "系统代理与 TUN 虚拟网卡模式区别：为什么开了代理部分软件还是连不上",
    "desc": "讲清 HTTP 系统代理与底层 TUN 虚拟网卡接管范围的本质区别，解决终端、桌面客户端和游戏不走代理的困惑。",
    "path": "blog/tun-mode-vs-system-proxy/index.html",
    "keywords": "系统代理 TUN模式 区别 为什么软件不走代理",
    "featured": false
  },
  {
    "title": "一文读懂客户端分流规则：GeoSite 域名分流与 GeoIP 归属分流如何配合",
    "desc": "解释现代代理客户端中 GeoSite 与 GeoIP 数据库的分工与匹配顺序，帮你写出更少误判的日常分流规则。",
    "path": "blog/geosite-vs-geoip-rules/index.html",
    "keywords": "GeoSite GeoIP 分流规则 Clash 规则顺序",
    "featured": false
  },
  {
    "title": "策略组选自动测速（url-test）、故障转移（fallback）还是负载均衡？",
    "desc": "解释 Clash 策略组常见三种自动模式的技术机制，为什么用 AI 与金融服务时千万不能开负载均衡。",
    "path": "blog/url-test-vs-fallback-vs-load-balance/index.html",
    "keywords": "url-test fallback load-balance Clash策略组",
    "featured": false
  },
  {
    "title": "为什么每次更新订阅规则就被覆盖？善用 Clash Verge Rev 全局扩展脚本",
    "desc": "解决机场更新订阅后个人分流规则和自定义 DNS 被清空的痛点，讲解 Clash Verge Rev 扩展覆写机制。",
    "path": "blog/clash-override-script-guide/index.html",
    "keywords": "Clash 更新订阅被覆盖 全局扩展脚本 Override",
    "featured": false
  },
  {
    "title": "使用机场节点时 IPv6 导致分流失效或暴露真实地址？原因与关闭建议",
    "desc": "分析家庭宽带开启原生 IPv6 后，部分未适配 IPv6 的代理规则出现直连绕过或网站打不开的原因。",
    "path": "blog/ipv6-leak-and-disable/index.html",
    "keywords": "IPv6 代理分流失效 IPv6泄漏 Clash ipv6关闭",
    "featured": false
  },
  {
    "title": "手机挂机场梯子耗电变快怎么办？协议选型与后台分流省电技巧",
    "desc": "解析手机长期开启 VPN 代理导致耗电增加的技术原因，分享降低 CPU 唤醒与协议开销的实用技巧。",
    "path": "blog/mobile-battery-drain-proxy/index.html",
    "keywords": "手机挂梯子耗电 代理省电 Shadowsocks 省电",
    "featured": false
  },
  {
    "title": "买软路由实现“全家科学上网”还是各自装客户端？稳定性与维护成本对比",
    "desc": "对比旁路由/主路由全屋代理方案与电脑手机独立安装客户端方案在网络排错、家庭成员体验与成本上的差异。",
    "path": "blog/router-proxy-vs-device-proxy/index.html",
    "keywords": "软路由 vs 客户端 全屋科学上网 旁路由利弊",
    "featured": false
  },
  {
    "title": "手机、平板与多台电脑如何优雅管理同一套分流规则与自建配置",
    "desc": "总结利用 iCloud、WebDAV 与远程覆写规则在多设备间保持机场订阅与分流策略一致的高效方法。",
    "path": "blog/multi-device-sync-profiles/index.html",
    "keywords": "多设备同步 机场配置同步 WebDAV Clash同步",
    "featured": false
  },
  {
    "title": "第三方在线订阅转换安全吗？如何避免个人节点 Token 泄露",
    "desc": "揭秘来路不明的在线订阅转换网站可能截留节点密码与 Token 的风险，给出更安全的替代方案。",
    "path": "blog/sub-converter-security-risks/index.html",
    "keywords": "订阅转换 安全吗 Token泄露 机场防盗刷",
    "featured": false
  },
  {
    "title": "Clash Verge Rev 服务模式（Service Mode）安装失败或权限异常排查",
    "desc": "解决 Clash Verge Rev 安装服务模式提示失败、杀毒软件拦截或 TUN 模式灰色无法打开的常见故障。",
    "path": "blog/clash-verge-service-mode-fix/index.html",
    "keywords": "Clash Verge Service Mode 失败 TUN打不开 排查",
    "featured": false
  },
  {
    "title": "为什么 Shadowrocket 测速显示 200ms 但实际打不开网页？真假延迟科普",
    "desc": "解释小火箭内置 TCP Ping、ICMP Ping 与真实 HTTPS 连通性测试之间的差别，教你判断节点到底通不通。",
    "path": "blog/shadowrocket-connectivity-test/index.html",
    "keywords": "Shadowrocket 延迟 测速打不开网页 真假延迟",
    "featured": false
  },
  {
    "title": "电脑同时运行开发工具、加速器与代理客户端端口冲突排查指南",
    "desc": "教你在 Windows 与 macOS 上快速定位占用 7890/7897/10808 端口的程序，解决客户端启动内核报错。",
    "path": "blog/proxy-port-conflict-fix/index.html",
    "keywords": "代理端口冲突 7897 7890 address already in use",
    "featured": false
  },
  {
    "title": "Windows 微软商店应用（UWP）无法走代理？Loopback 回环限制解除方法",
    "desc": "解释为什么 Microsoft Store、Xbox 应用与 OneNote UWP 版在开系统代理后仍然无法联网，以及如何一键解除回环隔离。",
    "path": "blog/windows-uwp-loopback/index.html",
    "keywords": "Windows UWP 代理 Microsoft Store 联网 Loopback",
    "featured": false
  },
  {
    "title": "Android 开启工作资料/分身应用后无法继承 VPN 代理的解决办法",
    "desc": "解析 Android 系统工作空间（Work Profile / 应用双开）网络命名空间隔离特性与可行代理设置。",
    "path": "blog/android-work-profile-proxy/index.html",
    "keywords": "Android 工作资料 VPN 应用双开不走代理",
    "featured": false
  },
  {
    "title": "macOS 终端 brew install 或 git clone 极慢？系统代理不接管终端的常见误区",
    "desc": "解决 Mac 开发者开了 Clash Verge 网页秒开、但终端运行 brew update / git clone 依然超时的配置误区。",
    "path": "blog/macos-homebrew-git-slow/index.html",
    "keywords": "macOS brew 代理 git clone 慢 终端走代理",
    "featured": false
  },
  {
    "title": "iOS 小火箭锁屏后频繁断连？按需连接（On Demand）设置说明",
    "desc": "解释 iPhone 锁屏断网或从 Wi-Fi 切换至 5G 时代理断开的原因，指导如何启用按需连接自动重连。",
    "path": "blog/ios-background-vpn-disconnect/index.html",
    "keywords": "iOS 小火箭断连 按需连接 On Demand 锁屏断开",
    "featured": false
  },
  {
    "title": "Ubuntu/Debian 桌面端代理设置不生效？环境变量与 gsettings 检查要点",
    "desc": "排查 Ubuntu GNOME 与 KDE 桌面环境下开启代理后部分应用仍走直连的系统设置与环境检查。",
    "path": "blog/linux-desktop-gnome-kde-proxy/index.html",
    "keywords": "Ubuntu 代理不生效 GNOME gsettings Linux Clash",
    "featured": false
  },
  {
    "title": "代理客户端需要频繁追新吗？平衡新协议支持与软件稳定性",
    "desc": "给普通用户的软件维护建议：不要盲目下载未知来源“魔改版”，也不要使用多年停止维护的老客户端。",
    "path": "blog/client-auto-update-risk/index.html",
    "keywords": "Clash 客户端更新 开源安全 稳定版",
    "featured": false
  },
  {
    "title": "电信、联通、移动三大宽带选机场有什么不同？跨网延迟与路由差异分析",
    "desc": "解析中国电信、联通与移动宽带国际出口特征，以及为什么同一家机场在不同宽带下速度可能截然不同。",
    "path": "blog/telecom-unicom-mobile-isp-guide/index.html",
    "keywords": "电信 联通 移动 选机场 三网优化 IPLC",
    "featured": false
  },
  {
    "title": "香港机场节点适用场景与局限性：低延迟、高风控与 AI 不可用解析",
    "desc": "深入讲解香港节点为什么延迟最低却无法使用 ChatGPT 和 Claude，以及日常浏览该如何使用香港节点。",
    "path": "blog/hongkong-nodes-pros-cons/index.html",
    "keywords": "香港节点 优缺点 ChatGPT 不可用 低延迟",
    "featured": false
  },
  {
    "title": "日本机场节点为什么备受青睐？流媒体、AI、游戏联机与线路类型科普",
    "desc": "全面分析东京/大阪日本节点在延迟、ChatGPT/Claude 支持、日区流媒体及游戏联机中的综合地位。",
    "path": "blog/japan-nodes-guide/index.html",
    "keywords": "日本节点 机场推荐 ChatGPT 日区Netflix",
    "featured": false
  },
  {
    "title": "新加坡节点适合做什么？东南亚 TikTok 运营、AI 与低拥堵优势分析",
    "desc": "介绍新加坡节点作为东南亚网络核心枢纽的优势：适合 AI 办公、东南亚跨境电商、TikTok 与备用分流。",
    "path": "blog/singapore-nodes-guide/index.html",
    "keywords": "新加坡节点 TikTok机场 AI节点 东南亚专线",
    "featured": false
  },
  {
    "title": "台湾节点核心用途：巴哈姆特、B 站港澳台番剧与繁中地区服务",
    "desc": "梳理台湾省节点的典型应用场景，包括动画疯、B 站港澳台限定番剧、台区流媒体与中文低延迟访问。",
    "path": "blog/taiwan-nodes-guide/index.html",
    "keywords": "台湾节点 动画疯 B站港澳台 机场地区",
    "featured": false
  },
  {
    "title": "美国节点延迟虽高但为什么必不可少？美区 Apple ID、PayPal 与全量 AI 适配",
    "desc": "解释美国（洛杉矶/圣何塞/西雅图等）节点虽然 Ping 值在 120–180ms 之间，但为何依然是不可或缺的核心地区。",
    "path": "blog/usa-nodes-guide/index.html",
    "keywords": "美国节点 洛杉矶节点 美区Apple ID AI内测",
    "featured": false
  },
  {
    "title": "韩国节点适用人群：韩区流媒体、韩服手游联机与东亚低延迟备份",
    "desc": "梳理配备韩国首尔节点机场的优势与常见用途，包括韩服游戏、韩剧平台与华北地区就近接入优势。",
    "path": "blog/korea-nodes-guide/index.html",
    "keywords": "韩国节点 首尔节点 韩服游戏 机场地区",
    "featured": false
  },
  {
    "title": "英国与德国（欧洲）节点使用指南：跨境电商合规、文献检索与欧区服务",
    "desc": "介绍英国伦敦与德国法兰克福节点在亚马逊欧洲站、GDPR 合规测试、学术检索及足球赛事直播中的作用。",
    "path": "blog/europe-uk-de-nodes-guide/index.html",
    "keywords": "英国节点 德国节点 欧洲节点 跨境电商",
    "featured": false
  },
  {
    "title": "做海外 TikTok 短视频与直播对 VPN 节点有什么要求？原生 IP 与时区定位避坑",
    "desc": "讲解使用 TikTok 国际版刷视频与轻度养号时，对节点地区、原生 IP 与手机语言伪装的基本要求，以及共享机场的适用边界。",
    "path": "blog/tiktok-node-requirements/index.html",
    "keywords": "TikTok 机场推荐 原生IP TikTok 0播放 避坑",
    "featured": false
  },
  {
    "title": "流畅观看 Netflix 4K HDR 需要多大带宽与多少月流量？成本测算",
    "desc": "按官方码率标准测算 Netflix 1080P 与 4K UHD 观影的带宽阈值及月度流量需求，帮你选对不浪费的套餐档位。",
    "path": "blog/netflix-4k-bandwidth-guide/index.html",
    "keywords": "Netflix 4K 带宽 流量消耗 机场套餐选择",
    "featured": false
  },
  {
    "title": "YouTube 4K 缓冲卡顿是节点带宽不够还是编码问题？排查思路",
    "desc": "教你看懂 YouTube“详细统计信息（Stats for nerds）”，区分网速不足、节点丢包与本地硬件 VP9/AV1 解码瓶颈。",
    "path": "blog/youtube-premium-adfree-notes/index.html",
    "keywords": "YouTube 4K 卡顿 详细统计信息 缓冲排查",
    "featured": false
  },
  {
    "title": "Disney+ 与 Max（HBO）对代理 IP 的检测机制及节点地区选择",
    "desc": "梳理 Disney+ 与 Max（原 HBO Max）在非开放区和常见数据中心 IP 下的拦截提示及挑选技巧。",
    "path": "blog/disney-hbo-unlock-guide/index.html",
    "keywords": "Disney+ 解锁 HBO Max 节点 原生IP流媒体",
    "featured": false
  },
  {
    "title": "Anthropic Claude 账号容易被封？节点纯净度、固定 IP 与浏览器指纹注意点",
    "desc": "总结降低 Claude 账号异常风控概率的网络侧最佳实践：拒绝频繁自动切节点、避开受限地区、清理冲突扩展。",
    "path": "blog/claude-account-safety-nodes/index.html",
    "keywords": "Claude 封号 机场节点 Anthropic 风控 防封",
    "featured": false
  },
  {
    "title": "使用 Google Gemini 网页版与 API 时，哪些机场节点地区限制最少？",
    "desc": "梳理 Google Gemini 网页版、AI Studio 与 Gemini API 在不同国家节点下的可用性与香港地区限制说明。",
    "path": "blog/gemini-api-region-guide/index.html",
    "keywords": "Gemini 节点地区 AI Studio 香港不可用 API代理",
    "featured": false
  },
  {
    "title": "GitHub Copilot 与 Cursor AI 编程工具频繁断流怎么办？IDE 代理设置建议",
    "desc": "针对开发者使用 Cursor Tab 补全卡顿与 Copilot 连接超时问题，提供 IDE 设置、TUN 模式与节点低丢包优化思路。",
    "path": "blog/copilot-cursor-ide-network/index.html",
    "keywords": "Cursor 断流 Copilot 连接超时 IDE 代理设置",
    "featured": false
  },
  {
    "title": "Discord 与 Midjourney 高清生图载入慢？节点选择与图片缓存分流思路",
    "desc": "改善 Discord 语音频道卡顿与 Midjourney 大图预览加载缓慢的节点区域与 UDP/TCP 分流技巧。",
    "path": "blog/midjourney-discord-proxy/index.html",
    "keywords": "Discord 语音代理 Midjourney 加载慢 节点优化",
    "featured": false
  },
  {
    "title": "高校科研与论文检索（Google Scholar / arXiv / IEEE）低成本机场选择思路",
    "desc": "专为高校学生与科研人员整理的轻量网络方案：流量需求小、重视稳定性与文献批量下载防验证码技巧。",
    "path": "blog/academic-research-scholar-proxy/index.html",
    "keywords": "科研机场 Google Scholar 代理 学生党低预算机场",
    "featured": false
  },
  {
    "title": "外贸SOHO与跨境电商独立站运营如何规划稳定、合规的跨境办公网络",
    "desc": "剖析外贸 SOHO、独立站管理及邮件收发对线路稳定性与防关联的基本要求，明确区分普通共享机场与独立住宅/企业专线边界。",
    "path": "blog/cross-border-ecommerce-network/index.html",
    "keywords": "外贸机场 跨境电商网络 防关联 注意事项",
    "featured": false
  },
  {
    "title": "远程办公与跨国 SSH / RDP 桌面连接：为什么“低抖动不丢包”比峰值带宽更重要",
    "desc": "分析程序员 SSH 远程终端、RDP 远程桌面操作卡顿的原因，教你选对低 Jitter、零丢包方向的专线方案。",
    "path": "blog/remote-work-ssh-latency/index.html",
    "keywords": "SSH 延迟卡顿 远程桌面 机场专线 低抖动",
    "featured": false
  },
  {
    "title": "留学生或海外出差临时用？机场与反向回国加速器的区别",
    "desc": "理清“出国代理机场”与“海外回国加速器”的方向差异，避免身在海外误买常规出境机场后依然打不开国内版权音乐视频。",
    "path": "blog/overseas-study-return-china/index.html",
    "keywords": "留学生 回国加速器 机场区别 海外看国内视频",
    "featured": false
  },
  {
    "title": "Telegram 频道图片和视频下载极慢怎么办？节点转发与客户端设置说明",
    "desc": "解决 Telegram 电脑端和手机端文字秒收、大视频和 GIF 转圈慢的问题，理清本地代理开关与节点 DC 位置影响。",
    "path": "blog/telegram-media-slow-fix/index.html",
    "keywords": "Telegram 下载慢 电报代理设置 DC节点",
    "featured": false
  },
  {
    "title": "拉取 GitHub Releases 与 npm/PyPI 依赖慢？开发者轻量机场流量规划",
    "desc": "为软件开发者整理的 GitHub、Docker、npm、PyPI 代理加速经验与轻量低成本机场流向分配建议。",
    "path": "blog/github-release-download-accelerate/index.html",
    "keywords": "GitHub 加速 开发者机场 npm 代理 Docker",
    "featured": false
  },
  {
    "title": "使用海外 Spotify 或美区 Apple Music 账号需要一直开着代理吗？",
    "desc": "解答使用海外音乐流媒体账号时“登录校验”“曲库加载”和“日常离线听歌”分别在什么时候才需要连接对应地区节点。",
    "path": "blog/spotify-apple-music-region/index.html",
    "keywords": "Spotify 代理 Apple Music 美区 需不需要开梯子",
    "featured": false
  },
  {
    "title": "登录 PayPal、Wise 或海外银行账户时，使用共享机场节点有哪些风控注意？",
    "desc": "警示金融账户在共享动态机场 IP 下反复横跳可能引发锁户验证的风险，提供稳妥的操作规范。",
    "path": "blog/paypal-wise-financial-ip/index.html",
    "keywords": "PayPal 代理风控 Wise 固定IP 机场安全",
    "featured": false
  },
  {
    "title": "Switch / PS5 游戏机联机与商店下载加速：主机代理与软路由方案对比",
    "desc": "介绍任天堂 Switch、PS5 与 Xbox 主机无法安装软件时，如何通过局域网电脑代理或软路由实现商店访问与联机。",
    "path": "blog/gaming-console-ps5-switch-proxy/index.html",
    "keywords": "Switch 代理 PS5 代理 软路由游戏加速",
    "featured": false
  },
  {
    "title": "为什么 Hysteria 2 在某些宽带下晚上突然变慢？深入解析运营商 UDP QoS 限速",
    "desc": "解释 Hysteria 2 基于 QUIC UDP 在弱网抢占优势背后的运营商 UDP QoS 限速机制及应对切换策略。",
    "path": "blog/hysteria2-udp-qos-explained/index.html",
    "keywords": "Hysteria 2 限速 UDP QoS 晚高峰变慢",
    "featured": false
  },
  {
    "title": "VLESS Reality 与 Trojan 协议安全性与抗干扰能力对比：普通用户如何看待",
    "desc": "对比现代两大 TLS 伪装协议 VLESS+Reality 与 Trojan 的握手特征、伪装机制及专线与直连场景下的选择。",
    "path": "blog/vless-reality-vs-trojan/index.html",
    "keywords": "VLESS Reality Trojan 对比 协议安全性",
    "featured": false
  },
  {
    "title": "Shadowsocks 2022 与传统 SS 协议有什么区别？为何老协议在公网直连更容易受阻",
    "desc": "讲解 Shadowsocks-2022 新加密规范如何修复早期 AEAD 重放与握手特征缺陷，以及为什么客户端必须升级内核。",
    "path": "blog/ss2022-vs-legacy-ss/index.html",
    "keywords": "Shadowsocks 2022 SS2022 传统SS 区别",
    "featured": false
  },
  {
    "title": "新兴 QUIC 协议 TUIC v5 简介：与 Hysteria 2 的异同及客户端兼容现状",
    "desc": "科普 TUIC v5 异步多路复用协议设计原理，对比它与 Hysteria 2 在移动端 0-RTT 重连体验上的特点。",
    "path": "blog/tuic-v5-protocol-intro/index.html",
    "keywords": "TUIC v5 Hysteria 2 QUIC 协议对比",
    "featured": false
  },
  {
    "title": "2026 代理传输协议演进趋势：从简单加密走向全真 TLS 拟态与复用",
    "desc": "回顾代理协议从早期混淆到 VLESS Reality、AnyTLS 等现代化抗指纹协议的演进逻辑，帮助用户理解行业技术方向。",
    "path": "blog/anytls-and-future-protocols/index.html",
    "keywords": "2026 代理协议趋势 TLS拟态 AnyTLS Reality",
    "featured": false
  },
  {
    "title": "公网直连、国内 BGP 中转与 IPLC/IEPL 专线成本差异拆解：一分钱一分货的边界",
    "desc": "从上游带宽采购单价角度拆解为什么直连机场可以卖很便宜而真正纯 IPLC/IEPL 专线存在价格底线。",
    "path": "blog/direct-vs-relay-vs-iplc/index.html",
    "keywords": "公网直连 BGP中转 IPLC成本 为什么专线贵",
    "featured": false
  },
  {
    "title": "机场常说的“多线 BGP 入口”和“Anycast 任播”是什么意思？对稳定性有何影响",
    "desc": "拆解机场宣传中常见的 BGP 入口和 Anycast 任播技术名词，说明它们对电信联通移动就近接入与抗单点故障的作用。",
    "path": "blog/anycast-vs-bgp-entry/index.html",
    "keywords": "多线BGP入口 Anycast任播 机场架构名词",
    "featured": false
  },
  {
    "title": "什么是双 ISP 原生住宅 IP？为什么比普通机房 IP 更难被 AI 与流媒体封禁",
    "desc": "科普“双 ISP（Dual-ISP）”与“住宅 IP”在目标平台风控数据库中的权重优势，以及如何理性看待机场的原生落地说明。",
    "path": "blog/double-isp-residential-ip/index.html",
    "keywords": "双ISP 住宅IP 原生IP AI解锁 流媒体解锁",
    "featured": false
  },
  {
    "title": "什么是 DNS 污染与劫持？为什么换了优质节点有时依然解析出错误 IP",
    "desc": "解释本地 DNS 污染如何影响代理连线，以及为什么在客户端启用远端 DNS 解析或 Fake-IP 能彻底绕过污染。",
    "path": "blog/dns-pollution-hijack-guide/index.html",
    "keywords": "DNS污染 DNS劫持 代理打不开网页 Fake-IP",
    "featured": false
  },
  {
    "title": "Clash 配置中的 DoH、DoT 与 DoQ 加密 DNS 有必要折腾吗？合理配置建议",
    "desc": "讲清 Clash DNS 模块中 nameserver、fallback 与 DoH/DoT/DoQ 的分工，避免乱抄超长 DNS 列表反而拖慢国内网站打开速度。",
    "path": "blog/doh-dot-doq-in-clash/index.html",
    "keywords": "Clash DNS DoH DoT DoQ nameserver fallback",
    "featured": false
  },
  {
    "title": "浏览器 WebRTC 泄漏真实公网 IP 的原理及 Chrome/Edge 防护扩展说明",
    "desc": "说明为什么浏览器音视频通信接口 WebRTC 能在已挂代理时探测到真实本地 IP，以及如何在主流浏览器关闭或限制。",
    "path": "blog/webrtc-ip-leak-prevention/index.html",
    "keywords": "WebRTC 泄漏 真实IP Chrome 防护扩展",
    "featured": false
  },
  {
    "title": "电脑时间慢了两分钟导致全节点无法连接？TLS 证书与协议时间戳校验科普",
    "desc": "很多双系统用户或主板电池耗尽电脑遇到的玄学问题：所有机场节点全超时，其实只是系统时间偏差超过 90 秒。",
    "path": "blog/system-time-sync-tls-error/index.html",
    "keywords": "系统时间不准 机场连不上 TLS时间戳校验",
    "featured": false
  },
  {
    "title": "机场官网打不开了是不是跑路了？区分“域名被墙”与“真失联”的排查步骤",
    "desc": "冷静判断老机场网页打不开的真正原因：是官网入口域名遭到本地 DNS 污染，还是订阅节点也已经全线停止响应。",
    "path": "blog/airport-website-blocked-access/index.html",
    "keywords": "机场官网打不开 域名被墙 机场跑路判断",
    "featured": false
  },
  {
    "title": "如何判断你的机场订阅流量被盗刷？异常流量排查与防泄密清单",
    "desc": "指导用户在发现机场月流量异常快速消耗时，区分本地后台同步（如系统更新/BT）与订阅 Token 泄露被别人盗用。",
    "path": "blog/subscription-token-compromise/index.html",
    "keywords": "机场流量异常 订阅泄露 重置订阅 连接日志",
    "featured": false
  },
  {
    "title": "购买机场用支付宝还是 USDT？各自便利性、可追溯性与消费维权现实分析",
    "desc": "客观分析跨境代理服务支付方式选择中的便利性、实名关联风险与支付渠道稳定性问题。",
    "path": "blog/payment-privacy-alipay-usdt/index.html",
    "keywords": "机场支付方式 支付宝 USDT 购买注意",
    "featured": false
  },
  {
    "title": "为什么不要和陌生人合租机场账号或购买拼车节点？并发封号与隐私风险",
    "desc": "剖析闲鱼/社交群低价“机场合租拼车”背后的三大隐患：IP 并发超限封号、账号密码随时被改与订阅被转卖。",
    "path": "blog/shared-account-risks/index.html",
    "keywords": "机场合租 拼车节点 风险 并发封号",
    "featured": false
  },
  {
    "title": "网上免费的“公益机场”和“免费 VPN 节点”能用吗？流量嗅探与木马风险警示",
    "desc": "客观分析网络上流传的免费公益机场、GitHub 免费节点订阅池及破解版 VPN App 背后的隐私安全与稳定性风险。",
    "path": "blog/free-vpn-and-free-nodes-risk/index.html",
    "keywords": "免费VPN 公益机场 免费节点 安全风险",
    "featured": false
  },
  {
    "title": "如何识破推广软文里的“千兆测速图”？单线程、多线程与本地宽带瓶颈解读",
    "desc": "拆解各类测速图里的常见水分：凌晨闲时测速、机房服务器本地环回测速以及多线程叠加虚高，教你理性看待评测信息。",
    "path": "blog/speedtest-screenshot-traps/index.html",
    "keywords": "机场测速图 真假 测速陷阱 单线程速度",
    "featured": false
  },
  {
    "title": "节点延迟 20ms 就一定比 150ms 快吗？看懂 TCP 握手、吞吐量与丢包率",
    "desc": "用通俗易懂的公路比喻解释网络延迟（Ping）、带宽吞吐量（Bandwidth）和丢包率（Loss）三者的关系。",
    "path": "blog/ping-latency-vs-real-speed/index.html",
    "keywords": "Ping延迟 网速区别 丢包率 吞吐量",
    "featured": false
  },
  {
    "title": "什么是晚高峰（20:00–23:00）？为什么白天秒开 4K 晚上却转圈",
    "desc": "分析每天晚上 8 点至 11 点跨境网络整体拥堵的潮汐效应，区分本地出口拥堵与机场节点超售。",
    "path": "blog/peak-hour-congestion-hours/index.html",
    "keywords": "晚高峰拥堵 机场晚上卡顿 超售鉴别",
    "featured": false
  },
  {
    "title": "跨境代理偶尔打开大网页半截卡住？聊聊 MTU 分片与网络稳定性调优",
    "desc": "科普家庭 PPPoE 拨号、双层封装导致的 MTU 超限分片现象，以及何时应该微调路由器或客户端 MTU 值。",
    "path": "blog/mtu-fragmentation-and-tcp/index.html",
    "keywords": "MTU 分片 代理网页加载一半卡住 TUN MTU",
    "featured": false
  },
  {
    "title": "宽带光猫改桥接还是路由拨号？本地网络环境对代理稳定性的实际影响",
    "desc": "梳理本地光猫 NAT 层数、Wi-Fi 信道干扰与网线质量对机场体验的影响，避免把家里路由器卡顿当成机场问题。",
    "path": "blog/local-isp-nat-and-ipv4/index.html",
    "keywords": "光猫桥接 路由器并发 NAT 机场断流排查",
    "featured": false
  },
  {
    "title": "家庭宽带如何用不同运营商或手机热点作为代理断网应急备份",
    "desc": "当某一家宽带区域出口临时故障或施工维护时，利用不同运营商手机热点切换实现低成本无缝应急。",
    "path": "blog/dual-wan-failover-home/index.html",
    "keywords": "跨运营商 手机热点 代理应急备份",
    "featured": false
  },
  {
    "title": "机场“按自然月重置”和“按购买日重置”流量计费差异及选购计算",
    "desc": "提醒新手看清机场面板的流量重置规则：按每月 1 号重置还是按下单日期每月循环重置，避免月底下单吃亏。",
    "path": "blog/airport-traffic-reset-date/index.html",
    "keywords": "机场流量重置 自然月重置 购买日重置",
    "featured": false
  },
  {
    "title": "机场后台是怎么计算“在线设备数限制”的？多终端挂机避免触发误封",
    "desc": "解释机场后端通过活跃源 IP 数还是会话数统计“设备并发限制”，指导家庭多终端用户合理规划避免触发超限拦截。",
    "path": "blog/device-limit-ip-counting/index.html",
    "keywords": "机场设备数限制 在线IP限制 多设备并发",
    "featured": false
  },
  {
    "title": "月付 10 元以内的超低门槛机场怎么选？对比飞V（¥4.9）与微风网络（¥8）",
    "desc": "基于统一数据库公开参数，横向对比月付 10 元以下超低门槛方案：飞V（¥4.9/100GB）与微风网络 Breezenet（¥8/200GB）。",
    "path": "blog/under-10-yuan-airports-analysis/index.html",
    "keywords": "10元以下机场 便宜机场推荐 飞V 微风网络",
    "featured": false
  },
  {
    "title": "月付 20 元主力档位横评：暮光网络、跨界、灵动云、全球云公开参数对比",
    "desc": "对比 4 家同为 ¥20/月起步的主力机场：暮光网络、跨界、灵动云与全球云，从协议、线路、地区与并发细节帮你区分。",
    "path": "blog/20-yuan-tier-airports-comparison/index.html",
    "keywords": "20元机场 暮光网络 跨界 灵动云 全球云 对比",
    "featured": false
  },
  {
    "title": "¥24–¥25 档 IPLC/IEPL 纯专线对比：隐形人、闪跃 FlashLeap、灵猫与梯子云",
    "desc": "深入对比 4 家 ¥24–¥25 档中高端专线机场：隐形人、闪跃 FlashLeap、灵猫与梯子云 LadderCloud 的设备数、协议及适用差异。",
    "path": "blog/24-25-yuan-iplc-tier-comparison/index.html",
    "keywords": "隐形人 闪跃 FlashLeap 灵猫 梯子云 专线机场对比",
    "featured": false
  },
  {
    "title": "每月需要 300GB 以上流量看 4K 视频？微风网络进阶版与飞猫云畅享版对比",
    "desc": "梳理 14 家机场中单月提供 300GB–500GB 大流量档位的套餐与每 GB 成本，适合重度 4K 流媒体与高频下载用户。",
    "path": "blog/high-traffic-300gb-plans/index.html",
    "keywords": "大流量机场 300GB 500GB 4K看视频机场",
    "featured": false
  },
  {
    "title": "不限时按量付费流量包适合什么人？以飞V ¥29/200GB 为例说明备用策略",
    "desc": "分析永久不清零“不限时按量流量包”的真实使用场景：极低频海外查阅与主力机场断连应急备用。",
    "path": "blog/one-time-data-pack-guide/index.html",
    "keywords": "不限时流量包 机场按量付费 飞V 备用机场",
    "featured": false
  },
  {
    "title": "看到飞猫云/萤火虫“年付折算 ¥7–¥8/月”很心动？先算清试错成本再下单",
    "desc": "拆解“年付折算价”在营销展示和实际现金支出上的差异，对比飞猫云与萤火虫的年付档与月付档选择逻辑。",
    "path": "blog/annual-discount-vs-monthly-trial/index.html",
    "keywords": "飞猫云 年付 萤火虫 年付折算 月付试错",
    "featured": false
  },
  {
    "title": "家里手机电脑平板软路由超过 5 台设备？对比支持 5–8 台并发的机场方案",
    "desc": "梳理 14 家机场中入门即支持 5 台、进阶支持 6–8 台设备同时在线的套餐档位，满足多终端个人与家庭使用。",
    "path": "blog/multi-device-8-connections-guide/index.html",
    "keywords": "多设备机场 8台设备并发 机场设备限制",
    "featured": false
  },
  {
    "title": "微风网络 Breezenet 与飞猫云怎么选？大流量平价专线与双线中转架构差异",
    "desc": "详细对比当前全站每 GB 性价比最高的两家平价大流量代表：微风网络 Breezenet 与飞猫云。",
    "path": "blog/breezenet-vs-feimaoyun/index.html",
    "keywords": "微风网络 Breezenet 飞猫云 对比 性价比机场",
    "featured": false
  },
  {
    "title": "隐形人与闪跃 FlashLeap 横向对比：设备并发、协议支持与专线适用人群",
    "desc": "同样定价 ¥24/月起的纯专线选手对比：隐形人（144GB、5–8台设备、三协议）对比闪跃 FlashLeap（150GB、4–6台设备、双协议）。",
    "path": "blog/yinxingren-vs-flashleap/index.html",
    "keywords": "隐形人 闪跃 FlashLeap 对比 IEPL IPLC专线",
    "featured": false
  },
  {
    "title": "无忧（¥19/100GB）与灵猫（¥25/150GB）对比：入门 IPLC 专线怎么挑",
    "desc": "对比同为 IPLC 专线定位的无忧（¥19/100GB）与灵猫（¥25/150GB）两家机场的价格、流量、协议与区域覆盖。",
    "path": "blog/wuyou-vs-lingmao/index.html",
    "keywords": "无忧 灵猫 对比 IPLC专线机场",
    "featured": false
  },
  {
    "title": "暮光网络与全球云对比：同为 ¥20/120GB 起步，协议与线路差异在哪里",
    "desc": "对比参数完全同阶（¥20/120GB、¥38/300GB）的暮光网络与全球云在专线定位、VLESS/Trojan/SS 协议和地区上的细分差别。",
    "path": "blog/muguang-vs-quanqiuyun/index.html",
    "keywords": "暮光网络 全球云 对比 20元机场",
    "featured": false
  },
  {
    "title": "跨界（SS 全专线）与灵动云（Trojan 优化节点）定位对比分析",
    "desc": "分析同为 ¥20 起步但协议和架构路线截然不同的跨界与灵动云两家机场，帮你在轻量 SS 与稳妥 Trojan 间抉择。",
    "path": "blog/kuajie-vs-lingdongcloud/index.html",
    "keywords": "跨界 灵动云 对比 Shadowsocks Trojan",
    "featured": false
  },
  {
    "title": "浪网 WaveNet 与梯子云 LadderCloud 对比：自研优化与大流量弹性方案抉择",
    "desc": "对比定位中进阶的浪网 WaveNet（¥30/150GB、5–8 台设备）与梯子云 LadderCloud（¥25/125GB、最高 500GB 方案）。",
    "path": "blog/wavenet-vs-laddercloud/index.html",
    "keywords": "浪网 WaveNet 梯子云 LadderCloud 对比",
    "featured": false
  },
  {
    "title": "萤火虫（Firefly）与飞V对比：轻度资料检索用户选哪家更合适",
    "desc": "比较两家主打亲民轻量路线的品牌：萤火虫（Firefly，支持 VLESS 与 ¥16/160GB 月付）与飞V（¥4.9 月付及 ¥29 不限时包）。",
    "path": "blog/firefly-vs-feiv/index.html",
    "keywords": "萤火虫 Firefly 飞V 对比 轻量机场",
    "featured": false
  },
  {
    "title": "使用机场优惠码（如 weifeng90、yxr888 等）下单前的 4 个核验注意事项",
    "desc": "梳理当前收录品牌的优惠码（weifeng90、flycat888、wuyou666、shanyue、firefly、yxr888、tt88），并提醒下单前核对有效期与续费条款。",
    "path": "blog/coupon-code-usage-checklist/index.html",
    "keywords": "机场优惠码 weifeng90 flycat888 yxr888 下单注意",
    "featured": false
  },
  {
    "title": "2026 高性价比“1 主力 + 1 备用”机场组合思路：总月费控制在 ¥30 以内",
    "desc": "手把手教你把两家完全不同架构与线路的机场搭配使用，只花极少额外成本把断网风险降到最低。",
    "path": "blog/two-airport-backup-matrix/index.html",
    "keywords": "1+1机场组合 备用机场推荐 防失联策略",
    "featured": false
  },
  {
    "title": "重度开发者与 4K 观影党年度总支出测算：流量规划与套餐升级时机",
    "desc": "帮重度用户理清到底应该买大流量入门版还是高阶专线千兆版，对比全年实际成本与流量溢出浪费。",
    "path": "blog/heavy-user-monthly-cost-calc/index.html",
    "keywords": "重度用户机场预算 年度支出 流量规划",
    "featured": false
  },
  {
    "title": "小型跨境团队多人共用还是各自购买独立订阅？权限隔离与并发控制建议",
    "desc": "给 3–10 人小型研发或外贸团队的建议：为什么每人独立小额订阅比所有人合用同一个大账号更安全好管理。",
    "path": "blog/enterprise-team-vpn-alternative/index.html",
    "keywords": "团队机场 共用账号 权限隔离 跨境办公",
    "featured": false
  },
  {
    "title": "如何辩证看待网络上的机场评测文章？识别真实参数与未核实信息",
    "desc": "教你建立独立判断力：从评测文章里看价格、倍率、协议与风控声明，不被千篇一律的“全绿测速图”和“第一名推荐”牵着走。",
    "path": "blog/how-to-read-airport-reviews/index.html",
    "keywords": "怎么看机场评测 识别软文 客观评测标准",
    "featured": false
  },
  {
    "title": "2026 购买机场前后完整核查清单（收藏级一步步对照表）",
    "desc": "把选购前、下单时、导入后三阶段的关键检查点浓缩为一张可照着勾选的实战核查清单，新手零失误上手。",
    "path": "blog/2026-airport-checklist-summary/index.html",
    "keywords": "机场购买清单 2026 机场核查步骤 新手避坑表",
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
    "desc": "通过 Gmail（xintangtang888@gmail.com）或 Telegram（@xintangtang）向机场维度提交套餐价格变动通知、域名变更勘误与商务合作洽谈。",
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
