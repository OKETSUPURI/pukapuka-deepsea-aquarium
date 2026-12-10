/* ==========================================================================
   aquarium.html（ぷかぷか深海水族館 本館）専用スクリプト
   - 本館のみ：案内役・絢乃のタイプライター案内（切り替え時は前の文章を完全消去）
   - 物の形をした館内マップからの移動＆案内連動
   - 勉強の部屋ツール枠（仮）の応答＆「ただ眺める水槽」の泡ボタン
   ========================================================================== */

(function () {
  "use strict";

  const GUIDE_STORIES = [
    "いらっしゃいませ！ここはぷかぷか深海水族館の本館です。気になる丸窓やアーチ窓をぽちっと押してみてくださいね。",
    "暗い深海みたいに静かな時間も、明るい昼間の水面みたいにやさしい時間も、どっちもあっていい場所になったらいいなと思っています。",
    "疲れたときは、いちばん奥の「ただ眺める水槽」で、ぼーっと泡だけ眺めていっても大丈夫ですよ。",
  ];

  document.addEventListener("DOMContentLoaded", () => {
    const guideTextEl = document.getElementById("ayano-guide-text");
    const replayBtn = document.getElementById("guide-replay-btn");
    const nextBtn = document.getElementById("guide-next-btn");
    const mapButtons = document.querySelectorAll("[data-target-room]");
    const toolButtons = document.querySelectorAll("[data-tool-name]");
    const tankGlass = document.getElementById("gaze-tank-glass");
    const bubbleBtn = document.getElementById("spawn-bubble-btn");
    const tankCaption = document.getElementById("gaze-tank-caption");

    const typewriter =
      window.PukapukaCommon && guideTextEl
        ? window.PukapukaCommon.createTypewriter(guideTextEl, 38)
        : null;

    let storyIndex = 0;
    let currentLine = GUIDE_STORIES[0];

    function speakLine(line) {
      currentLine = line;
      if (typewriter) {
        typewriter.play(line);
      } else if (guideTextEl) {
        guideTextEl.textContent = "";
        guideTextEl.textContent = line;
      }
    }

    speakLine(currentLine);

    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        speakLine(currentLine);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        storyIndex = (storyIndex + 1) % GUIDE_STORIES.length;
        speakLine(GUIDE_STORIES[storyIndex]);
      });
    }

    function setActiveRoom(roomId) {
      mapButtons.forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.targetRoom === roomId);
      });
    }

    mapButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const roomId = btn.dataset.targetRoom;
        const guideLine = btn.dataset.guideLine;
        const target = document.getElementById(roomId);

        setActiveRoom(roomId);
        if (guideLine) {
          speakLine(guideLine);
        }
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    if ("IntersectionObserver" in window) {
      const rooms = document.querySelectorAll(".room-block[id]");
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveRoom(entry.target.id);
            }
          });
        },
        { rootMargin: "-32% 0px -52% 0px" }
      );
      rooms.forEach((room) => observer.observe(room));
    }

    toolButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const name = btn.dataset.toolName || "学習ツール";
        if (window.PukapukaCommon) {
          window.PukapukaCommon.showToast(
            `${name}（仮枠）：本制作時にここへ練習ツールを組み込みます。`
          );
        }
      });
    });

    if (tankGlass && bubbleBtn) {
      bubbleBtn.addEventListener("click", () => {
        const bubble = document.createElement("span");
        bubble.className = "extra-bubble";
        const size = (12 + Math.random() * 16).toFixed(0);
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${(18 + Math.random() * 64).toFixed(1)}%`;
        tankGlass.appendChild(bubble);

        if (tankCaption) {
          tankCaption.textContent =
            "ぽこっ。ガラスの向こうへ、泡がひとつふわりと昇っていきました。";
        }

        window.setTimeout(() => {
          bubble.remove();
        }, 3300);
      });
    }
  });
})();
