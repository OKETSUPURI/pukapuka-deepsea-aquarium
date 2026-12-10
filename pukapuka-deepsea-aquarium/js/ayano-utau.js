/* ==========================================================================
   ayano-utau.html（絢乃 公式・UTAU音源）専用スクリプト
   - 音源ダウンロード（仮）のバルーン案内
   - 声のサンプル再生（仮）の波形アニメーション＆仮トーン再生
   ========================================================================== */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const downloadBtn = document.getElementById("utau-download-btn");
    const sampleBtn = document.getElementById("utau-sample-btn");
    const playerBox = document.getElementById("sample-player");
    const playerStatus = document.getElementById("sample-player-status");

    if (downloadBtn) {
      downloadBtn.addEventListener("click", () => {
        if (window.PukapukaCommon) {
          window.PukapukaCommon.showToast(
            "音源ダウンロード（仮）：本公開時にZIPファイルの配布リンクへ差し替えます。"
          );
        }
      });
    }

    if (!sampleBtn || !playerBox || !playerStatus) return;

    let isPlaying = false;
    let stopTimer = null;
    let audioCtx = null;
    let activeOscillators = [];

    function stopSample() {
      isPlaying = false;
      playerBox.classList.remove("is-playing");
      sampleBtn.setAttribute("aria-pressed", "false");
      sampleBtn.textContent = "声のサンプル再生（仮）";
      playerStatus.textContent =
        "声のサンプル（仮）：押すと仮の音と波がゆれます";

      if (stopTimer) {
        clearTimeout(stopTimer);
        stopTimer = null;
      }

      activeOscillators.forEach((osc) => {
        try {
          osc.stop();
        } catch (_) {
          // ignore
        }
      });
      activeOscillators = [];
    }

    function playPlaceholderTone() {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;

      try {
        if (!audioCtx) {
          audioCtx = new AudioContextClass();
        }
        if (audioCtx.state === "suspended") {
          audioCtx.resume();
        }

        const now = audioCtx.currentTime;
        const notes = [392.0, 440.0, 493.88, 587.33];
        notes.forEach((freq, idx) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now + idx * 0.55);

          gain.gain.setValueAtTime(0.0001, now + idx * 0.55);
          gain.gain.exponentialRampToValueAtTime(0.045, now + idx * 0.55 + 0.08);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.55 + 0.5);

          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now + idx * 0.55);
          osc.stop(now + idx * 0.55 + 0.52);
          activeOscillators.push(osc);
        });
      } catch (_) {
        // ignore if audio blocked
      }
    }

    sampleBtn.addEventListener("click", () => {
      if (isPlaying) {
        stopSample();
        return;
      }

      isPlaying = true;
      playerBox.classList.add("is-playing");
      sampleBtn.setAttribute("aria-pressed", "true");
      sampleBtn.textContent = "そっと止める（仮）";
      playerStatus.textContent =
        "再生中（仮プレースホルダー）：後日、絢乃の実音声サンプルに差し替えます";

      playPlaceholderTone();

      stopTimer = window.setTimeout(() => {
        stopSample();
      }, 2400);
    });
  });
})();
