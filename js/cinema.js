/* ============================================================
   映画館（cinema.html）
   サムネを押すとカチンコが下から出てきて「カン！」と鳴り、
   スクリーンで再生エリアが開く（従来の映画館の仕組み）。
   座席（仮図形）を18席並べる。
   ============================================================ */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    // ---- 座席（仮図形）18席 ----
    var seatsEl = document.getElementById("theater-seats");
    if (seatsEl) {
      for (var i = 0; i < 18; i++) {
        var seat = document.createElement("span");
        seat.className = "theater-seat";
        seatsEl.appendChild(seat);
      }
    }

    // ---- カチンコ演出と上映 ----
    var overlay = document.getElementById("clapper-overlay");
    var clapperboard = document.getElementById("clapperboard");
    var bang = document.getElementById("clapper-bang");
    var sceneEl = document.getElementById("clapper-scene");
    var idleEl = document.getElementById("theater-screen-idle");
    var playerEl = document.getElementById("theater-screen-player");
    var titleEl = document.getElementById("theater-screen-title");
    var watchEl = document.getElementById("theater-screen-watch");
    if (!overlay || !clapperboard || !bang || !idleEl || !playerEl || !titleEl || !watchEl) {
      return;
    }

    var playing = false;

    function openPlayer(media) {
      titleEl.textContent = media.title;
      watchEl.href = media.url;
      watchEl.textContent = media.site + "で観る（仮リンク） →";
      idleEl.hidden = true;
      playerEl.hidden = false;
    }

    function playClapper(media, done) {
      if (sceneEl) {
        sceneEl.textContent = media.title;
      }
      overlay.hidden = false;
      // アニメーションを確実に再生するため、1フレーム後にクラスを付ける
      window.requestAnimationFrame(function () {
        overlay.classList.add("is-playing");
      });
      window.setTimeout(function () {
        clapperboard.classList.add("is-closed");
        bang.hidden = false;
      }, 460);
      window.setTimeout(function () {
        overlay.hidden = true;
        overlay.classList.remove("is-playing");
        clapperboard.classList.remove("is-closed");
        bang.hidden = true;
        done();
      }, 1700);
    }

    document.querySelectorAll(".theater-thumb").forEach(function (thumb) {
      thumb.addEventListener("click", function () {
        if (playing) {
          return;
        }
        var media = {
          title: thumb.getAttribute("data-media-title"),
          site: thumb.getAttribute("data-media-site"),
          url: thumb.getAttribute("data-media-url")
        };
        document.querySelectorAll(".theater-thumb").forEach(function (t) {
          t.classList.toggle("is-selected", t === thumb);
        });
        playing = true;
        playClapper(media, function () {
          openPlayer(media);
          playing = false;
        });
      });
    });
  });
})();
