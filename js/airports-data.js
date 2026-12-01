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
