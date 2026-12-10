/* ============================================================
   漫画の部屋（manga.html）
   本屋さんの棚の本をタップするとモーダルが開き、
   サンプルページ（見開き）が読める。
   ============================================================ */
(function () {
  "use strict";

  var MANGA_BOOKS = {
    "work-manga": {
      title: "お仕事漫画（仮）",
      spreads: [
        {
          left: {
            title: "朝の水族館の準備",
            panels: [
              { text: "朝、水族館の扉を開けると、魚たちがこちらを見ていた。", caption: "1コマ目：開館前の館内" },
              { text: "「おはよう、今日もよろしくね」餌の準備をしながら声をかける。", caption: "2コマ目：餌の準備" }
            ]
          },
          right: {
            title: "開館前の水槽前",
            panels: [
              { text: "水槽のガラスを拭くと、向こう側の青がぐっと近づく。", caption: "3コマ目：水槽の前" },
              { text: "「さあ、開館だ」——深海のいちにちが始まる。", caption: "4コマ目：開館の合図" }
            ]
          }
        },
        {
          left: {
            title: "案内",
            panels: [
              { text: "「こちらが深海コーナーです」来館者を水槽の前へご案内。", caption: "1コマ目：館内の案内" },
              { text: "光の届かない深海で、魚たちは静かに泳いでいる。", caption: "2コマ目：深海コーナー" }
            ]
          },
          right: {
            title: "閉館後の絵日記",
            panels: [
              { text: "閉館後、今日見た魚の絵をノートに描き留める。", caption: "3コマ目：閉館後" },
              { text: "明日も、たくさんの出会いがありますように。", caption: "4コマ目：絵日記の終わり" }
            ]
          }
        }
      ]
    },
    "deepsea-daily": {
      title: "深海デイリー（仮）",
      spreads: [
        {
          left: {
            title: "深海の朝",
            panels: [
              { text: "深海の朝は、青くて静か。光はゆっくりと降りてくる。", caption: "1コマ目：深海の朝" },
              { text: "小さな魚が、泡の粒を追いかけて泳いでいく。", caption: "2コマ目：泡を追う魚" }
            ]
          },
          right: {
            title: "昼下がりの水槽",
            panels: [
              { text: "昼下がり、光の筋が水槽の中を斜めに横切る。", caption: "3コマ目：光の筋" },
              { text: "魚の影が、砂の上にゆらゆらと揺れている。", caption: "4コマ目：砂の上の影" }
            ]
          }
        },
        {
          left: {
            title: "夕方の餌やり",
            panels: [
              { text: "夕方、餌の時間。魚たちが一斉に集まってくる。", caption: "1コマ目：餌の時間" },
              { text: "「はい、みんなで仲良くね」", caption: "2コマ目：餌やり" }
            ]
          },
          right: {
            title: "夜の水族館",
            panels: [
              { text: "夜の水族館は、昼とはちがう青に染まる。", caption: "3コマ目：夜の館内" },
              { text: "魚たちは眠っているのかな。おやすみ、また明日。", caption: "4コマ目：おやすみ" }
            ]
          }
        }
      ]
    },
    "jellyfish-note": {
      title: "くらげの観察記録（仮）",
      spreads: [
        {
          left: {
            title: "くらげの観察 1日目",
            panels: [
              { text: "くらげは、傘をゆっくり開いたり閉じたりして泳ぐ。", caption: "1コマ目：傘の動き" },
              { text: "触手は細く長く、水の中でふわりと漂っている。", caption: "2コマ目：触手" }
            ]
          },
          right: {
            title: "くらげの観察 2日目",
            panels: [
              { text: "光を当てると、くらげの体がほんのり透けて見えた。", caption: "3コマ目：光とくらげ" },
              { text: "水の流れに乗って、くるくると回る姿がかわいい。", caption: "4コマ目：水の流れ" }
            ]
          }
        },
        {
          left: {
            title: "くらげの観察 3日目",
            panels: [
              { text: "くらげの泳ぎをスケッチしてみた。傘の形がむずかしい。", caption: "1コマ目：スケッチ" },
              { text: "何度も描くうちに、少しずつ形がつかめてきた。", caption: "2コマ目：練習" }
            ]
          },
          right: {
            title: "くらげの観察 まとめ",
            panels: [
              { text: "くらげは、水の流れに身をまかせて生きている。", caption: "3コマ目：まとめ" },
              { text: "明日は、どんな泳ぎを見せてくれるかな。", caption: "4コマ目：次の観察へ" }
            ]
          }
        }
      ]
    },
    "picture-diary": {
      title: "絵日記ノート（仮）",
      spreads: [
        {
          left: {
            title: "絵日記：はれの日",
            panels: [
              { text: "今日ははれ。青い空の下、水族館の屋根が光っていた。", caption: "1コマ目：はれの日" },
              { text: "入口の前で、来館者の笑顔をたくさん見た。", caption: "2コマ目：入口の前" }
            ]
          },
          right: {
            title: "絵日記：あめの日",
            panels: [
              { text: "あめの日は、館内がいつもより静かで落ち着く。", caption: "3コマ目：あめの日" },
              { text: "雨の音を聞きながら、水槽の前で絵を描いた。", caption: "4コマ目：水槽の前" }
            ]
          }
        },
        {
          left: {
            title: "絵日記：お気に入りの一枚",
            panels: [
              { text: "今日のお気に入りは、くらげの絵。色を何度も重ねた。", caption: "1コマ目：お気に入り" },
              { text: "「この色、きれいだね」来館者にほめてもらえた。", caption: "2コマ目：ほめ言葉" }
            ]
          },
          right: {
            title: "絵日記：また明日",
            panels: [
              { text: "今日も一日、たくさんの絵が描けた。", caption: "3コマ目：一日の終わり" },
              { text: "また明日も、絵日記を描こう。", caption: "4コマ目：また明日" }
            ]
          }
        }
      ]
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    var modal = document.getElementById("manga-book-modal");
    var titleEl = document.getElementById("manga-modal-title");
    var spreadEl = document.getElementById("manga-spread");
    var indicatorEl = document.getElementById("manga-indicator");
    var prevBtn = document.getElementById("manga-prev");
    var nextBtn = document.getElementById("manga-next");
    if (!modal || !spreadEl || !indicatorEl || !prevBtn || !nextBtn) {
      return;
    }

    var currentBook = null;
    var spreadIndex = 0;
    var lastFocused = null;

    function renderSpread() {
      if (!currentBook) {
        return;
      }
      var spread = currentBook.spreads[spreadIndex];
      spreadEl.innerHTML = "";
      [spread.left, spread.right].forEach(function (page) {
        var pageEl = document.createElement("div");
        pageEl.className = "manga-spread__page";
        var title = document.createElement("h3");
        title.className = "manga-spread__page-title";
        title.textContent = page.title;
        pageEl.appendChild(title);
        page.panels.forEach(function (panel) {
          var panelEl = document.createElement("div");
          panelEl.className = "manga-panel";
          panelEl.textContent = panel.text;
          var caption = document.createElement("span");
          caption.className = "manga-panel__caption";
          caption.textContent = panel.caption;
          panelEl.appendChild(caption);
          pageEl.appendChild(panelEl);
        });
        spreadEl.appendChild(pageEl);
      });
      indicatorEl.textContent = (spreadIndex + 1) + " / " + currentBook.spreads.length + " 見開き";
      prevBtn.disabled = spreadIndex === 0;
      nextBtn.disabled = spreadIndex === currentBook.spreads.length - 1;
    }

    function openBook(bookKey, trigger) {
      var book = MANGA_BOOKS[bookKey];
      if (!book) {
        return;
      }
      currentBook = book;
      spreadIndex = 0;
      lastFocused = trigger || null;
      if (titleEl) {
        titleEl.textContent = book.title;
      }
      renderSpread();
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      var closeBtn = modal.querySelector(".world-modal__close");
      if (closeBtn) {
        closeBtn.focus();
      }
    }

    function closeBook() {
      modal.hidden = true;
      document.body.style.overflow = "";
      currentBook = null;
      if (lastFocused && lastFocused.focus) {
        lastFocused.focus();
      }
    }

    document.querySelectorAll(".manga-book").forEach(function (bookBtn) {
      bookBtn.addEventListener("click", function () {
        openBook(bookBtn.getAttribute("data-book"), bookBtn);
      });
    });

    prevBtn.addEventListener("click", function () {
      if (spreadIndex > 0) {
        spreadIndex -= 1;
        renderSpread();
      }
    });
    nextBtn.addEventListener("click", function () {
      if (currentBook && spreadIndex < currentBook.spreads.length - 1) {
        spreadIndex += 1;
        renderSpread();
      }
    });

    modal.querySelectorAll("[data-manga-close]").forEach(function (el) {
      el.addEventListener("click", closeBook);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !modal.hidden) {
        closeBook();
      }
    });
  });
})();
