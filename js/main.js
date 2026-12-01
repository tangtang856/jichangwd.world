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

  function openSearch() {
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
    if (e.key === "Escape") closeSearch();
  });
})();
