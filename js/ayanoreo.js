/* ==========================================================================
   ayanoreo.html（1階 美術館）専用スクリプト — 部屋を別ページに分けた版
   1. 入るとまず案内人のダイアログが出る（タイプライターで案内文が1文字ずつ表示され、数秒ごとに次の案内へ進む）
   2. 古い地図のようなベージュの紙に描かれた間取り図マップ（古地図風ボード）
   3. マップの部屋は別ページへのリンク（イラスト→illust.html、3D→model.html、漫画→manga.html、曲・映像→movie.html）
   4. 部屋にカーソルを合わせる／フォーカスすると、案内人がその部屋のヒントを話す
   ※ 展示室の中身（イラスト／3D／漫画／曲・映像）は各部屋のページに移動しました。
   ========================================================================== */
(function () {
  "use strict";

  var GUIDE_LINES = [
    "あやのれお美術館の1階へようこそ！下の間取り図から気になる部屋をクリックすると、それぞれの展示室へご案内します。",
    "「イラストの部屋」と「3Dの部屋」は、暗い展示室を横へ歩きながら作品を眺めるギャラリーになっていますよ。",
    "「漫画の部屋」は本屋さんの書棚です。気になる本を手に取ると、サンプルページが読めますよ。",
    "「曲・映像の部屋」は映画館シアターです。サムネイルから作品を選んで、ゆっくりお楽しみください。"
  ];

  var ROOM_HINTS = {
    illust: "イラストの部屋：暗い展示室を横へ歩きながら、額縁のイラストを眺めるギャラリーです。",
    "3d": "3Dの部屋：スポットライトと展示台に並ぶ立体物を、横へ歩きながら眺めるギャラリーです。",
    manga: "漫画の部屋：本屋さんの書棚から本を手に取り、サンプルページを読めます。",
    media: "曲・映像の部屋：サムネイルから曲と映像を選び、映画館で楽しめます。"
  };

  var TYPE_SPEED_MS = 40;
  var PAUSE_AFTER_LINE_MS = 4200;

  document.addEventListener("DOMContentLoaded", function () {
    var textEl = document.getElementById("museum-guide-text");
    if (!textEl) {
      return;
    }

    var prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var writer = null;
    if (!prefersReducedMotion && window.PukapukaCommon && window.PukapukaCommon.createTypewriter) {
      writer = window.PukapukaCommon.createTypewriter(textEl, TYPE_SPEED_MS);
    }

    var storyIdx = 0;
    var currentMessage = GUIDE_LINES[0];
    var timerId = null;
    var hintActive = false;

    function speak(message) {
      currentMessage = message;
      if (writer && writer.play) {
        writer.play(message);
      } else {
        textEl.textContent = message;
      }
    }

    function scheduleNext() {
      if (timerId) {
        window.clearTimeout(timerId);
      }
      var wait = prefersReducedMotion
        ? PAUSE_AFTER_LINE_MS + 2000
        : currentMessage.length * TYPE_SPEED_MS + PAUSE_AFTER_LINE_MS;
      timerId = window.setTimeout(function () {
        if (hintActive) {
          return;
        }
        storyIdx = (storyIdx + 1) % GUIDE_LINES.length;
        speak(GUIDE_LINES[storyIdx]);
        scheduleNext();
      }, wait);
    }

    function showHint(roomKey) {
      var hint = ROOM_HINTS[roomKey];
      if (!hint) {
        return;
      }
      hintActive = true;
      if (timerId) {
        window.clearTimeout(timerId);
        timerId = null;
      }
      speak(hint);
    }

    function resumeGuide() {
      hintActive = false;
      speak(GUIDE_LINES[storyIdx]);
      scheduleNext();
    }

    speak(GUIDE_LINES[storyIdx]);
    scheduleNext();

    var roomLinks = document.querySelectorAll(".map-room-link");
    roomLinks.forEach(function (link) {
      var roomGroup = link.querySelector("[data-room-target]");
      var roomKey = roomGroup ? roomGroup.getAttribute("data-room-target") : null;
      if (!roomKey || !ROOM_HINTS[roomKey]) {
        return;
      }
      link.addEventListener("mouseenter", function () {
        showHint(roomKey);
      });
      link.addEventListener("mouseleave", function () {
        resumeGuide();
      });
      link.addEventListener("focus", function () {
        showHint(roomKey);
      });
      link.addEventListener("blur", function () {
        resumeGuide();
      });
    });
  });
})();
