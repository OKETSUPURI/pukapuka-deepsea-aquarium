/* ==========================================================================
   index.html（入口）専用スクリプト
   - 導入1: 真っ暗画面に「ようこそ やさしい水の居場所へ / ぷかぷか深海水族館は」
   - 導入2: 画面の下から大きな泡が数個ゆっくり上へ昇って過ぎ去る
   - 導入3: 真っ暗背景にキャラクター（仮図形）だけ＋「ようこそぷかぷか深海水族館へ。チケットを拝見します」
   - チケット選び: 上下バー非表示、ホバー拡大なし、クリック／タップで直接選択
   - 選択後: 横長チケットのミシン目ドラッグ／スワイプでもぎり → 右から大きな魚の大群が左へ流れ去り遷移
   ========================================================================== */
(function () {
  "use strict";

  const TICKETS = {
    ayanoreo: {
      eyebrow: "TICKET 01 / 作品展示",
      title: "あやのれお公式ウェブサイト",
      desc: "イラスト・3D・漫画・曲と映像を、それぞれの展示空間で眺めるページへ進みます。",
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

  // 画面の下から大きな泡が数個ゆっくり上へ昇って過ぎ去る演出
  function spawnPassingBubbles(container) {
    if (!container) return;
    container.innerHTML = "";
    const specs = [
      { left: "14%", size: 170, dur: "3.1s", delay: "0s", drift: "18px" },
      { left: "34%", size: 230, dur: "3.4s", delay: "0.22s", drift: "-22px" },
      { left: "58%", size: 195, dur: "3.2s", delay: "0.12s", drift: "26px" },
      { left: "77%", size: 250, dur: "3.5s", delay: "0.35s", drift: "-18px" },
      { left: "46%", size: 145, dur: "2.9s", delay: "0.48s", drift: "14px" },
    ];

    const frag = document.createDocumentFragment();
    specs.forEach((s) => {
      const bubble = document.createElement("span");
      bubble.className = "passing-bubble";
      bubble.style.left = s.left;
      bubble.style.width = `${s.size}px`;
      bubble.style.height = `${s.size}px`;
      bubble.style.setProperty("--dur", s.dur);
      bubble.style.setProperty("--delay", s.delay);
      bubble.style.setProperty("--drift", s.drift);
      frag.appendChild(bubble);
    });
    container.appendChild(frag);
  }

  // 右から大きな魚の大群が現れて左へ流れ去り、それに合わせて遷移する演出
  function playFishSchoolTransition(targetHref) {
    const layer = document.getElementById("fish-school-transition");
    if (!layer || prefersReducedMotion) {
      window.location.href = targetHref;
      return;
    }

    layer.innerHTML = "";
    layer.classList.add("is-active");

    const curtain = document.createElement("div");
    curtain.className = "fish-school-curtain";
    layer.appendChild(curtain);

    const fishSpecs = [
      { top: "6%", width: 280, dur: "1.35s", delay: "0.02s", color: "#8fd8f7", accent: "#257ea8", wave: "-14px" },
      { top: "18%", width: 340, dur: "1.45s", delay: "0.08s", color: "#ffffff", accent: "#53b8e8", wave: "12px" },
      { top: "30%", width: 250, dur: "1.30s", delay: "0.14s", color: "#9fe6d4", accent: "#2f967c", wave: "-16px" },
      { top: "40%", width: 390, dur: "1.52s", delay: "0.04s", color: "#bfeaff", accent: "#257ea8", wave: "10px" },
      { top: "54%", width: 310, dur: "1.42s", delay: "0.16s", color: "#ffb9a3", accent: "#d46b4d", wave: "-12px" },
      { top: "66%", width: 360, dur: "1.48s", delay: "0.06s", color: "#ffffff", accent: "#53b8e8", wave: "15px" },
      { top: "78%", width: 270, dur: "1.34s", delay: "0.18s", color: "#8fd8f7", accent: "#257ea8", wave: "-10px" },
      { top: "12%", width: 220, dur: "1.28s", delay: "0.22s", color: "#dff6ff", accent: "#53b8e8", wave: "14px" },
      { top: "48%", width: 330, dur: "1.46s", delay: "0.20s", color: "#c8f5e9", accent: "#2f967c", wave: "-15px" },
      { top: "72%", width: 300, dur: "1.40s", delay: "0.12s", color: "#ffd9ce", accent: "#d46b4d", wave: "11px" },
    ];

    const frag = document.createDocumentFragment();
    fishSpecs.forEach((f) => {
      const wrap = document.createElement("div");
      wrap.className = "transition-big-fish";
      wrap.style.top = f.top;
      wrap.style.width = `${f.width}px`;
      wrap.style.setProperty("--dur", f.dur);
      wrap.style.setProperty("--delay", f.delay);
      wrap.style.setProperty("--wave-y", f.wave);
      wrap.innerHTML = `
        <svg viewBox="0 0 220 110" width="100%" height="auto" aria-hidden="true">
          <path d="M18 55 Q82 12 162 46 L206 20 L192 55 L206 90 L162 64 Q82 98 18 55 Z"
                fill="${f.color}" stroke="${f.accent}" stroke-width="3.5" stroke-linejoin="round" />
          <path d="M92 31 L116 10 L124 34 Z" fill="${f.color}" stroke="${f.accent}" stroke-width="3" />
          <circle cx="56" cy="48" r="5.5" fill="#214159" />
          <path d="M84 55 Q96 63 84 71" fill="none" stroke="${f.accent}" stroke-width="3" stroke-linecap="round" />
        </svg>
      `;
      frag.appendChild(wrap);
    });
    layer.appendChild(frag);

    window.setTimeout(() => {
      window.location.href = targetHref;
    }, 1350);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const openingCurtain = document.getElementById("opening-curtain");
    const openingLines = document.getElementById("opening-lines");
    const openingBubbles = document.getElementById("opening-bubbles");
    const greetingEl = document.getElementById("gate-greeting-text");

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
      document.body.classList.remove("intro-locked");
      document.body.dataset.stage = "dialogue";

      if (openingCurtain) {
        openingCurtain.classList.add("is-hidden");
      }

      if (greetingWriter) {
        greetingWriter.play(GREETING_LINE);
      } else if (greetingEl) {
        greetingEl.textContent = GREETING_LINE;
      }

      const dialogueWait = prefersReducedMotion ? 200 : GREETING_LINE.length * 42 + 320;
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
          openingLines.classList.add("is-fading");
        }
        spawnPassingBubbles(openingBubbles);

        window.setTimeout(() => {
          startDialogueAndTickets();
        }, 2800);
      }, 2100);
    }

    // ======================================================================
    // チケットの直接選択（ホバー演出なし・クリック／タップで即座に拡大表示）
    // ======================================================================
    let activeTicket = null;
    let isDragging = false;
    let isTorn = false;
    let startX = 0;
    let startY = 0;

    function isVerticalLayout() {
      return window.matchMedia && window.matchMedia("(max-width: 700px)").matches;
    }

    function updateTearProgress(ratio, dx, dy) {
      const clamped = Math.max(0, Math.min(1, ratio));
      const pct = Math.round(clamped * 100);

      if (meterFillEl) meterFillEl.style.width = `${pct}%`;
      if (meterTextEl) meterTextEl.textContent = `もぎり進捗 ${pct}%`;

      if (perfProgressEl) {
        if (isVerticalLayout()) {
          perfProgressEl.style.width = `${pct}%`;
          perfProgressEl.style.height = "7px";
        } else {
          perfProgressEl.style.height = `${pct}%`;
          perfProgressEl.style.width = "7px";
        }
      }

      if (stubEl && !isTorn) {
        const moveX = Math.max(0, dx * 0.65);
        const moveY = Math.max(0, dy * 0.65);
        const rot = clamped * 14;
        stubEl.style.transform = `translate(${moveX}px, ${moveY}px) rotate(${rot}deg)`;
      }
    }

    function resetStubVisual() {
      isDragging = false;
      isTorn = false;
      if (stubEl) {
        stubEl.classList.remove("is-dragging", "is-torn");
        stubEl.style.transform = "";
      }
      updateTearProgress(0, 0, 0);
      if (statusEl) statusEl.textContent = "";
    }

    function openTicketModal(ticketKey) {
      const ticket = TICKETS[ticketKey];
      if (!ticket || !modal) return;
      activeTicket = ticket;
      resetStubVisual();

      if (eyebrowEl) eyebrowEl.textContent = ticket.eyebrow;
      if (visualEl) visualEl.innerHTML = ticket.svg;
      if (titleEl) titleEl.textContent = ticket.title;
      if (descEl) descEl.textContent = ticket.desc;

      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      if (stubEl) stubEl.focus();
    }

    function closeTicketModal() {
      if (!modal || isTorn) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      resetStubVisual();
    }

    function completeTear() {
      if (isTorn || !activeTicket) return;
      isTorn = true;
      isDragging = false;
      updateTearProgress(1, 0, 0);

      if (stubEl) {
        stubEl.classList.remove("is-dragging");
        stubEl.classList.add("is-torn");
      }
      if (statusEl) {
        statusEl.textContent = `チケットがもぎれました！『${activeTicket.title}』へご案内します…`;
      }

      const destinationHref = activeTicket.href;
      window.setTimeout(() => {
        playFishSchoolTransition(destinationHref);
      }, 360);
    }

    ticketButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        openTicketModal(btn.dataset.ticketId);
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", closeTicketModal);
    }

    if (modal) {
      modal.addEventListener("click", (event) => {
        if (event.target === modal) {
          closeTicketModal();
        }
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal && modal.classList.contains("is-open")) {
        closeTicketModal();
      }
    });

    const dragTarget = perforationWrap || stubEl;
    if (dragTarget && stubEl) {
      dragTarget.addEventListener("pointerdown", (event) => {
        if (isTorn) return;
        isDragging = true;
        startX = event.clientX;
        startY = event.clientY;
        stubEl.classList.add("is-dragging");
        if (dragTarget.setPointerCapture) {
          dragTarget.setPointerCapture(event.pointerId);
        }
      });

      dragTarget.addEventListener("pointermove", (event) => {
        if (!isDragging || isTorn) return;
        const dx = event.clientX - startX;
        const dy = event.clientY - startY;
        const pull = Math.max(dx, dy, Math.hypot(Math.max(0, dx), Math.max(0, dy)) * 0.85);
        const ratio = pull / TEAR_DISTANCE_PX;
        updateTearProgress(ratio, dx, dy);

        if (ratio >= 1) {
          completeTear();
        }
      });

      const endDrag = () => {
        if (!isDragging || isTorn) return;
        isDragging = false;
        stubEl.classList.remove("is-dragging");
        stubEl.style.transform = "";
        updateTearProgress(0, 0, 0);
        if (statusEl) {
          statusEl.textContent = "もう少しぐっと引っ張るともぎれます。";
        }
      };

      dragTarget.addEventListener("pointerup", endDrag);
      dragTarget.addEventListener("pointercancel", endDrag);

      stubEl.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          completeTear();
        }
      });
    }
  });
})();
