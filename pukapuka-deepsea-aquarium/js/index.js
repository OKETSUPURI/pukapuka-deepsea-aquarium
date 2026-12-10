/* ==========================================================================
   index.html（入口）専用スクリプト
   - 導入1: 真っ暗画面に「ようこそ やさしい水の居場所へ / ぷかぷか深海水族館は」
   - 導入2: 数秒後に文字が水の泡になって消える
   - 導入3: 真っ暗背景にキャラクター（仮図形）だけ＋「ようこそぷかぷか深海水族館へ。チケットを拝見します」
   - チケット選び: 最初から横長チケット3枚を並べ、ホバー／タッチで拡大＋行き先名表示
   - 選択後: 横長チケットのミシン目ドラッグ／スワイプでもぎり遷移
   ========================================================================== */

(function () {
  "use strict";

  const TICKETS = {
    ayanoreo: {
      eyebrow: "TICKET 01 / 作品展示",
      title: "あやのれお公式ウェブサイト",
      desc: "イラスト・3D・ボカロ曲・漫画をバッジやハンコのかたちで眺める展示室へ進みます。",
      href: "ayanoreo.html",
      svg: `
        <svg viewBox="0 0 100 80" aria-hidden="true">
          <circle cx="50" cy="40" r="24" fill="#bfeaff" stroke="#257ea8" stroke-width="1.8" />
          <path d="M32 48 A18 18 0 0 1 68 48 Z" fill="#ffffff" fill-opacity="0.88" />
          <circle cx="67" cy="24" r="5" fill="#ff9a7b" />
        </svg>
        <span class="placeholder-tag">チケット図柄（仮）</span>
      `,
    },
    "ayano-utau": {
      eyebrow: "TICKET 02 / UTAU音源",
      title: "UTAU音源・絢乃 公式ウェブサイト",
      desc: "絢乃・19歳（仮）のプロフィール、声のサンプル、音源配布と絵日記のお部屋へ進みます。",
      href: "ayano-utau.html",
      svg: `
        <svg viewBox="0 0 100 80" aria-hidden="true">
          <circle cx="50" cy="36" r="16" fill="#ffd9ce" stroke="#d46b4d" stroke-width="1.8" />
          <path d="M26 62 A24 20 0 0 1 74 62 Z" fill="#8fd8f7" stroke="#257ea8" stroke-width="1.6" />
          <path d="M18 36 Q26 24 34 36 T50 36 T66 36 T82 36" fill="none" stroke="#ff8e72" stroke-width="1.6" />
        </svg>
        <span class="placeholder-tag">チケット図柄（仮）</span>
      `,
    },
    aquarium: {
      eyebrow: "TICKET 03 / 水族館本館",
      title: "ぷかぷか深海水族館 本館",
      desc: "案内役の絢乃とめぐる、くらげ・マンボウ・サメ・勉強の部屋と「ただ眺める水槽」へ進みます。",
      href: "aquarium.html",
      svg: `
        <svg viewBox="0 0 100 80" aria-hidden="true">
          <path d="M28 40 A22 20 0 0 1 72 40 Z" fill="#9fe6d4" stroke="#2f967c" stroke-width="1.8" />
          <path d="M36 40 Q32 54 38 64 M50 40 Q54 55 48 67 M64 40 Q60 54 65 64" fill="none" stroke="#2f967c" stroke-width="1.8" stroke-linecap="round" />
        </svg>
        <span class="placeholder-tag">チケット図柄（仮）</span>
      `,
    },
  };

  const GREETING_LINE = "ようこそぷかぷか深海水族館へ。チケットを拝見します";
  const TEAR_DISTANCE_PX = 105;

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function spawnDissolveBubbles(container) {
    if (!container) return;
    container.innerHTML = "";
    const count = 24;
    const frag = document.createDocumentFragment();

    for (let i = 0; i < count; i += 1) {
      const b = document.createElement("span");
      b.className = "text-dissolve-bubble";
      const size = (10 + Math.random() * 22).toFixed(1);
      b.style.width = `${size}px`;
      b.style.height = `${size}px`;
      b.style.left = `${(8 + Math.random() * 84).toFixed(1)}%`;
      b.style.top = `${(20 + Math.random() * 60).toFixed(1)}%`;
      b.style.setProperty("--dur", `${(1.0 + Math.random() * 0.7).toFixed(2)}s`);
      b.style.setProperty("--delay", `${(Math.random() * 0.38).toFixed(2)}s`);
      b.style.setProperty("--drift", `${((Math.random() - 0.5) * 46).toFixed(1)}px`);
      frag.appendChild(b);
    }

    container.appendChild(frag);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const curtain = document.getElementById("opening-curtain");
    const openingLines = document.getElementById("opening-lines");
    const openingBubbles = document.getElementById("opening-bubbles");
    const greetingEl = document.getElementById("gate-greeting-text");
    const readoutEl = document.getElementById("ticket-hover-readout");
    const ticketButtons = document.querySelectorAll("[data-ticket-id]");

    const modal = document.getElementById("ticket-modal");
    const closeBtn = document.getElementById("close-ticket-modal");
    const eyebrowEl = document.getElementById("zoomed-ticket-eyebrow");
    const visualEl = document.getElementById("zoomed-ticket-visual");
    const titleEl = document.getElementById("zoomed-ticket-title");
    const descEl = document.getElementById("zoomed-ticket-desc");
    const stubEl = document.getElementById("ticket-stub");
    const perforationWrap = document.querySelector(".zoomed-ticket__stub-wrap");
    const perfProgressEl = document.getElementById("perforation-progress");
    const meterFillEl = document.getElementById("stub-meter-fill");
    const meterTextEl = document.getElementById("stub-meter-text");
    const statusEl = document.getElementById("ticket-modal-status");

    const greetingWriter =
      window.PukapukaCommon && greetingEl
        ? window.PukapukaCommon.createTypewriter(greetingEl, 42)
        : null;

    function startDialogueAndTickets() {
      document.body.dataset.stage = "dialogue";
      if (curtain) {
        curtain.classList.add("is-done");
      }

      if (greetingWriter) {
        greetingWriter.play(GREETING_LINE);
      } else if (greetingEl) {
        greetingEl.textContent = GREETING_LINE;
      }

      const dialogueWait = prefersReducedMotion
        ? 120
        : GREETING_LINE.length * 42 + 380;

      window.setTimeout(() => {
        document.body.dataset.stage = "ready";
      }, dialogueWait);
    }

    // 導入シーケンスの進行
    if (prefersReducedMotion) {
      window.setTimeout(startDialogueAndTickets, 600);
    } else {
      window.setTimeout(() => {
        document.body.dataset.stage = "bubbling";
        if (openingLines) {
          openingLines.classList.add("is-dissolving");
        }
        spawnDissolveBubbles(openingBubbles);

        window.setTimeout(() => {
          startDialogueAndTickets();
        }, 1450);
      }, 2200);
    }

    // ======================================================================
    // 横長チケット3枚のホバー／タッチ挙動
    // ======================================================================
    let lastPointerType = "mouse";

    function setReadout(text, highlighted) {
      if (!readoutEl) return;
      readoutEl.textContent = text;
      readoutEl.classList.toggle("is-highlighted", Boolean(highlighted));
    }

    function clearTouchPreviews(exceptBtn) {
      ticketButtons.forEach((b) => {
        if (b !== exceptBtn) {
          b.classList.remove("is-previewed");
        }
      });
    }

    ticketButtons.forEach((btn) => {
      const dest = btn.dataset.destination || "";

      btn.addEventListener("pointerdown", (event) => {
        lastPointerType = event.pointerType || "mouse";
      });

      btn.addEventListener("mouseenter", () => {
        setReadout(`行き先：${dest}（クリックでもぎりへ進めます）`, true);
      });

      btn.addEventListener("mouseleave", () => {
        const previewed = document.querySelector(".mini-ticket.is-previewed");
        if (previewed) {
          setReadout(
            `行き先：${previewed.dataset.destination}（もういちど押すともぎれます）`,
            true
          );
        } else {
          setReadout("チケットにカーソルを合わせる（スマホではタッチ）と行き先が見えます", false);
        }
      });

      btn.addEventListener("focus", () => {
        setReadout(`行き先：${dest}（決定でもぎりへ進めます）`, true);
      });

      btn.addEventListener("click", () => {
        if (lastPointerType === "touch" && !btn.classList.contains("is-previewed")) {
          clearTouchPreviews(btn);
          btn.classList.add("is-previewed");
          setReadout(`行き先：${dest}（もういちどタッチすると拡大してもぎれます）`, true);
          return;
        }
        openModal(btn.dataset.ticketId);
      });
    });

    // ======================================================================
    // 拡大横長チケットのもぎりギミック
    // ======================================================================
    if (!modal || !stubEl) return;

    let activeTicket = null;
    let isDragging = false;
    let isTorn = false;
    let startX = 0;
    let startY = 0;
    let activePointerId = null;

    function updateProgress(ratio, dx, dy) {
      const clamped = Math.max(0, Math.min(1, ratio));
      const pct = Math.round(clamped * 100);

      meterFillEl.style.width = `${pct}%`;
      meterTextEl.textContent = `もぎり進捗 ${pct}%`;

      if (window.innerWidth <= 700) {
        perfProgressEl.style.width = `${pct}%`;
        perfProgressEl.style.height = "7px";
      } else {
        perfProgressEl.style.height = `${pct}%`;
        perfProgressEl.style.width = "7px";
      }

      if (!isTorn) {
        const limitedX = Math.max(-18, Math.min(96, dx * 0.65));
        const limitedY = Math.max(-18, Math.min(96, dy * 0.65));
        const rotate = clamped * 11;
        stubEl.style.transform = `translate(${limitedX}px, ${limitedY}px) rotate(${rotate}deg)`;
      }
    }

    function resetStub() {
      isDragging = false;
      isTorn = false;
      activePointerId = null;
      stubEl.classList.remove("is-dragging", "is-torn");
      stubEl.style.transform = "";
      updateProgress(0, 0, 0);
      statusEl.textContent = "";
    }

    function openModal(ticketId) {
      const data = TICKETS[ticketId];
      if (!data) return;
      activeTicket = data;
      resetStub();

      eyebrowEl.textContent = data.eyebrow;
      visualEl.innerHTML = data.svg;
      titleEl.textContent = data.title;
      descEl.textContent = data.desc;

      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      stubEl.focus({ preventScroll: true });
    }

    function closeModal() {
      if (isTorn) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      activeTicket = null;
      resetStub();
    }

    function completeTear() {
      if (!activeTicket || isTorn) return;
      isTorn = true;
      isDragging = false;
      updateProgress(1, 90, 40);
      stubEl.classList.remove("is-dragging");
      stubEl.classList.add("is-torn");
      statusEl.textContent = `チケットを確認しました！「${activeTicket.title}」へご案内します…`;

      const targetHref = activeTicket.href;
      window.setTimeout(() => {
        window.location.href = targetHref;
      }, 520);
    }

    closeBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });

    perforationWrap.addEventListener("pointerdown", (event) => {
      if (!activeTicket || isTorn) return;
      isDragging = true;
      activePointerId = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
      stubEl.classList.add("is-dragging");
      if (perforationWrap.setPointerCapture) {
        try {
          perforationWrap.setPointerCapture(event.pointerId);
        } catch (_) {
          // ignore
        }
      }
    });

    perforationWrap.addEventListener("pointermove", (event) => {
      if (!isDragging || event.pointerId !== activePointerId || isTorn) return;

      const dx = event.clientX - startX;
      const dy = event.clientY - startY;
      const directionalDistance = Math.max(
        Math.hypot(Math.max(0, dx), Math.max(0, dy)),
        Math.abs(dy) * 0.9,
        Math.abs(dx) * 0.9
      );
      const ratio = directionalDistance / TEAR_DISTANCE_PX;
      updateProgress(ratio, dx, dy);

      if (ratio >= 1) {
        completeTear();
      }
    });

    function handlePointerEnd(event) {
      if (!isDragging || event.pointerId !== activePointerId) return;
      isDragging = false;
      activePointerId = null;
      stubEl.classList.remove("is-dragging");
      if (!isTorn) {
        resetStub();
        statusEl.textContent = "もう少しぐいっとドラッグ（スワイプ）するとチケットがもぎれます。";
      }
    }

    perforationWrap.addEventListener("pointerup", handlePointerEnd);
    perforationWrap.addEventListener("pointercancel", handlePointerEnd);

    stubEl.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        completeTear();
      }
    });
  });
})();
