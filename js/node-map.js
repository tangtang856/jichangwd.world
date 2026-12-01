(function () {
  var mapContainer = document.getElementById("node-hub-panel");
  if (!mapContainer) return;

  var airports = window.JICHANG_AIRPORTS || [];
  var detailBox = document.getElementById("country-detail-card");
  var countryBtns = mapContainer.querySelectorAll(".country-btn[data-region]");
  var mapNodes = mapContainer.querySelectorAll(".map-node-group[data-region]");
  var mapArcs = mapContainer.querySelectorAll(".map-arc[data-region]");

  var REGION_INFO = {
    "香港": {
      code: "HK",
      title: "香港节点（HK · 亚太低延迟首选）",
      desc: "物理距大陆最近，常规浏览、GitHub 与 4K 视频响应最快；注意 ChatGPT/Claude 与 TikTok 普遍屏蔽香港 IP。",
      tags: "日常主力 / 低延迟浏览 / 港区流媒体",
    },
    "日本": {
      code: "JP",
      title: "日本节点（JP · 全能主力区域）",
      desc: "兼顾东亚较短海缆路径与高服务兼容性，全面支持 ChatGPT、Claude、Gemini、日区流媒体及外服游戏联机。",
      tags: "AI 办公 / 日区流媒体 / 东亚低延迟",
    },
    "新加坡": {
      code: "SG",
      title: "新加坡节点（SG · 东南亚骨干枢纽）",
      desc: "国际带宽储备充沛，适合作为晚高峰日港拥挤时的稳定分流，支持 AI 工具与东南亚跨境业务。",
      tags: "AI 办公 / 东南亚 TikTok / 高带宽",
    },
    "台湾": {
      code: "TW",
      title: "台湾节点（TW · 繁中资源与东亚备份）",
      desc: "主要服务于 B 站港澳台限定番剧、巴哈姆特动画疯及台区流媒体，并支持多数主流 AI 平台。",
      tags: "动画疯 / 港澳台番剧 / 繁中服务",
    },
    "美国": {
      code: "US",
      title: "美国节点（US · 全量功能与美区业务）",
      desc: "延迟高于亚洲区，但拥有最全的 AI 新功能首发支持、美区 Apple ID、PayPal 与美区流媒体片库。",
      tags: "全量 AI / 美区 Apple / 跨境金融",
    },
    "韩国": {
      code: "KR",
      title: "韩国节点（KR · 韩服与北方就近节点）",
      desc: "适合韩区流媒体、韩服手游联机以及华北/东北地区作为低延迟备选路由，仅部分高阶品牌覆盖。",
      tags: "韩服游戏 / 韩区影音 / 东亚备份",
    },
    "英国": {
      code: "UK",
      title: "英国节点（UK · 欧洲枢纽与学术）",
      desc: "适合访问英国本地电商、BBC 等欧区流媒体、欧洲合规业务及部分学术科研数据库。",
      tags: "英区流媒体 / 欧洲电商 / 科研文献",
    },
    "德国": {
      code: "DE",
      title: "德国节点（DE · 欧陆法兰克福中心）",
      desc: "法兰克福网络交换中心覆盖广泛，适用于亚马逊欧洲站运维与欧区本地化服务测试。",
      tags: "欧区业务 / 跨境后台 / 德区服务",
    },
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function selectRegion(regionKey) {
    var info = REGION_INFO[regionKey];
    if (!info || !detailBox) return;

    countryBtns.forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-region") === regionKey);
    });
    mapNodes.forEach(function (node) {
      node.classList.toggle("active", node.getAttribute("data-region") === regionKey);
    });
    mapArcs.forEach(function (arc) {
      arc.classList.toggle("active", arc.getAttribute("data-region") === regionKey);
    });

    var matched = airports.filter(function (ap) {
      return (ap.regions || []).indexOf(regionKey) !== -1;
    });

    var brandsHtml = matched
      .slice(0, 6)
      .map(function (ap) {
        return (
          '<a class="country-brand-link" href="airport/' +
          encodeURIComponent(ap.slug) +
          '/index.html" title="查看 ' +
          escapeHtml(ap.name) +
          ' 资料">' +
          escapeHtml(ap.name.split(" ")[0]) +
          " (¥" +
          escapeHtml(ap.startingPrice) +
          "起)</a>"
        );
      })
      .join("");

    detailBox.innerHTML =
      "<h3>" +
      escapeHtml(info.title) +
      "</h3>" +
      "<p>" +
      escapeHtml(info.desc) +
      "</p>" +
      '<div style="font-size:0.76rem;color:#99f6e4;">适用：' +
      escapeHtml(info.tags) +
      " · 收录覆盖：<strong>" +
      matched.length +
      " 家</strong>（实测速率：尚未核实）</div>" +
      '<div class="country-brands-pills">' +
      brandsHtml +
      "</div>";
  }

  countryBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      selectRegion(btn.getAttribute("data-region"));
    });
  });

  mapNodes.forEach(function (node) {
    node.addEventListener("click", function () {
      selectRegion(node.getAttribute("data-region"));
    });
  });

  // Gentle auto-highlight demo every 4.5s until user interacts
  var regionKeys = Object.keys(REGION_INFO);
  var idx = 0;
  var userInteracted = false;

  mapContainer.addEventListener("click", function () {
    userInteracted = true;
  });

  setInterval(function () {
    if (userInteracted) return;
    idx = (idx + 1) % regionKeys.length;
    selectRegion(regionKeys[idx]);
  }, 4500);

  selectRegion("香港");
})();
