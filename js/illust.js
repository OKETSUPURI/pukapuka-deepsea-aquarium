/* ============================================================
   イラストの部屋（illust.html）
   縦スクロールに連動して、額縁入りの絵が横へ流れる展示回廊。
   スクロール量に応じてギャラリーのトラックを横へ移動させる。
   ============================================================ */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var section = document.getElementById("illust-scroll-section");
    var track = document.getElementById("illust-track");
    if (!section || !track) {
      return;
    }

    var prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function update() {
      var rect = section.getBoundingClientRect();
      var total = section.offsetHeight - window.innerHeight;
      if (total <= 0) {
        track.style.transform = "translateX(0px)";
        return;
      }
      var progress = Math.min(1, Math.max(0, -rect.top / total));
      var maxShift = Math.max(0, track.scrollWidth - window.innerWidth);
      track.style.transform = "translateX(" + -progress * maxShift + "px)";
    }

    if (prefersReducedMotion) {
      track.style.transform = "translateX(0px)";
      return;
    }

    var ticking = false;
    function requestUpdate() {
      if (ticking) {
        return;
      }
      ticking = true;
      window.requestAnimationFrame(function () {
        ticking = false;
        update();
      });
    }

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    update();
  });
})();
