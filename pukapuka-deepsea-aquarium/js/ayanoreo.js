/* ==========================================================================
   ayanoreo.html（あやのれお公式ウェブサイト）専用スクリプト
   - すべて「ワーク（お仕事）」→「二次創作」の順で展示
   - イラスト: 美術館のように額縁が横に並び、縦スクロール連動で左から右へ横移動
   - 3D: イラストと同じ縦スクロール連動の横移動展示
   - 漫画: 本屋さんのように書棚に表紙が並び、タップすると本が開いてサンプルページが読める
   - 曲・映像: 映画館のようにNetflix風にサムネが並び、押すとカチンコが「カン！」と鳴り再生エリアが開く
   ========================================================================== */
(function () {
  "use strict";

  const GENRE_DATA = {
    illust: {
      name: "イラスト",
      mode: "museum",
      is3D: false,
      summary: "美術館ギャラリー（縦スクロールに合わせて額縁が左から右へ流れます：ワーク → 二次創作）",
      workLabel: "ワーク（お仕事絵）",
      fanartLabel: "二次創作",
      works: [
        {
          tag: "お仕事絵 01",
          title: "楽曲ジャケットイラスト（仮）",
          desc: "透明感のある水面の光をモチーフにしたジャケット描き下ろし枠。",
          svg: `
            <svg viewBox="0 0 120 88" aria-hidden="true">
              <circle cx="60" cy="42" r="24" fill="#8fd8f7" stroke="#257ea8" stroke-width="2" />
              <path d="M28 66 Q60 44 92 66" fill="none" stroke="#53b8e8" stroke-width="2.5" />
              <circle cx="42" cy="28" r="5" fill="#ff9a7b" />
            </svg>
          `,
        },
        {
          tag: "お仕事絵 02",
          title: "キャラクター立ち絵制作（仮）",
          desc: "配信・動画活動向けの全身立ち絵デザイン枠。",
          svg: `
            <svg viewBox="0 0 120 88" aria-hidden="true">
              <circle cx="60" cy="28" r="13" fill="#ffe7dc" stroke="#d46b4d" stroke-width="2" />
              <path d="M40 72 A20 26 0 0 1 80 72 Z" fill="#8fd8f7" stroke="#257ea8" stroke-width="2" />
            </svg>
          `,
        },
        {
          tag: "お仕事絵 03",
          title: "書籍カバー・装画（仮）",
          desc: "小説・解説書の表紙イラスト実績プレースホルダー。",
          svg: `
            <svg viewBox="0 0 120 88" aria-hidden="true">
              <rect x="30" y="16" width="60" height="56" rx="8" fill="#ffffff" stroke="#257ea8" stroke-width="2" />
              <circle cx="60" cy="44" r="14" fill="#9fe6d4" />
            </svg>
          `,
        },
      ],
      fanarts: [
        {
          tag: "二次創作 01",
          title: "夏の透明水槽（仮）",
          desc: "光と泡を描き込んだ自主制作イラスト枠。",
          svg: `
            <svg viewBox="0 0 120 88" aria-hidden="true">
              <path d="M36 48 A24 20 0 0 1 84 48 Z" fill="#ffffff" stroke="#53b8e8" stroke-width="2" />
              <path d="M48 48 Q45 64 49 74 M60 48 Q63 66 59 76 M72 48 Q69 64 73 74" fill="none" stroke="#53b8e8" stroke-width="2" stroke-linecap="round" />
            </svg>
          `,
        },
        {
          tag: "二次創作 02",
          title: "記念日ファンアート（仮）",
          desc: "お祝いに描いた一枚絵のプレースホルダー。",
          svg: `
            <svg viewBox="0 0 120 88" aria-hidden="true">
              <polygon points="60,16 72,38 96,41 78,57 83,80 60,68 37,80 42,57 24,41 48,38" fill="#ffd9ce" stroke="#d46b4d" stroke-width="2" />
            </svg>
          `,
        },
        {
          tag: "二次創作 03",
          title: "深海スケッチ（仮）",
          desc: "色彩と構図の習作イラストを並べる枠。",
          svg: `
            <svg viewBox="0 0 120 88" aria-hidden="true">
              <ellipse cx="60" cy="44" rx="28" ry="18" fill="#bfeaff" stroke="#257ea8" stroke-width="2" />
              <polygon points="86,44 102,32 98,44 102,56" fill="#8fd8f7" stroke="#257ea8" stroke-width="2" />
            </svg>
          `,
        },
      ],
    },

    "3d": {
      name: "3D",
      mode: "museum",
      is3D: true,
      summary: "立体展示回廊（イラストと同じ横移動の仕組みで左から右へ流れます：ワーク → 二次創作）",
      workLabel: "ワーク（お仕事3D）",
      fanartLabel: "二次創作",
      works: [
        {
          tag: "お仕事3D 01",
          title: "3Dアバター・小物セット（仮）",
          desc: "ご依頼制作の3Dモデル・アクセサリー展示枠。",
          svg: `
            <svg viewBox="0 0 120 88" aria-hidden="true">
              <polygon points="60,12 92,28 92,60 60,76 28,60 28,28" fill="#ffffff" stroke="#4966b2" stroke-width="2.2" />
              <line x1="60" y1="12" x2="60" y2="44" stroke="#4966b2" stroke-width="1.8" />
              <line x1="92" y1="28" x2="60" y2="44" stroke="#4966b2" stroke-width="1.8" />
              <line x1="28" y1="28" x2="60" y2="44" stroke="#4966b2" stroke-width="1.8" />
              <line x1="60" y1="44" x2="60" y2="76" stroke="#4966b2" stroke-width="1.8" />
            </svg>
          `,
        },
        {
          tag: "お仕事3D 02",
          title: "MV用3Dステージ空間（仮）",
          desc: "映像演出向けに構築した背景モデリング枠。",
          svg: `
            <svg viewBox="0 0 120 88" aria-hidden="true">
              <rect x="26" y="20" width="68" height="48" rx="8" fill="#dce6ff" stroke="#4966b2" stroke-width="2" />
              <circle cx="60" cy="44" r="14" fill="#ffffff" stroke="#4966b2" stroke-width="2" />
            </svg>
          `,
        },
        {
          tag: "お仕事3D 03",
          title: "ガラス・水面シェーダー（仮）",
          desc: "透過表現とライティング調整の制作実績枠。",
          svg: `
            <svg viewBox="0 0 120 88" aria-hidden="true">
              <circle cx="52" cy="44" r="20" fill="#bfeaff" fill-opacity="0.8" stroke="#4966b2" stroke-width="2" />
              <circle cx="70" cy="44" r="20" fill="#c8f5e9" fill-opacity="0.75" stroke="#4966b2" stroke-width="2" />
            </svg>
          `,
        },
      ],
      fanarts: [
        {
          tag: "二次創作3D 01",
          title: "ガラスの回廊ジオラマ（仮）",
          desc: "自主制作の建築・空間3Dモデル枠。",
          svg: `
            <svg viewBox="0 0 120 88" aria-hidden="true">
              <path d="M32 68 L32 38 A28 24 0 0 1 88 38 L88 68 Z" fill="#ffffff" stroke="#4966b2" stroke-width="2" />
            </svg>
          `,
        },
        {
          tag: "二次創作3D 02",
          title: "ミニフィギュア風造形（仮）",
          desc: "デフォルメキャラクターの3Dスカルプト枠。",
          svg: `
            <svg viewBox="0 0 120 88" aria-hidden="true">
              <circle cx="60" cy="34" r="16" fill="#ffd9ce" stroke="#4966b2" stroke-width="2" />
              <rect x="44" y="52" width="32" height="22" rx="10" fill="#8fd8f7" stroke="#4966b2" stroke-width="2" />
            </svg>
          `,
        },
        {
          tag: "二次創作3D 03",
          title: "水中光のライティング習作（仮）",
          desc: "コースティクス表現を試した3D作品枠。",
          svg: `
            <svg viewBox="0 0 120 88" aria-hidden="true">
              <polygon points="60,14 94,68 26,68" fill="#e1e8ff" stroke="#4966b2" stroke-width="2" />
            </svg>
          `,
        },
      ],
    },

    manga: {
      name: "漫画",
      mode: "bookstore",
      summary: "本屋さんの書棚（気になる表紙をタップすると本が開いてサンプルページが読めます：ワーク → 二次創作）",
      workLabel: "ワーク（お仕事漫画）",
      fanartLabel: "二次創作",
      works: [
        {
          category: "お仕事漫画",
          obi: "お仕事連載",
          title: "やさしい深海案内コミック（仮）",
          coverSvg: `
            <svg viewBox="0 0 100 76" aria-hidden="true">
              <circle cx="38" cy="34" r="14" fill="#ffb9a3" stroke="#d46b4d" stroke-width="2" />
              <path d="M56 54 A16 14 0 0 1 84 54 Z" fill="#8fd8f7" stroke="#257ea8" stroke-width="2" />
            </svg>
          `,
          spreads: [
            {
              leftTitle: "第1話・扉絵（サンプル仮）",
              leftText: "1ページ目：水族館の入口に立つキャラクターの導入コマ（プレースホルダー）。",
              rightTitle: "第1話・2ページ目（サンプル仮）",
              rightText: "2ページ目：チケットを受け取って館内へ進む会話シーンのサンプル枠です。",
            },
            {
              leftTitle: "第1話・3ページ目（サンプル仮）",
              leftText: "3ページ目：大きな水槽を見上げる見開き構成の左側ページ枠。",
              rightTitle: "第1話・4ページ目（サンプル仮）",
              rightText: "4ページ目：お仕事漫画のサンプル末尾ページです。本を閉じて棚へ戻れます。",
            },
          ],
        },
        {
          category: "お仕事漫画",
          obi: "PR・解説漫画",
          title: "はじめてのデジタル作画ガイド（仮）",
          coverSvg: `
            <svg viewBox="0 0 100 76" aria-hidden="true">
              <rect x="24" y="14" width="52" height="48" rx="6" fill="#ffffff" stroke="#d46b4d" stroke-width="2" />
              <line x1="34" y1="28" x2="66" y2="28" stroke="#ff9a7b" stroke-width="2.5" />
              <line x1="34" y1="40" x2="58" y2="40" stroke="#53b8e8" stroke-width="2.5" />
            </svg>
          `,
          spreads: [
            {
              leftTitle: "解説パート1（サンプル仮）",
              leftText: "1ページ目：キャラクターが道具の使い方を分かりやすく説明するコマ枠。",
              rightTitle: "解説パート2（サンプル仮）",
              rightText: "2ページ目：図解イラストと吹き出しを組み合わせた解説サンプル枠。",
            },
          ],
        },
        {
          category: "お仕事漫画",
          obi: "アンソロジー寄稿",
          title: "水辺の短編集（仮）",
          coverSvg: `
            <svg viewBox="0 0 100 76" aria-hidden="true">
              <path d="M24 44 A26 22 0 0 1 76 44 Z" fill="#9fe6d4" stroke="#2f967c" stroke-width="2" />
              <circle cx="50" cy="28" r="7" fill="#ffd9ce" />
            </svg>
          `,
          spreads: [
            {
              leftTitle: "寄稿作品・1P（サンプル仮）",
              leftText: "1ページ目：静かな午後の水槽前を描いたショートコミックの冒頭枠。",
              rightTitle: "寄稿作品・2P（サンプル仮）",
              rightText: "2ページ目：余韻を残して締めくくるサンプルページの枠です。",
            },
          ],
        },
      ],
      fanarts: [
        {
          category: "二次創作",
          obi: "4コマ漫画",
          title: "くらげ日和の4コマ帳（仮）",
          coverSvg: `
            <svg viewBox="0 0 100 76" aria-hidden="true">
              <rect x="28" y="10" width="44" height="56" rx="4" fill="#fffaf4" stroke="#d46b4d" stroke-width="2" />
              <line x1="28" y1="24" x2="72" y2="24" stroke="#d46b4d" stroke-width="1.5" />
              <line x1="28" y1="38" x2="72" y2="38" stroke="#d46b4d" stroke-width="1.5" />
              <line x1="28" y1="52" x2="72" y2="52" stroke="#d46b4d" stroke-width="1.5" />
            </svg>
          `,
          spreads: [
            {
              leftTitle: "その1・くらげ観察（仮）",
              leftText: "起・承・転・結の4コマ漫画サンプル（左ページプレースホルダー）。",
              rightTitle: "その2・マンボウのお昼寝（仮）",
              rightText: "ほのぼの日常4コマ漫画サンプル（右ページプレースホルダー）。",
            },
          ],
        },
        {
          category: "二次創作",
          obi: "短編読み切り",
          title: "夜更かし水族館の帰り道（仮）",
          coverSvg: `
            <svg viewBox="0 0 100 76" aria-hidden="true">
              <circle cx="50" cy="38" r="22" fill="#bfeaff" stroke="#257ea8" stroke-width="2" />
              <circle cx="58" cy="30" r="6" fill="#ffffff" />
            </svg>
          `,
          spreads: [
            {
              leftTitle: "読み切り・P.1（サンプル仮）",
              leftText: "閉館後の静かな館内を歩くショートストーリー冒頭ページ枠。",
              rightTitle: "読み切り・P.2（サンプル仮）",
              rightText: "次の見開きボタンでさらにページをめくれるサンプル構成です。",
            },
            {
              leftTitle: "読み切り・P.3（サンプル仮）",
              leftText: "3ページ目：キャラクターの表情アップを中心とした見開き左ページ。",
              rightTitle: "読み切り・P.4（サンプル仮）",
              rightText: "4ページ目：読み切りサンプルの最終ページプレースホルダー。",
            },
          ],
        },
        {
          category: "二次創作",
          obi: "イラスト＆漫画本",
          title: "ぷかぷかスケッチブック（仮）",
          coverSvg: `
            <svg viewBox="0 0 100 76" aria-hidden="true">
              <polygon points="50,14 78,60 22,60" fill="#ffd9ce" stroke="#d46b4d" stroke-width="2" />
            </svg>
          `,
          spreads: [
            {
              leftTitle: "ラフ漫画ページ（サンプル仮）",
              leftText: "設定メモとミニ漫画をまとめた冊子サンプルの左ページ枠。",
              rightTitle: "あとがきページ（サンプル仮）",
              rightText: "制作コメントとミニキャラカットを載せる右ページ枠。",
            },
          ],
        },
      ],
    },

    media: {
      name: "曲・映像",
      mode: "cinema",
      summary: "映画館シアター（サムネを押すとカチンコが「カン！」と鳴り、再生エリアが開きます：ワーク → 二次創作）",
      workLabel: "ワーク（お仕事曲・映像）",
      fanartLabel: "二次創作",
      works: [
        {
          tag: "WORK / ORIGINAL MV",
          title: "提供楽曲・オリジナルMV（仮）",
          desc: "作詞・作編曲および映像ディレクションを担当したお仕事作品の再生プレースホルダー。",
          thumbSvg: `
            <svg viewBox="0 0 320 180" aria-hidden="true">
              <defs>
                <linearGradient id="mvGrad1" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#1c3b57" />
                  <stop offset="100%" stop-color="#3a8eb8" />
                </linearGradient>
              </defs>
              <rect width="320" height="180" fill="url(#mvGrad1)" />
              <circle cx="160" cy="90" r="44" fill="none" stroke="#8fd8f7" stroke-width="3" />
              <path d="M90 120 Q160 60 230 120" fill="none" stroke="#ffffff" stroke-width="3" />
            </svg>
          `,
        },
        {
          tag: "WORK / VOCALOID",
          title: "企画ボカロ曲・調声担当（仮）",
          desc: "公式コンピレーション参加楽曲・MVサムネイル枠。",
          thumbSvg: `
            <svg viewBox="0 0 320 180" aria-hidden="true">
              <rect width="320" height="180" fill="#183634" />
              <circle cx="160" cy="90" r="48" fill="#62d1b2" fill-opacity="0.25" stroke="#62d1b2" stroke-width="3" />
              <circle cx="160" cy="90" r="18" fill="#9fe6d4" />
            </svg>
          `,
        },
        {
          tag: "WORK / MOVIE",
          title: "ティザー映像・リリックモーション（仮）",
          desc: "タイポグラフィと図形アニメーションで構成した映像制作実績枠。",
          thumbSvg: `
            <svg viewBox="0 0 320 180" aria-hidden="true">
              <rect width="320" height="180" fill="#2c2440" />
              <polygon points="160,36 220,136 100,136" fill="none" stroke="#ffb9a3" stroke-width="3" />
            </svg>
          `,
        },
      ],
      fanarts: [
        {
          tag: "FANWORK / COVER",
          title: "水底のハミング（オリジナル／自主MV仮）",
          desc: "自主制作のボカロ曲・アニメーションMV再生プレースホルダー。",
          thumbSvg: `
            <svg viewBox="0 0 320 180" aria-hidden="true">
              <rect width="320" height="180" fill="#13293d" />
              <path d="M116 96 A44 36 0 0 1 204 96 Z" fill="#8fd8f7" stroke="#ffffff" stroke-width="2.5" />
              <path d="M136 96 Q130 124 138 142 M160 96 Q166 128 158 146 M184 96 Q178 124 186 142" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" />
            </svg>
          `,
        },
        {
          tag: "FANWORK / UTAU",
          title: "絢乃カバー・リリックビデオ（仮）",
          desc: "UTAU音源「絢乃」を使用したカバー楽曲と映像のプレースホルダー。",
          thumbSvg: `
            <svg viewBox="0 0 320 180" aria-hidden="true">
              <rect width="320" height="180" fill="#2d1f2b" />
              <circle cx="160" cy="84" r="32" fill="#ffd9ce" stroke="#ff9a7b" stroke-width="3" />
              <path d="M96 138 Q160 112 224 138" fill="none" stroke="#ff9a7b" stroke-width="3" />
            </svg>
          `,
        },
        {
          tag: "FANWORK / REMIX",
          title: "深海アンビエントアレンジ（仮）",
          desc: "既存曲のアレンジ＆ループ映像のシアター再生枠。",
          thumbSvg: `
            <svg viewBox="0 0 320 180" aria-hidden="true">
              <rect width="320" height="180" fill="#102233" />
              <circle cx="120" cy="90" r="28" fill="none" stroke="#8fd8f7" stroke-width="2.5" />
              <circle cx="160" cy="90" r="28" fill="none" stroke="#62d1b2" stroke-width="2.5" />
              <circle cx="200" cy="90" r="28" fill="none" stroke="#ffb9a3" stroke-width="2.5" />
            </svg>
          `,
        },
      ],
    },
  };

  // カチンコの「カン！」という鋭いクラップ音をWeb Audio APIで鳴らす
  function playClapperSound() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      const ctx = new AudioCtx();
      const now = ctx.currentTime;

      // 木片が叩き合わさる短いノイズバースト
      const bufferSize = Math.floor(ctx.sampleRate * 0.09);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.016));
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1450, now);
      filter.Q.setValueAtTime(2.4, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.95, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);

      // 木の胴鳴りトーン
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.06);
      oscGain.gain.setValueAtTime(0.45, now);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
      osc.connect(oscGain);
      oscGain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.07);
    } catch (_err) {
      // 音声ブロック環境では視覚演出のみ継続
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const genreButtons = document.querySelectorAll("[data-genre]");
    const worksStage = document.getElementById("works-stage");
    const summaryTitle = document.getElementById("works-summary-title");
    const summaryMeta = document.getElementById("works-summary-meta");
    const worldRoot = document.getElementById("genre-world-root");

    // 漫画モーダル関連
    const mangaModal = document.getElementById("manga-book-modal");
    const closeMangaBtn = document.getElementById("close-manga-modal");
    const mangaCategoryEl = document.getElementById("manga-modal-category");
    const mangaTitleEl = document.getElementById("manga-modal-title");
    const mangaSpreadEl = document.getElementById("manga-spread");
    const leftArtEl = document.getElementById("manga-page-left-art");
    const leftTextEl = document.getElementById("manga-page-left-text");
    const leftNumEl = document.getElementById("manga-page-left-num");
    const rightArtEl = document.getElementById("manga-page-right-art");
    const rightTextEl = document.getElementById("manga-page-right-text");
    const rightNumEl = document.getElementById("manga-page-right-num");
    const prevPageBtn = document.getElementById("manga-prev-page");
    const nextPageBtn = document.getElementById("manga-next-page");
    const spreadIndicatorEl = document.getElementById("manga-spread-indicator");

    // 曲・映像（カチンコ＆シアター再生）関連
    const clapperOverlay = document.getElementById("clapper-overlay");
    const clapperBoard = document.getElementById("clapperboard");
    const clapperSceneTitle = document.getElementById("clapper-scene-title");
    const cinemaModal = document.getElementById("cinema-player-modal");
    const closeCinemaBtn = document.getElementById("close-cinema-modal");
    const cinemaTagEl = document.getElementById("cinema-player-tag");
    const cinemaTitleEl = document.getElementById("cinema-player-title");
    const cinemaVisualEl = document.getElementById("cinema-screen-visual");
    const cinemaEqualizerEl = document.getElementById("cinema-equalizer");
    const cinemaToggleBtn = document.getElementById("cinema-toggle-play");
    const cinemaDescEl = document.getElementById("cinema-player-desc");

    let activeScrollCleanup = null;
    let activeManga = null;
    let currentSpreadIndex = 0;
    let isCinemaPlaying = true;

    // ======================================================================
    // 1 & 2. イラスト／3D：縦スクロール連動で左から右へ横移動する美術館
    // ======================================================================
    function renderMuseumWorld(data) {
      const outerClass = data.is3D ? "museum-frame-outer museum-frame-outer--3d" : "museum-frame-outer";
      const placeholderWord = data.is3D ? "3D展示プレースホルダー" : "イラスト額装プレースホルダー";

      const buildItemMarkup = (item) => `
        <article class="museum-frame-unit">
          <div class="${outerClass}">
            <div class="museum-frame-mat">
              <div class="museum-canvas-placeholder">
                ${item.svg}
                <span class="placeholder-tag">${placeholderWord}</span>
              </div>
            </div>
          </div>
          <div class="museum-placard">
            <span class="museum-placard__tag">${item.tag}</span>
            <h3 class="museum-placard__title">${item.title}</h3>
            <p class="museum-placard__desc">${item.desc}</p>
          </div>
        </article>
      `;

      // 「絵が左から右へ流れてくる」よう、末尾側（二次創作）を左、先頭側（ワーク）を右に配置し、
      // 縦スクロールが進むにつれてトラックを左から右方向（translateX が増加する向き）へ移動させる
      const workItemsHtml = data.works.map(buildItemMarkup).join("");
      const fanartItemsHtml = data.fanarts.map(buildItemMarkup).join("");

      worldRoot.innerHTML = `
        <section id="museum-runway" class="museum-scroll-runway" aria-label="${data.name}展示ギャラリー">
          <div class="museum-sticky-hall">
            <div class="museum-hall-hud">
              <span class="museum-hall-hud__badge">${data.name}ギャラリー｜ワーク → 二次創作</span>
              <span class="museum-hall-hud__guide">下へスクロールすると、作品が左から右へ流れてきます</span>
            </div>
            <div id="museum-track" class="museum-track">
              ${fanartItemsHtml}
              <div class="museum-wing-divider">
                <span class="museum-wing-divider__step">SECTION 02</span>
                <h3 class="museum-wing-divider__name">${data.fanartLabel}</h3>
              </div>
              ${workItemsHtml}
              <div class="museum-wing-divider">
                <span class="museum-wing-divider__step">SECTION 01</span>
                <h3 class="museum-wing-divider__name">${data.workLabel}</h3>
              </div>
            </div>
          </div>
        </section>
      `;

      const runway = document.getElementById("museum-runway");
      const track = document.getElementById("museum-track");
      if (!runway || !track) return;

      function syncRunwayMetrics() {
        const trackWidth = track.scrollWidth;
        const viewportWidth = window.innerWidth;
        const maxShift = Math.max(0, trackWidth - viewportWidth);
        runway.style.height = `${Math.max(window.innerHeight * 2.2, maxShift + window.innerHeight * 1.25)}px`;
        updateTrackPosition();
      }

      function updateTrackPosition() {
        const rect = runway.getBoundingClientRect();
        const scrollable = runway.offsetHeight - window.innerHeight;
        const trackWidth = track.scrollWidth;
        const viewportWidth = window.innerWidth;
        const maxShift = Math.max(0, trackWidth - viewportWidth);

        if (scrollable <= 0 || maxShift <= 0) {
          track.style.transform = "translate3d(0px, 0, 0)";
          return;
        }

        const scrolled = Math.min(Math.max(-rect.top, 0), scrollable);
        const progress = scrolled / scrollable;
        // 初期状態（progress=0）は右端（ワーク側）が見えており、スクロールで左の絵が右へ流れてくる
        const translateX = -maxShift * (1 - progress);
        track.style.transform = `translate3d(${translateX}px, 0, 0)`;
      }

      syncRunwayMetrics();
      window.addEventListener("scroll", updateTrackPosition, { passive: true });
      window.addEventListener("resize", syncRunwayMetrics);

      activeScrollCleanup = () => {
        window.removeEventListener("scroll", updateTrackPosition);
        window.removeEventListener("resize", syncRunwayMetrics);
      };
    }

    // ======================================================================
    // 3. 漫画：本屋さんの書棚に表紙が並び、タップすると本が開いて読める
    // ======================================================================
    function updateMangaSpreadView() {
      if (!activeManga) return;
      const spread = activeManga.spreads[currentSpreadIndex];
      if (!spread) return;

      const leftPageNum = currentSpreadIndex * 2 + 1;
      const rightPageNum = currentSpreadIndex * 2 + 2;

      if (leftArtEl) {
        leftArtEl.innerHTML = `
          ${activeManga.coverSvg}
          <span class="placeholder-tag">${spread.leftTitle}</span>
        `;
      }
      if (leftTextEl) leftTextEl.textContent = spread.leftText;
      if (leftNumEl) leftNumEl.textContent = `P.${leftPageNum}`;

      if (rightArtEl) {
        rightArtEl.innerHTML = `
          ${activeManga.coverSvg}
          <span class="placeholder-tag">${spread.rightTitle}</span>
        `;
      }
      if (rightTextEl) rightTextEl.textContent = spread.rightText;
      if (rightNumEl) rightNumEl.textContent = `P.${rightPageNum}`;

      if (spreadIndicatorEl) {
        spreadIndicatorEl.textContent = `${currentSpreadIndex + 1} / ${activeManga.spreads.length} 見開き`;
      }
      if (prevPageBtn) prevPageBtn.disabled = currentSpreadIndex === 0;
      if (nextPageBtn) nextPageBtn.disabled = currentSpreadIndex >= activeManga.spreads.length - 1;

      if (mangaSpreadEl) {
        mangaSpreadEl.style.animation = "none";
        void mangaSpreadEl.offsetWidth;
        mangaSpreadEl.style.animation = "";
      }
    }

    function openMangaBook(bookItem) {
      if (!mangaModal) return;
      activeManga = bookItem;
      currentSpreadIndex = 0;

      if (mangaCategoryEl) mangaCategoryEl.textContent = bookItem.category;
      if (mangaTitleEl) mangaTitleEl.textContent = bookItem.title;
      updateMangaSpreadView();

      mangaModal.classList.add("is-open");
      mangaModal.setAttribute("aria-hidden", "false");
    }

    function closeMangaBook() {
      if (!mangaModal) return;
      mangaModal.classList.remove("is-open");
      mangaModal.setAttribute("aria-hidden", "true");
    }

    function renderBookstoreWorld(data) {
      const renderShelf = (heading, popText, books, groupKey) => `
        <section class="bookshelf-unit" aria-label="${heading}">
          <div class="bookshelf-unit__header">
            <h3 class="shell-heading" style="margin-bottom: 0;">${heading}</h3>
            <span class="bookshelf-unit__pop">${popText}</span>
          </div>
          <div class="bookshelf-row">
            ${books
              .map(
                (book, idx) => `
              <button type="button" class="book-cover-btn" data-book-group="${groupKey}" data-book-index="${idx}">
                <div class="book-cover-card">
                  <span class="book-cover-card__obi">${book.obi}</span>
                  <div class="book-cover-card__art">
                    ${book.coverSvg}
                    <span class="placeholder-tag">表紙（仮）</span>
                  </div>
                  <div>
                    <h4 class="book-cover-card__title">${book.title}</h4>
                    <div class="book-cover-card__tap">タップして試し読み</div>
                  </div>
                </div>
              </button>
            `
              )
              .join("")}
          </div>
          <div class="bookshelf-ledge" aria-hidden="true"></div>
        </section>
      `;

      worldRoot.innerHTML = `
        <div class="container bookstore-world">
          ${renderShelf(data.workLabel, "おすすめ平積み棚", data.works, "works")}
          ${renderShelf(data.fanartLabel, "オリジナル・同人棚", data.fanarts, "fanarts")}
        </div>
      `;

      worldRoot.querySelectorAll("[data-book-group]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const group = btn.dataset.bookGroup;
          const idx = Number(btn.dataset.bookIndex);
          const targetList = group === "works" ? data.works : data.fanarts;
          if (targetList[idx]) {
            openMangaBook(targetList[idx]);
          }
        });
      });
    }

    // ======================================================================
    // 4. 曲・映像：Netflix風サムネ並び → カチンコ「カン！」 → 再生エリア
    // ======================================================================
    function launchCinemaWithClapper(mediaItem) {
      if (!clapperOverlay || !clapperBoard || !cinemaModal) return;

      if (clapperSceneTitle) clapperSceneTitle.textContent = mediaItem.title;
      clapperBoard.classList.remove("is-clapped");
      clapperOverlay.classList.add("is-active");
      clapperOverlay.setAttribute("aria-hidden", "false");

      // 下からカチンコが出てきたあと上木が閉じて「カン！」と鳴る
      window.setTimeout(() => {
        clapperBoard.classList.add("is-clapped");
        playClapperSound();
      }, 380);

      // カチンコ演出のあとに再生エリアを開く
      window.setTimeout(() => {
        clapperOverlay.classList.remove("is-active");
        clapperOverlay.setAttribute("aria-hidden", "true");
        clapperBoard.classList.remove("is-clapped");

        if (cinemaTagEl) cinemaTagEl.textContent = mediaItem.tag;
        if (cinemaTitleEl) cinemaTitleEl.textContent = mediaItem.title;
        if (cinemaVisualEl) cinemaVisualEl.innerHTML = mediaItem.thumbSvg;
        if (cinemaDescEl) cinemaDescEl.textContent = mediaItem.desc;

        isCinemaPlaying = true;
        if (cinemaEqualizerEl) cinemaEqualizerEl.classList.remove("is-paused");
        if (cinemaToggleBtn) cinemaToggleBtn.textContent = "一時停止";

        cinemaModal.classList.add("is-open");
        cinemaModal.setAttribute("aria-hidden", "false");
      }, 980);
    }

    function closeCinemaModal() {
      if (!cinemaModal) return;
      cinemaModal.classList.remove("is-open");
      cinemaModal.setAttribute("aria-hidden", "true");
    }

    function renderCinemaWorld(data) {
      const renderRow = (rowTitle, items, groupKey) => `
        <section class="cinema-row" aria-label="${rowTitle}">
          <h3 class="cinema-row__title">${rowTitle}</h3>
          <div class="netflix-thumb-row">
            ${items
              .map(
                (item, idx) => `
              <button
                type="button"
                class="netflix-thumb-btn"
                data-media-group="${groupKey}"
                data-media-index="${idx}"
                aria-label="${item.title}を再生"
              >
                ${item.thumbSvg}
              </button>
            `
              )
              .join("")}
          </div>
        </section>
      `;

      worldRoot.innerHTML = `
        <div class="container">
          <div class="cinema-world">
            ${renderRow(data.workLabel, data.works, "works")}
            ${renderRow(data.fanartLabel, data.fanarts, "fanarts")}
          </div>
        </div>
      `;

      worldRoot.querySelectorAll("[data-media-group]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const group = btn.dataset.mediaGroup;
          const idx = Number(btn.dataset.mediaIndex);
          const list = group === "works" ? data.works : data.fanarts;
          if (list[idx]) {
            launchCinemaWithClapper(list[idx]);
          }
        });
      });
    }

    // ======================================================================
    // ジャンル切り替え制御
    // ======================================================================
    function selectGenre(genreKey, shouldScroll) {
      const data = GENRE_DATA[genreKey];
      if (!data || !worksStage || !worldRoot) return;

      if (activeScrollCleanup) {
        activeScrollCleanup();
        activeScrollCleanup = null;
      }

      genreButtons.forEach((btn) => {
        const selected = btn.dataset.genre === genreKey;
        btn.classList.toggle("is-selected", selected);
        btn.setAttribute("aria-pressed", String(selected));
      });

      if (summaryTitle) summaryTitle.textContent = `${data.name}の展示室`;
      if (summaryMeta) summaryMeta.textContent = data.summary;

      worldRoot.innerHTML = "";
      if (data.mode === "museum") {
        renderMuseumWorld(data);
      } else if (data.mode === "bookstore") {
        renderBookstoreWorld(data);
      } else if (data.mode === "cinema") {
        renderCinemaWorld(data);
      }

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

    // 漫画リーダー操作
    if (closeMangaBtn) closeMangaBtn.addEventListener("click", closeMangaBook);
    if (mangaModal) {
      mangaModal.addEventListener("click", (e) => {
        if (e.target === mangaModal) closeMangaBook();
      });
    }
    if (prevPageBtn) {
      prevPageBtn.addEventListener("click", () => {
        if (currentSpreadIndex > 0) {
          currentSpreadIndex -= 1;
          updateMangaSpreadView();
        }
      });
    }
    if (nextPageBtn) {
      nextPageBtn.addEventListener("click", () => {
        if (activeManga && currentSpreadIndex < activeManga.spreads.length - 1) {
          currentSpreadIndex += 1;
          updateMangaSpreadView();
        }
      });
    }

    // シアター再生モーダル操作
    if (closeCinemaBtn) closeCinemaBtn.addEventListener("click", closeCinemaModal);
    if (cinemaModal) {
      cinemaModal.addEventListener("click", (e) => {
        if (e.target === cinemaModal) closeCinemaModal();
      });
    }
    if (cinemaToggleBtn) {
      cinemaToggleBtn.addEventListener("click", () => {
        isCinemaPlaying = !isCinemaPlaying;
        if (cinemaEqualizerEl) {
          cinemaEqualizerEl.classList.toggle("is-paused", !isCinemaPlaying);
        }
        cinemaToggleBtn.textContent = isCinemaPlaying ? "一時停止" : "再生する";
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMangaBook();
        closeCinemaModal();
      }
    });
  });
})();
