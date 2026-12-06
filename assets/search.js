(function () {
  var input = document.getElementById("repo-search");
  var cards = Array.prototype.slice.call(document.querySelectorAll(".repo-card"));
  var countEl = document.getElementById("visible-count");
  var emptyEl = document.getElementById("search-empty");
  var langButtons = Array.prototype.slice.call(document.querySelectorAll("[data-filter-lang]"));
  var catButtons = Array.prototype.slice.call(document.querySelectorAll("[data-filter-cat]"));
  if (!cards.length) return;

  var activeLang = "";
  var activeCat = "";

  function applyFilters() {
    var query = (input && input.value ? input.value : "").trim().toLowerCase();
    var visible = 0;
    cards.forEach(function (card) {
      var haystack = (card.getAttribute("data-search") || "").toLowerCase();
      var lang = card.getAttribute("data-lang") || "";
      var cat = card.getAttribute("data-category") || "";
      var okQuery = !query || haystack.indexOf(query) !== -1;
      var okLang = !activeLang || lang === activeLang;
      var okCat = !activeCat || cat === activeCat;
      var show = okQuery && okLang && okCat;
      card.hidden = !show;
      if (show) visible++;
    });
    if (countEl) countEl.textContent = String(visible);
    if (emptyEl) emptyEl.hidden = visible > 0;
  }

  if (input) input.addEventListener("input", applyFilters);

  langButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var val = btn.getAttribute("data-filter-lang") || "";
      activeLang = activeLang === val ? "" : val;
      langButtons.forEach(function (b) {
        b.setAttribute("aria-pressed", (b.getAttribute("data-filter-lang") || "") === activeLang ? "true" : "false");
      });
      applyFilters();
    });
  });

  catButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var val = btn.getAttribute("data-filter-cat") || "";
      activeCat = activeCat === val ? "" : val;
      catButtons.forEach(function (b) {
        b.setAttribute("aria-pressed", (b.getAttribute("data-filter-cat") || "") === activeCat ? "true" : "false");
      });
      applyFilters();
    });
  });
})();
