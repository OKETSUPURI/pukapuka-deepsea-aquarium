/* ==========================================================================
   ayanoreo.html（あやのれお公式ウェブサイト）専用スクリプト
   - ジャンル選択に応じて「ワーク（お仕事）」→「二次創作」の順に
     缶バッジ・ハンコ・音盤・多面プレート風の要素を表示
   ========================================================================== */

(function () {
  "use strict";

  const TILTS = ["tilt-a", "tilt-b", "tilt-c"];

  const GENRE_DATA = {
    illust: {
      name: "イラスト",
      summary: "水玉模様の丸い缶バッジたち（ワーク → 二次創作）",
      workHeading: "ワーク（お仕事絵）",
      fanartHeading: "二次創作",
      shapeClass: "work-object--pinbadge",
      svgTemplate: (idx) => `
        <svg viewBox="0 0 90 66" aria-hidden="true">
          <circle cx="45" cy="33" r="${18 + (idx % 2) * 3}" fill="#ffffff" stroke="#257ea8" stroke-width="1.8" />
          <path d="M25 44 A20 15 0 0 1 65 44 Z" fill="#8fd8f7" />
          <circle cx="${33 + idx * 9}" cy="22" r="4" fill="#ff9a7b" />
        </svg>
      `,
      works: [
        {
          hanko: "お仕事絵",
          placeholderLabel: "イラスト（仮）",
          title: "楽曲ジャケット絵（仮）",
          desc: "ジャケット用の描き下ろし枠です。",
        },
        {
          hanko: "お仕事絵",
          placeholderLabel: "イラスト（仮）",
          title: "立ち絵制作（仮）",
          desc: "配信・動画向けの立ち絵実績枠。",
        },
        {
          hanko: "お仕事絵",
          placeholderLabel: "イラスト（仮）",
          title: "書籍の装画（仮）",
          desc: "装丁・挿絵のお仕事を置く枠。",
        },
      ],
      fanarts: [
        {
          hanko: "二次創作",
          placeholderLabel: "二次創作絵（仮）",
          title: "夏の透明水槽（仮）",
          desc: "水彩風のファンアート仮枠。",
        },
        {
          hanko: "二次創作",
          placeholderLabel: "二次創作絵（仮）",
          title: "記念日イラスト（仮）",
          desc: "お祝いに描いた一枚絵の枠。",
        },
        {
          hanko: "二次創作",
          placeholderLabel: "二次創作絵（仮）",
          title: "ゆるいらくがき（仮）",
          desc: "息抜きのスケッチを置く枠。",
        },
      ],
    },
    "3d": {
      name: "3D",
      summary: "斜め方眼模様の立体プレートたち（ワーク → 二次創作）",
      workHeading: "ワーク（お仕事3D）",
      fanartHeading: "二次創作",
      shapeClass: "work-object--prism",
      svgTemplate: (idx) => `
        <svg viewBox="0 0 90 66" aria-hidden="true">
          <polygon points="45,8 70,21 70,45 45,58 20,45 20,21" fill="#ffffff" stroke="#4966b2" stroke-width="1.8" />
          <circle cx="45" cy="33" r="${8 + (idx % 2) * 3}" fill="#c8d8ff" stroke="#4966b2" stroke-width="1.4" />
          <line x1="45" y1="8" x2="45" y2="58" stroke="#4966b2" stroke-opacity="0.45" stroke-width="1.2" />
        </svg>
      `,
      works: [
        {
          hanko: "お仕事3D",
          placeholderLabel: "3Dモデル（仮）",
          title: "アバター・小物（仮）",
          desc: "ご依頼制作の3Dモデル枠。",
        },
        {
          hanko: "お仕事3D",
          placeholderLabel: "3D空間（仮）",
          title: "MV用の背景部屋（仮）",
          desc: "映像向け3Dステージの枠。",
        },
        {
          hanko: "お仕事3D",
          placeholderLabel: "お仕事3D",
          title: "ガラス質感テスト（仮）",
          desc: "シェーダー調整の実績枠。",
        },
      ],
      fanarts: [
        {
          hanko: "二次創作",
          placeholderLabel: "二次創作3D（仮）",
          title: "ガラスの回廊（仮）",
          desc: "自主制作の3Dジオラマ枠。",
        },
        {
          hanko: "二次創作",
          placeholderLabel: "二次創作3D（仮）",
          title: "ミニフィギュア風（仮）",
          desc: "趣味スカルプトの仮枠。",
        },
        {
          hanko: "二次創作",
          placeholderLabel: "二次創作3D（仮）",
          title: "水中光の習作（仮）",
          desc: "光の表現を試した作品枠。",
        },
      ],
    },
    vocaloid: {
      name: "ボカロ曲",
      summary: "同心円模様の音盤バッジたち（ワーク → 二次創作）",
      workHeading: "ワーク（お仕事ボカロ曲）",
      fanartHeading: "二次創作",
      shapeClass: "work-object--record",
      svgTemplate: (idx) => `
        <svg viewBox="0 0 90 66" aria-hidden="true">
          <circle cx="45" cy="33" r="22" fill="#ffffff" stroke="#2f967c" stroke-width="1.8" />
          <path d="M18 33 Q32 ${20 + (idx % 2) * 8} 45 33 T72 33" fill="none" stroke="#4ec4a7" stroke-width="2" />
          <circle cx="45" cy="33" r="5" fill="#4ec4a7" />
        </svg>
      `,
      works: [
        {
          hanko: "お仕事曲",
          placeholderLabel: "MVサムネ（仮）",
          title: "提供楽曲・編曲（仮）",
          desc: "楽曲提供・編曲の仮枠。",
        },
        {
          hanko: "お仕事曲",
          placeholderLabel: "MVサムネ（仮）",
          title: "企画ボカロ曲（仮）",
          desc: "コラボ楽曲の展示枠。",
        },
        {
          hanko: "お仕事曲",
          placeholderLabel: "音源調声（仮）",
          title: "調声・ミックス（仮）",
          desc: "調声担当作品の仮枠。",
        },
      ],
      fanarts: [
        {
          hanko: "二次創作",
          placeholderLabel: "カバー曲（仮）",
          title: "水底のハミング（仮）",
          desc: "既存曲カバー・アレンジ枠。",
        },
        {
          hanko: "二次創作",
          placeholderLabel: "ファンMV（仮）",
          title: "リリック動画（仮）",
          desc: "自主制作MVの仮枠。",
        },
        {
          hanko: "二次創作",
          placeholderLabel: "UTAUカバー（仮）",
          title: "絢乃カバー習作（仮）",
          desc: "歌声合成カバーの仮枠。",
        },
      ],
    },
    manga: {
      name: "漫画",
      summary: "斜線模様のハンコ風プレートたち（ワーク → 二次創作）",
      workHeading: "ワーク（お仕事漫画）",
      fanartHeading: "二次創作",
      shapeClass: "work-object--stamp",
      svgTemplate: (idx) => `
        <svg viewBox="0 0 90 66" aria-hidden="true">
          <rect x="18" y="8" width="54" height="50" rx="6" fill="#ffffff" stroke="#d46b4d" stroke-width="1.8" />
          <line x1="45" y1="8" x2="45" y2="58" stroke="#d46b4d" stroke-width="1.5" />
          <circle cx="31" cy="24" r="5.5" fill="#ffb9a3" />
          <path d="M52 ${38 + (idx % 2) * 4} Q59 26 66 38" fill="none" stroke="#d46b4d" stroke-width="1.8" />
        </svg>
      `,
      works: [
        {
          hanko: "お仕事漫画",
          placeholderLabel: "漫画原稿（仮）",
          title: "連載・PR漫画（仮）",
          desc: "ご依頼漫画のサンプル枠。",
        },
        {
          hanko: "お仕事漫画",
          placeholderLabel: "漫画原稿（仮）",
          title: "解説コミック（仮）",
          desc: "Web掲載用漫画の仮枠。",
        },
        {
          hanko: "お仕事漫画",
          placeholderLabel: "漫画原稿（仮）",
          title: "寄稿アンソロジー（仮）",
          desc: "寄稿ページのサンプル枠。",
        },
      ],
      fanarts: [
        {
          hanko: "二次創作",
          placeholderLabel: "二次創作漫画（仮）",
          title: "くらげ日和の4コマ（仮）",
          desc: "ほのぼの4コマ漫画の枠。",
        },
        {
          hanko: "二次創作",
          placeholderLabel: "二次創作漫画（仮）",
          title: "短編読み切り（仮）",
          desc: "4〜8ページの短編仮枠。",
        },
        {
          hanko: "二次創作",
          placeholderLabel: "二次創作漫画（仮）",
          title: "同人誌サンプル（仮）",
          desc: "冊子表紙のプレースホルダー。",
        },
      ],
    },
  };

  function createWorkObject(item, shapeClass, svgMarkup, index) {
    const el = document.createElement("article");
    const tilt = TILTS[index % TILTS.length];
    el.className = `work-object ${shapeClass} ${tilt}`;
    el.setAttribute("tabindex", "0");
    el.setAttribute("role", "button");
    el.innerHTML = `
      <span class="placeholder-tag">${item.placeholderLabel}</span>
      ${svgMarkup}
      <h4 class="work-object__title">${item.title}</h4>
      <p class="work-object__desc">${item.desc}</p>
      <span class="hanko-mark">${item.hanko}</span>
    `;

    const react = () => {
      if (window.PukapukaCommon) {
        window.PukapukaCommon.showToast(
          `『${item.title}』を手に取って眺めました（後日、本物の作品に差し替え予定です）。`
        );
      }
    };

    el.addEventListener("click", react);
    el.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        react();
      }
    });

    return el;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const genreButtons = document.querySelectorAll("[data-genre]");
    const worksStage = document.getElementById("works-stage");
    const summaryTitle = document.getElementById("works-summary-title");
    const summaryMeta = document.getElementById("works-summary-meta");
    const workHeading = document.getElementById("work-section-heading");
    const fanartHeading = document.getElementById("fanart-section-heading");
    const workGrid = document.getElementById("work-cards-grid");
    const fanartGrid = document.getElementById("fanart-cards-grid");

    if (!worksStage) return;

    function selectGenre(genreKey, shouldScroll) {
      const data = GENRE_DATA[genreKey];
      if (!data) return;

      genreButtons.forEach((btn) => {
        const isCurrent = btn.dataset.genre === genreKey;
        btn.classList.toggle("is-selected", isCurrent);
        btn.setAttribute("aria-checked", isCurrent ? "true" : "false");
      });

      summaryTitle.textContent = `えらんだジャンル：${data.name}`;
      summaryMeta.textContent = data.summary;
      workHeading.textContent = data.workHeading;
      fanartHeading.textContent = data.fanartHeading;

      workGrid.innerHTML = "";
      fanartGrid.innerHTML = "";

      data.works.forEach((item, index) => {
        workGrid.appendChild(
          createWorkObject(item, data.shapeClass, data.svgTemplate(index), index)
        );
      });

      data.fanarts.forEach((item, index) => {
        fanartGrid.appendChild(
          createWorkObject(item, data.shapeClass, data.svgTemplate(index + 1), index + 1)
        );
      });

      worksStage.classList.remove("is-hidden");

      if (shouldScroll) {
        worksStage.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    genreButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectGenre(btn.dataset.genre, true);
      });
    });
  });
})();
