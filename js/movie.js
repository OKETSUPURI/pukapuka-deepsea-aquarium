/* ============================================================
   曲・映像の部屋（movie.html）
   サムネイル一覧の絞り込み（すべて／映像／音楽）。
   サムネ自体は外部サイト（YouTube / ニコニコ動画）へのリンク。
   ============================================================ */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var filterBtns = document.querySelectorAll(".media-filter__btn");
    var cards = document.querySelectorAll(".media-card");
    if (!filterBtns.length || !cards.length) {
      return;
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filter = btn.getAttribute("data-filter");
        filterBtns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        cards.forEach(function (card) {
          var type = card.getAttribute("data-media-type");
          var show = filter === "all" || type === filter;
          card.hidden = !show;
        });
      });
    });

    filterBtns.forEach(function (btn) {
      btn.setAttribute(
        "aria-pressed",
        btn.classList.contains("is-active") ? "true" : "false"
      );
    });
  });
})();
