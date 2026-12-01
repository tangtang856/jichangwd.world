(function () {
  var airports = window.JICHANG_AIRPORTS || [];
  var rootPrefix = document.body.getAttribute("data-root") || "..";
  var selectedIds = ["breezenet", "yinxingren", "wuyou"];

  var selectEl = document.getElementById("compare-add-select");
  var addBtn = document.getElementById("compare-add-btn");
  var clearBtn = document.getElementById("compare-clear-btn");
  var chipsEl = document.getElementById("compare-chips");
  var tableContainer = document.getElementById("compare-table-container");
  var statusMsg = document.getElementById("compare-status-msg");

  if (!selectEl || !tableContainer) return;

  function relUrl(path) {
    if (rootPrefix === ".") return path;
    return rootPrefix + "/" + path;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getLowestVerifiedPlan(ap) {
    var verified = (ap.plans || []).filter(function (p) {
      return (
        p.verifiedForValueRanking &&
        p.monthlyEquivalentPrice !== null &&
        p.monthlyEquivalentTrafficGb !== null &&
        p.monthlyEquivalentTrafficGb > 0
      );
    });
    if (verified.length === 0) return null;
    verified.sort(function (a, b) {
      return (
        a.monthlyEquivalentPrice / a.monthlyEquivalentTrafficGb -
        b.monthlyEquivalentPrice / b.monthlyEquivalentTrafficGb
      );
    });
    return verified[0];
  }

  function getMonthlyStarterPlan(ap) {
    var monthly = (ap.plans || []).filter(function (p) {
      return p.billingCycle === "monthly" && p.price > 0;
    });
    if (monthly.length === 0) return null;
    monthly.sort(function (a, b) {
      return a.price - b.price;
    });
    return monthly[0];
  }

  function populateSelect() {
    selectEl.innerHTML = airports
      .map(function (ap) {
        var disabled = selectedIds.indexOf(ap.id) !== -1 ? " disabled" : "";
        return (
          '<option value="' +
          escapeHtml(ap.id) +
          '"' +
          disabled +
          ">" +
          escapeHtml(ap.name) +
          "</option>"
        );
      })
      .join("");
  }

  function renderChips() {
    chipsEl.innerHTML = selectedIds
      .map(function (id) {
        var ap = airports.find(function (item) {
          return item.id === id;
        });
        if (!ap) return "";
        return (
          '<span class="chip">' +
          escapeHtml(ap.name) +
          ' <button type="button" data-remove="' +
          escapeHtml(id) +
          '" aria-label="移除 ' +
          escapeHtml(ap.name) +
          '">×</button></span>'
        );
      })
      .join("");

    var buttons = chipsEl.querySelectorAll("button[data-remove]");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var remId = btn.getAttribute("data-remove");
        selectedIds = selectedIds.filter(function (id) {
          return id !== remId;
        });
        updateAll();
      });
    });
  }

  function renderTable() {
    var chosen = selectedIds
      .map(function (id) {
        return airports.find(function (ap) {
          return ap.id === id;
        });
      })
      .filter(Boolean);

    if (chosen.length === 0) {
      statusMsg.textContent = "当前未选择任何机场，请从上方下拉框添加 2–4 家机场进行对比。";
      tableContainer.innerHTML =
        '<div class="callout callout-info"><strong>暂无对比对象</strong><p style="margin:0.4rem 0 0;">请使用上方选择器添加至少 2 家机场（最多 4 家），系统将从统一数据库实时生成参数比较表。</p></div>';
      return;
    }

    if (chosen.length < 2) {
      statusMsg.textContent = "已选择 1 家机场，请再添加至少 1 家以便横向比较（最多 4 家）。";
    } else {
      statusMsg.textContent = "当前正在比较 " + chosen.length + " 家机场（数据来源：统一机场数据库）。";
    }

    var rows = [
      {
        label: "月付起步价格",
        render: function (ap) {
          var starter = getMonthlyStarterPlan(ap);
          return starter
            ? "¥" + starter.price + " / 月（" + escapeHtml(starter.name) + "）"
            : "尚未核实";
        },
      },
      {
        label: "入门套餐流量",
        render: function (ap) {
          var starter = getMonthlyStarterPlan(ap);
          return starter && starter.trafficGb > 0
            ? starter.trafficGb + " GB / 月（" + escapeHtml(starter.multiplierNote) + "）"
            : "尚未核实";
        },
      },
      {
        label: "最低核验每 GB 成本",
        render: function (ap) {
          var best = getLowestVerifiedPlan(ap);
          if (!best) return "尚未核实";
          var perGb = (best.monthlyEquivalentPrice / best.monthlyEquivalentTrafficGb).toFixed(2);
          return "约 ¥" + perGb + " / GB（" + escapeHtml(best.name) + "）";
        },
      },
      {
        label: "线路与节点类型",
        render: function (ap) {
          return escapeHtml(ap.lineType);
        },
      },
      {
        label: "常见节点地区",
        render: function (ap) {
          return escapeHtml((ap.regions || []).join("、"));
        },
      },
      {
        label: "支持协议",
        render: function (ap) {
          return escapeHtml((ap.protocols || []).join(" / "));
        },
      },
      {
        label: "在线设备限制",
        render: function (ap) {
          return escapeHtml(ap.deviceLimit || "尚未核实");
        },
      },
      {
        label: "AI 服务支持",
        render: function (ap) {
          return escapeHtml((ap.aiSupport || ["尚未核实"]).join("、"));
        },
      },
      {
        label: "流媒体解锁参考",
        render: function (ap) {
          return escapeHtml((ap.streamingSupport || ["尚未核实"]).join("、"));
        },
      },
      {
        label: "主要优点",
        render: function (ap) {
          return (
            '<ul style="margin:0;padding-left:1.1rem;">' +
            (ap.advantages || [])
              .map(function (x) {
                return "<li>" + escapeHtml(x) + "</li>";
              })
              .join("") +
            "</ul>"
          );
        },
      },
      {
        label: "缺点与风险提示",
        render: function (ap) {
          return (
            '<ul style="margin:0;padding-left:1.1rem;">' +
            (ap.disadvantages || [])
              .map(function (x) {
                return "<li>" + escapeHtml(x) + "</li>";
              })
              .join("") +
            "</ul>"
          );
        },
      },
      {
        label: "资料核验状态",
        render: function (ap) {
          return (
            '<span class="badge badge-warn">' +
            escapeHtml(ap.testStatusLabel) +
            "</span><br><small style=\"color:#64748b;\">核验日期：" +
            escapeHtml(ap.lastVerified || "尚未核实") +
            "</small>"
          );
        },
      },
      {
        label: "优惠码",
        render: function (ap) {
          return ap.couponCode
            ? '<span class="badge badge-green">' + escapeHtml(ap.couponCode) + "</span>"
            : "暂无公开优惠码";
        },
      },
      {
        label: "资料、评测与官网",
        render: function (ap) {
          return (
            '<a class="btn btn-sm btn-primary" href="' +
            escapeHtml(ap.affiliateUrl) +
            '" target="_blank" rel="sponsored noopener noreferrer">直达官网</a> ' +
            '<a class="btn btn-sm btn-secondary" href="' +
            relUrl("airport/" + ap.slug + "/index.html") +
            '">资料</a> ' +
            '<a class="btn btn-sm btn-secondary" href="' +
            relUrl("review/" + ap.slug + "/index.html") +
            '">评测</a>'
          );
        },
      },
    ];

    var headHtml =
      "<thead><tr><th>对比维度</th>" +
      chosen
        .map(function (ap) {
          return "<th>" + escapeHtml(ap.name) + "</th>";
        })
        .join("") +
      "</tr></thead>";

    var bodyHtml =
      "<tbody>" +
      rows
        .map(function (row) {
          return (
            "<tr><th>" +
            escapeHtml(row.label) +
            "</th>" +
            chosen
              .map(function (ap) {
                return "<td>" + row.render(ap) + "</td>";
              })
              .join("") +
            "</tr>"
          );
        })
        .join("") +
      "</tbody>";

    tableContainer.innerHTML =
      '<div class="table-wrap"><table>' + headHtml + bodyHtml + "</table></div>";
  }

  function updateAll() {
    populateSelect();
    renderChips();
    renderTable();
  }

  if (addBtn) {
    addBtn.addEventListener("click", function () {
      var val = selectEl.value;
      if (!val) return;
      if (selectedIds.indexOf(val) !== -1) return;
      if (selectedIds.length >= 4) {
        statusMsg.textContent = "最多同时对比 4 家机场，请先移除 1 家后再添加。";
        return;
      }
      selectedIds.push(val);
      updateAll();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      selectedIds = [];
      updateAll();
    });
  }

  updateAll();
})();
