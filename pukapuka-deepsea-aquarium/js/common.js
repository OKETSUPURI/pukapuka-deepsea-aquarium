/* ==========================================================================
   ぷかぷか深海水族館 — 共通スクリプト（普通の水族館テイスト）
   - 水面の光のゆらぎ・泡・小魚のSVGシルエット生成
   - 前の文章を完全に消去してから表示するタイプライターユーティリティ
   - 押せるボタン向けの丸いバルーン通知
   ========================================================================== */

(function () {
  "use strict";

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function ensureAquariumDecorations() {
    if (!document.querySelector(".caustics-curtain")) {
      const curtain = document.createElement("div");
      curtain.className = "caustics-curtain";
      curtain.setAttribute("aria-hidden", "true");
      curtain.innerHTML = `
        <div class="sun-ray sun-ray--1"></div>
        <div class="sun-ray sun-ray--2"></div>
        <div class="sun-ray sun-ray--3"></div>
      `;
      document.body.prepend(curtain);
    }

    let layer = document.querySelector(".ambient-deco-layer");
    if (!layer) {
      layer = document.createElement("div");
      layer.className = "ambient-deco-layer";
      layer.setAttribute("aria-hidden", "true");
      document.body.prepend(layer);
    }

    if (layer.dataset.initialized === "true") return;
    layer.dataset.initialized = "true";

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
      fish.style.top = `${14 + i * 21}%`;
      fish.style.setProperty("--dur", `${24 + i * 5}s`);
      fish.style.setProperty("--delay", `${-i * 7}s`);
      fish.innerHTML = `
        <ellipse cx="26" cy="13" rx="14" ry="7.5" fill="#ffffff" />
        <polygon points="14,13 4,6 6,13 4,20" fill="#ffffff" />
      `;
      frag.appendChild(fish);
    }

    layer.appendChild(frag);
  }

  let toastTimer = null;

  function showToast(message) {
    let toast = document.querySelector(".bubble-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "bubble-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add("is-visible");

    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3200);
  }

  /**
   * 切り替え時に必ず前のタイマーを止め、前の文字を完全に消去してから
   * 1文字ずつ表示するタイプライター。
   */
  function createTypewriter(targetEl, speedMs = 40) {
    let activeTimer = null;
    let runId = 0;

    function cancelAndClear() {
      runId += 1;
      if (activeTimer !== null) {
        clearTimeout(activeTimer);
        activeTimer = null;
      }
      if (targetEl) {
        targetEl.textContent = "";
      }
    }

    function play(text) {
      cancelAndClear();
      if (!targetEl) return;

      const safeText = String(text || "");
      if (prefersReducedMotion) {
        targetEl.textContent = safeText;
        return;
      }

      const myRun = runId;
      const chars = Array.from(safeText);
      let index = 0;

      function tick() {
        if (myRun !== runId) return;
        if (index >= chars.length) {
          activeTimer = null;
          return;
        }
        targetEl.textContent += chars[index];
        index += 1;
        activeTimer = window.setTimeout(tick, speedMs);
      }

      // 完全に空にした状態を1フレーム確定させてから書き始める
      activeTimer = window.setTimeout(tick, 16);
    }

    return {
      play,
      clear: cancelAndClear,
    };
  }

  document.addEventListener("DOMContentLoaded", () => {
    ensureAquariumDecorations();
  });

  window.PukapukaCommon = {
    showToast,
    createTypewriter,
  };
})();
