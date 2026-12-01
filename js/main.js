(function () {
  var rootPrefix = document.body.getAttribute("data-root") || ".";

  function relUrl(path) {
    if (rootPrefix === ".") return path;
    return rootPrefix + "/" + path;
  }

  // Mobile Menu Toggle
  var toggleBtn = document.getElementById("nav-toggle");
  var mainNav = document.getElementById("main-nav");
  if (toggleBtn && mainNav) {
    toggleBtn.addEventListener("click", function () {
      var expanded = mainNav.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", expanded ? "true" : "false");
    });
  }

  // Search Modal
  var searchBtn = document.getElementById("search-open-btn");
  var searchModal = document.getElementById("search-modal");
  var searchClose = document.getElementById("search-close-btn");
  var searchInput = document.getElementById("site-search-input");
  var searchResults = document.getElementById("site-search-results");

  // Contact Modal & Copy Helpers
  var contactBtn = document.getElementById("contact-open-btn");
  var contactModal = document.getElementById("contact-modal");
  var contactClose = document.getElementById("contact-close-btn");

  function openContact() {
    closeSearch();
    if (!contactModal) return;
    contactModal.classList.add("open");
    contactModal.setAttribute("aria-hidden", "false");
  }

  function closeContact() {
    if (!contactModal) return;
    contactModal.classList.remove("open");
    contactModal.setAttribute("aria-hidden", "true");
  }

  function openSearch() {
    closeContact();
    if (!searchModal) return;
    searchModal.classList.add("open");
    searchModal.setAttribute("aria-hidden", "false");
    if (searchInput) {
      searchInput.value = "";
      renderResults("");
      setTimeout(function () {
        searchInput.focus();
      }, 30);
    }
  }

  if (contactBtn) {
    contactBtn.addEventListener("click", openContact);
  }
  if (contactClose) {
    contactClose.addEventListener("click", closeContact);
  }
  if (contactModal) {
    contactModal.addEventListener("click", function (e) {
      if (e.target === contactModal) closeContact();
    });
  }

  document.addEventListener("click", function (e) {
    var copyBtn = e.target.closest ? e.target.closest(".copy-contact-btn") : null;
    if (!copyBtn) return;
    var val = copyBtn.getAttribute("data-copy");
    if (!val) return;
    var origText = copyBtn.getAttribute("data-orig-text") || copyBtn.textContent;
    copyBtn.setAttribute("data-orig-text", origText);

    function showCopied() {
      copyBtn.textContent = "已复制 ✓";
      clearTimeout(copyBtn._copyTimer);
      copyBtn._copyTimer = setTimeout(function () {
        copyBtn.textContent = origText;
      }, 2000);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).then(showCopied, function () {
        fallbackCopy(val);
        showCopied();
      });
    } else {
      fallbackCopy(val);
      showCopied();
    }
  });

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (_) {}
    document.body.removeChild(ta);
  }

  function closeSearch() {
    if (!searchModal) return;
    searchModal.classList.remove("open");
    searchModal.setAttribute("aria-hidden", "true");
  }

  function renderResults(query) {
    if (!searchResults) return;
    var index = window.JICHANG_SEARCH_INDEX || [];
    var q = (query || "").trim().toLowerCase();
    var matched = index.filter(function (item) {
      if (!q) return item.featured;
      return (
        item.title.toLowerCase().indexOf(q) !== -1 ||
        item.desc.toLowerCase().indexOf(q) !== -1 ||
        item.keywords.toLowerCase().indexOf(q) !== -1
      );
    });

    if (matched.length === 0) {
      searchResults.innerHTML =
        '<div style="padding:1rem;color:#64748b;font-size:0.92rem;">未找到匹配的机场、教程或百科词条，请更换关键词尝试。</div>';
      return;
    }

    searchResults.innerHTML = matched
      .slice(0, 12)
      .map(function (item) {
        return (
          '<a class="search-result-item" href="' +
          relUrl(item.path) +
          '">' +
          '<div class="search-result-title">' +
          escapeHtml(item.title) +
          "</div>" +
          '<div class="search-result-desc">' +
          escapeHtml(item.desc) +
          "</div>" +
          "</a>"
        );
      })
      .join("");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  if (searchBtn) {
    searchBtn.addEventListener("click", openSearch);
  }
  if (searchClose) {
    searchClose.addEventListener("click", closeSearch);
  }
  if (searchModal) {
    searchModal.addEventListener("click", function (e) {
      if (e.target === searchModal) closeSearch();
    });
  }
  if (searchInput) {
    searchInput.addEventListener("input", function (e) {
      renderResults(e.target.value);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeSearch();
      closeContact();
    }
  });

  // Hub Category Filter (guides & blog)
  var filterBar = document.querySelector("[data-filter-bar]");
  if (filterBar) {
    var chips = filterBar.querySelectorAll("[data-filter-cat]");
    var items = document.querySelectorAll("[data-item-cat]");
    var countEl = document.getElementById("filter-count");
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var cat = chip.getAttribute("data-filter-cat");
        chips.forEach(function (c) {
          c.classList.remove("btn-primary");
          c.classList.add("btn-secondary");
        });
        chip.classList.remove("btn-secondary");
        chip.classList.add("btn-primary");
        var visible = 0;
        items.forEach(function (item) {
          var itemCat = item.getAttribute("data-item-cat");
          var show = cat === "all" || itemCat === cat;
          item.style.display = show ? "" : "none";
          if (show) visible++;
        });
        if (countEl) countEl.textContent = String(visible);
      });
    });
  }

  // Homepage Matrix Filter Pills
  var matrixControls = document.getElementById("matrix-controls");
  if (matrixControls) {
    var mBtns = matrixControls.querySelectorAll("[data-matrix-filter]");
    var mRows = document.querySelectorAll("tr[data-cats]");
    mBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var f = btn.getAttribute("data-matrix-filter");
        mBtns.forEach(function (b) {
          b.classList.remove("btn-primary");
          b.classList.add("btn-secondary");
        });
        btn.classList.remove("btn-secondary");
        btn.classList.add("btn-primary");
        mRows.forEach(function (row) {
          if (f === "all") {
            row.style.display = "";
          } else {
            var cats = (row.getAttribute("data-cats") || "").split(",");
            row.style.display = cats.indexOf(f) !== -1 ? "" : "none";
          }
        });
      });
    });
  }

  // Magazine Feed Tabs (Blog vs Glossary)
  var tabBar = document.querySelector("[data-tab-bar]");
  if (tabBar) {
    var tabBtns = tabBar.querySelectorAll("[data-tab-target]");
    var tabPanels = document.querySelectorAll(".tab-panel[data-tab-panel]");
    tabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-tab-target");
        tabBtns.forEach(function (b) {
          b.classList.remove("btn-primary");
          b.classList.add("btn-secondary");
        });
        btn.classList.remove("btn-secondary");
        btn.classList.add("btn-primary");
        tabPanels.forEach(function (panel) {
          panel.classList.toggle("hidden", panel.getAttribute("data-tab-panel") !== target);
        });
      });
    });
  }

  // Back to Top Button
  var backToTop = document.getElementById("back-to-top");
  if (backToTop) {
    window.addEventListener(
      "scroll",
      function () {
        if (window.scrollY > 420) {
          backToTop.classList.add("visible");
        } else {
          backToTop.classList.remove("visible");
        }
      },
      { passive: true }
    );
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
