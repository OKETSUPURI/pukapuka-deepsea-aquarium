/* ==========================================================================
   ぷかぷか深海水族館 — コンセプトアート専用スクリプト
   - 機能のない「不要な装飾」（泡・小魚のSVGシルエット）
   - 案内役・絢乃たちの吹き出しタイプライター表示（1文字ずつ表示＋発言者カラー切替）
   - 押せる物のボタンに応じた小さなリアクション
   ========================================================================== */

(function () {
  "use strict";

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const DIALOGUES = [
    {
      speakerKey: "ayano",
      speakerName: "絢乃",
      portraitNote: "案内役・絢乃（丸窓シルエット）",
      text: "いらっしゃいませ！ぷかぷか深海水族館へようこそ。外はにぎやかだけど、ここは自分のペースで深呼吸できる場所です。",
    },
    {
      speakerKey: "leo",
      speakerName: "あやのれお",
      portraitNote: "館長・あやのれお（名前タグは水色）",
      text: "ひとりでこもっていた深海が心地よかったから、ここも誰かにとってほっとできる居場所にしたくて。気になる窓からのぞいてみてね。",
    },
    {
      speakerKey: "tank",
      speakerName: "水槽の案内",
      portraitNote: "館内ガイド（名前タグはミント色）",
      text: "チケットをもぎったり、缶バッジをながめたり、ただ水槽の前でぼーっとしたり。急がなくて大丈夫ですよ。",
    },
  ];

  function createUnnecessaryDecorations() {
    const layer = document.getElementById("ambient-deco-layer");
    if (!layer) return;

    const bubbleCount = prefersReducedMotion ? 5 : 14;
    const fishCount = prefersReducedMotion ? 0 : 4;
    const frag = document.createDocumentFragment();

    for (let i = 0; i < bubbleCount; i += 1) {
      const bubble = document.createElement("span");
      bubble.className = "deco-bubble";
      const size = (8 + Math.random() * 18).toFixed(1);
      bubble.style.width = `${size}px`;
      bubble.style.height = `${size}px`;
      bubble.style.left = `${(Math.random() * 100).toFixed(1)}%`;
      bubble.style.setProperty("--dur", `${(12 + Math.random() * 12).toFixed(1)}s`);
      bubble.style.setProperty("--delay", `${(-Math.random() * 16).toFixed(1)}s`);
      bubble.style.setProperty("--sway", `${((Math.random() - 0.5) * 40).toFixed(1)}px`);
      frag.appendChild(bubble);
    }

    for (let i = 0; i < fishCount; i += 1) {
      const fish = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      fish.setAttribute("viewBox", "0 0 48 26");
      fish.setAttribute("class", "deco-fish");
      fish.style.width = `${34 + i * 7}px`;
      fish.style.height = `${18 + i * 4}px`;
      fish.style.top = `${16 + i * 20}%`;
      fish.style.setProperty("--dur", `${22 + i * 6}s`);
      fish.style.setProperty("--delay", `${-i * 7}s`);
      fish.innerHTML = `
        <ellipse cx="26" cy="13" rx="14" ry="7.5" fill="#ffffff" />
        <polygon points="14,13 4,6 6,13 4,20" fill="#ffffff" />
      `;
      frag.appendChild(fish);
    }

    layer.appendChild(frag);
  }

  document.addEventListener("DOMContentLoaded", () => {
    createUnnecessaryDecorations();

    // 1. 吹き出しタイプライター表示
    const speakerTag = document.getElementById("speaker-tag");
    const speakerName = document.getElementById("speaker-name");
    const guideCaption = document.getElementById("guide-caption");
    const typewriterText = document.getElementById("typewriter-text");
    const replayBtn = document.getElementById("dialogue-replay-btn");
    const nextBtn = document.getElementById("dialogue-next-btn");

    let dialogueIndex = 0;
    let typingTimer = null;

    function playDialogue(idx) {
      if (!typewriterText || !speakerTag || !speakerName) return;
      if (typingTimer) {
        clearTimeout(typingTimer);
        typingTimer = null;
      }

      const item = DIALOGUES[idx % DIALOGUES.length];
      speakerTag.dataset.speaker = item.speakerKey;
      speakerName.textContent = item.speakerName;
      if (guideCaption) {
        guideCaption.textContent = item.portraitNote;
      }

      if (prefersReducedMotion) {
        typewriterText.textContent = item.text;
        return;
      }

      typewriterText.textContent = "";
      const chars = Array.from(item.text);
      let cursor = 0;

      function step() {
        if (cursor >= chars.length) return;
        typewriterText.textContent += chars[cursor];
        cursor += 1;
        typingTimer = setTimeout(step, 44);
      }
      step();
    }

    playDialogue(dialogueIndex);

    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        playDialogue(dialogueIndex);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        dialogueIndex = (dialogueIndex + 1) % DIALOGUES.length;
        playDialogue(dialogueIndex);
      });
    }

    // 2. チケット見本のもぎりプレビュー
    const ticketBtn = document.getElementById("ticket-peek-btn");
    const ticketStub = document.getElementById("demo-ticket-stub");
    let ticketTorn = false;

    if (ticketBtn && ticketStub) {
      ticketBtn.addEventListener("click", () => {
        ticketTorn = !ticketTorn;
        ticketStub.classList.toggle("is-torn-preview", ticketTorn);
        ticketBtn.textContent = ticketTorn
          ? "チケットをそっと戻す"
          : "チケットをちょっともぎってみる";
      });
    }

    // 3. 館内マップ見本（丸窓・アーチ窓・波・貝殻ボタン）
    const mapBtns = document.querySelectorAll("[data-map-room]");
    const mapReply = document.getElementById("map-bubble-reply");

    mapBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        mapBtns.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        if (mapReply) {
          mapReply.textContent = btn.dataset.mapNote || "";
        }
      });
    });

    // 4. 作品一覧見本（缶バッジ・ハンコクリック時の小さな案内）
    const workItems = document.querySelectorAll("[data-work-toast]");
    const worksHeading = document.getElementById("works-heading");
    let workNoteEl = null;

    function showWorkReaction(message) {
      if (!workNoteEl && worksHeading) {
        workNoteEl = document.createElement("p");
        workNoteEl.style.margin = "0.5rem 0 0";
        workNoteEl.style.textAlign = "center";
        workNoteEl.style.fontSize = "0.9rem";
        workNoteEl.style.color = "#257ea8";
        workNoteEl.style.fontFamily = "var(--font-rounded)";
        const section = document.getElementById("scene-works");
        if (section) section.appendChild(workNoteEl);
      }
      if (workNoteEl) {
        workNoteEl.textContent = message;
      }
    }

    workItems.forEach((item) => {
      item.addEventListener("click", () => {
        showWorkReaction(item.dataset.workToast || "");
      });
      item.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          showWorkReaction(item.dataset.workToast || "");
        }
      });
    });

    // 5. 「ただ眺める水槽」の泡を浮かべるボタン
    const tankGlass = document.getElementById("gaze-tank-glass");
    const bubbleBtn = document.getElementById("spawn-bubble-btn");
    const tankCaption = document.getElementById("gaze-tank-caption");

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
          tankCaption.textContent = "ぽこっ。ガラスの向こうへ、泡がひとつふわりと昇っていきました。";
        }

        window.setTimeout(() => {
          bubble.remove();
        }, 3300);
      });
    }
  });
})();
