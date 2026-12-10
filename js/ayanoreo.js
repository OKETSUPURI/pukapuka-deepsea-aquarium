/* ==========================================================================
   ayanoreo.html（1階 美術館）専用スクリプト — 絵コンテ準拠
   1. 入るとまず案内人のダイアログが出る（タイプライターで案内文が1文字ずつ表示される）
   2. 古い地図のようなベージュの紙に描かれた間取り図マップ（古地図風ボード）
   3. ジャンルを選ぶと下に「展示室」の背景が描かれた世界が開く（イラスト／3D／漫画／曲・映像）
   4. 仮の素材・作品をすべてプレースホルダーで表現（作品カード・3D台座・本・映画館シアター）
   5. 漫画用：本が開いてサンプルページが読めるモーダル
   6. 曲・映像用：下から出てくるカチンコ（クラッパーボード）演出レイヤー
   ========================================================================== */
(function () {
  "use strict";
  const GUIDE_LINE =
    "あやのれお美術館へようこそ。館内の古地図マップから、イラスト・3D・漫画・曲と映像の展示室へ自由にお進みください。";
  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const WORKS = {
    illust: {
      nav: "イラスト",
      title: "イラストの部屋",
      intro:
        "スポットライトが回廊に並ぶ、イラストの部屋。展示作品はプレースホルダーです。",
      theme: "illust",
      renderIntro:
        "壁に並んだイラストは、キャラクター・風景・スケッチのプレースホルダーです。ライトに照らされた展示回廊で作品をご覧ください。",
      cards: [
        {
          title: "展示作品 A",
          tag: "キャラクター（仮）",
          desc: "スポットライトの下で、キャラクターイラストが額縁に収まる展示です。",
          colors: ["#ff9a7b", "#d46b4d"],
        },
        {
          title: "展示作品 B",
          tag: "風景（仮）",
          desc: "深海の青を背景に、浮かぶ街灯りの風景を展示します。",
          colors: ["#8fd8f7", "#257ea8"],
        },
        {
          title: "展示作品 C",
          tag: "スケッチ（仮）",
          desc: "鉛筆の線が残るスケッチを、回廊のスポットライトで展示します。",
          colors: ["#e8d3ae", "#8b6943"],
        },
      ],
    },
    "3d": {
      nav: "3D",
      title: "3Dの部屋",
      intro:
        "立体展示台座に並んだ3D作品の部屋。360度ぐるりと眺めるプレースホルダー展示です。",
      theme: "model",
      renderIntro:
        "台座の上に置かれた3Dモデルを、ドラッグで回転させながらご覧ください。Three.jsのプレースホルダー展示です。",
      cards: [
        {
          title: "3D展示 A",
          tag: "立体モデル（仮）",
          desc: "台座に置かれた球体と多面体の3Dモデルを360度回転させて眺めます。",
          colors: ["#9fe6d4", "#2f967c"],
        },
        {
          title: "3D展示 B",
          tag: "立体モデル（仮）",
          desc: "円柱と立方体が組み合わさった3Dモデルを台座で展示します。",
          colors: ["#bfeaff", "#257ea8"],
        },
        {
          title: "3D展示 C",
          tag: "立体モデル（仮）",
          desc: "ゆるやかに回転するトーラスと円錐の3Dモデルを展示します。",
          colors: ["#ffd9ce", "#d46b4d"],
        },
      ],
    },
    manga: {
      nav: "漫画",
      title: "漫画の部屋",
      intro:
        "本屋さんの書棚が並ぶ、漫画の部屋。背表紙の色とタイトルで選ぶプレースホルダー書棚です。",
      theme: "manga",
      renderIntro:
        "書棚の本をクリックすると、本が開いてサンプルページが読めます。ここではお仕事漫画のサンプルをご覧ください。",
      cards: [
        {
          title: "お仕事漫画（仮）",
          tag: "お仕事漫画",
          desc: "海の街で働く案内人の1日を描いたお仕事漫画。書棚から本を取り出して読めます。",
          colors: ["#ff9a7b", "#d46b4d"],
        },
        {
          title: "深海デイリー（仮）",
          tag: "日常漫画",
          desc: "深海の生き物たちとの、ゆるやかな日常を描いた4コマ漫画。",
          colors: ["#8fd8f7", "#257ea8"],
        },
        {
          title: "くらげの観察記録（仮）",
          tag: "記録漫画",
          desc: "くらげの生態を観察して描いた記録漫画。スケッチと図解で紹介します。",
          colors: ["#9fe6d4", "#2f967c"],
        },
        {
          title: "絵日記ノート（仮）",
          tag: "絵日記",
          desc: "館内の出来事を絵と短い文章で綴った絵日記ノート。",
          colors: ["#e8d3ae", "#8b6943"],
        },
      ],
    },
    media: {
      nav: "曲・映像",
      title: "曲・映像の部屋",
      intro:
        "映画館の座席に座って、曲と映像の作品を眺める部屋。プレースホルダーの上映スケジュールです。",
      theme: "media",
      renderIntro:
        "スクリーンに映る曲と映像の作品は、プレースホルダーです。座席から上映スケジュールをご覧ください。",
      cards: [
        {
          title: "お仕事紹介動画（仮）",
          tag: "映像 2:15",
          desc: "美術館の裏側と、案内人のお仕事を紹介する映像です。",
          colors: ["#53b8e8", "#257ea8"],
        },
        {
          title: "深海BGMセレクション（仮）",
          tag: "音楽 3:40",
          desc: "深海の静けさを感じるBGMを、スクリーンとともにどうぞ。",
          colors: ["#9fe6d4", "#2f967c"],
        },
      ],
    },
  };
  const MANGA_BOOK = {
    title: "お仕事漫画（仮）",
    category: "お仕事漫画",
    spreads: [
      {
        left: {
          art: `
            <svg viewBox="0 0 100 80" aria-hidden="true">
              <rect x="10" y="10" width="80" height="60" rx="6" fill="#f9efe0" stroke="#d9b78d" stroke-width="2" />
              <circle cx="34" cy="34" r="11" fill="#8fd8f7" />
              <polygon points="34,45 14,68 54,68" fill="#ff9a7b" />
              <line x1="66" y1="30" x2="86" y2="30" stroke="#257ea8" stroke-width="2" stroke-linecap="round" />
              <line x1="66" y1="40" x2="82" y2="40" stroke="#257ea8" stroke-width="2" stroke-linecap="round" />
            </svg>
          `,
          text: "朝の水族館。案内人の絢乃が、チケット売り場の準備を始めます。",
        },
        right: {
          art: `
            <svg viewBox="0 0 100 80" aria-hidden="true">
              <rect x="10" y="10" width="80" height="60" rx="6" fill="#eefaff" stroke="#9bdaf7" stroke-width="2" />
              <path d="M24 58 A16 14 0 0 1 76 58 Z" fill="#9fe6d4" stroke="#2f967c" stroke-width="2" />
              <circle cx="50" cy="34" r="9" fill="#ffffff" stroke="#257ea8" stroke-width="1.8" />
            </svg>
          `,
          text: "開館前、水槽の前で深海の生き物たちの様子を確かめます。",
        },
      },
      {
        left: {
          art: `
            <svg viewBox="0 0 100 80" aria-hidden="true">
              <rect x="10" y="10" width="80" height="60" rx="6" fill="#fff2ed" stroke="#ffad95" stroke-width="2" />
              <circle cx="36" cy="32" r="10" fill="#ffd9ce" stroke="#d46b4d" stroke-width="1.8" />
              <path d="M22 62 A14 12 0 0 1 50 62 Z" fill="#8fd8f7" stroke="#257ea8" stroke-width="1.6" />
              <path d="M58 30 Q66 22 74 30 T86 30" fill="none" stroke="#ff8e72" stroke-width="1.8" stroke-linecap="round" />
            </svg>
          `,
          text: "お客さまをご案内しながら、展示の見どころをやさしく説明します。",
        },
        right: {
          art: `
            <svg viewBox="0 0 100 80" aria-hidden="true">
              <rect x="10" y="10" width="80" height="60" rx="6" fill="#f9efe0" stroke="#d9b78d" stroke-width="2" />
              <circle cx="50" cy="40" r="16" fill="#bfeaff" stroke="#257ea8" stroke-width="1.8" />
              <path d="M38 52 A12 10 0 0 1 62 52 Z" fill="#ffffff" />
              <circle cx="70" cy="24" r="4" fill="#ff9a7b" />
            </svg>
          `,
          text: "閉館後、今日の出来事を絵日記に描いて、明日への準備をします。",
        },
      },
    ],
  };
  function createCardArtwork(card) {
    const svg = `
      <svg viewBox="0 0 100 80" aria-hidden="true">
        <rect x="8" y="8" width="84" height="64" rx="6" fill="${card.colors[0]}" stroke="${card.colors[1]}" stroke-width="2" />
        <circle cx="38" cy="32" r="12" fill="#ffffff" stroke="${card.colors[1]}" stroke-width="1.8" />
        <polygon points="38,44 20,64 56,64" fill="${card.colors[1]}" />
        <line x1="64" y1="28" x2="84" y2="28" stroke="${card.colors[1]}" stroke-width="2" stroke-linecap="round" />
        <line x1="64" y1="38" x2="80" y2="38" stroke="${card.colors[1]}" stroke-width="2" stroke-linecap="round" />
      </svg>
    `;
    return svg;
  }
  function createMediaThumb(card) {
    const svg = `
      <svg viewBox="0 0 100 80" aria-hidden="true">
        <rect x="8" y="8" width="84" height="64" rx="6" fill="#1c2738" stroke="#53b8e8" stroke-width="2" />
        <circle cx="50" cy="40" r="16" fill="#ffffff" fill-opacity="0.9" />
        <polygon points="46,32 60,40 46,48" fill="#257ea8" />
      </svg>
    `;
    return svg;
  }
  function createMediaArtwork(card) {
    return createMediaThumb(card);
  }
  document.addEventListener("DOMContentLoaded", () => {
    const guideTextEl = document.getElementById("museum-guide-text");
    const guideWriter =
      window.PukapukaCommon && guideTextEl
        ? window.PukapukaCommon.createTypewriter(guideTextEl, 40)
        : null;
    if (guideWriter) {
      guideWriter.play(GUIDE_LINE);
    } else if (guideTextEl) {
      guideTextEl.textContent = GUIDE_LINE;
    }
    const stage = document.getElementById("works-stage");
    const titleEl = document.getElementById("works-summary-title");
    const navKickerEl = document.getElementById("room-nav-kicker");
    const rootEl = document.getElementById("genre-world-root");
    const rooms = document.querySelectorAll("[data-room-target]");
    let activeRoomKey = null;
    let currentSpreadIndex = 0;
    let activeMedia = null;
    const clapperOverlay = document.getElementById("clapper-overlay");
    const clapperboard = document.getElementById("clapperboard");
    const clapperStick = document.getElementById("clapper-stick");
    const clapperSceneTitle = document.getElementById("clapper-scene-title");
    const bangBadge = document.getElementById("clapper-bang-badge");
    const mangaModal = document.getElementById("manga-book-modal");
    const mangaCategoryEl = document.getElementById("manga-modal-category");
    const mangaTitleEl = document.getElementById("manga-modal-title");
    const mangaLeftArtEl = document.getElementById("manga-page-left-art");
    const mangaLeftTextEl = document.getElementById("manga-page-left-text");
    const mangaLeftNumEl = document.getElementById("manga-page-left-num");
    const mangaRightArtEl = document.getElementById("manga-page-right-art");
    const mangaRightTextEl = document.getElementById("manga-page-right-text");
    const mangaRightNumEl = document.getElementById("manga-page-right-num");
    const mangaSpreadIndicator = document.getElementById("manga-spread-indicator");
    function renderMangaSpread(index) {
      const spread = MANGA_BOOK.spreads[index];
      if (!spread) return;
      currentSpreadIndex = index;
      const pageBase = index * 2 + 1;
      if (mangaLeftArtEl) mangaLeftArtEl.innerHTML = spread.left.art;
      if (mangaLeftTextEl) mangaLeftTextEl.textContent = spread.left.text;
      if (mangaLeftNumEl) mangaLeftNumEl.textContent = `P.${pageBase}`;
      if (mangaRightArtEl) mangaRightArtEl.innerHTML = spread.right.art;
      if (mangaRightTextEl) mangaRightTextEl.textContent = spread.right.text;
      if (mangaRightNumEl) mangaRightNumEl.textContent = `P.${pageBase + 1}`;
      if (mangaSpreadIndicator) {
        mangaSpreadIndicator.textContent = `${index + 1} / ${MANGA_BOOK.spreads.length} 見開き`;
      }
    }
    function openMangaModal(book) {
      if (!mangaModal) return;
      if (mangaCategoryEl) mangaCategoryEl.textContent = book.tag || MANGA_BOOK.category;
      if (mangaTitleEl) mangaTitleEl.textContent = book.title;
      renderMangaSpread(0);
      mangaModal.classList.add("is-open");
      mangaModal.setAttribute("aria-hidden", "false");
    }
    function closeMangaModal() {
      if (!mangaModal) return;
      mangaModal.classList.remove("is-open");
      mangaModal.setAttribute("aria-hidden", "true");
    }
    const closeMangaBtn = document.getElementById("close-manga-modal");
    if (closeMangaBtn) {
      closeMangaBtn.addEventListener("click", closeMangaModal);
    }
    const prevPageBtn = document.getElementById("manga-prev-page");
    if (prevPageBtn) {
      prevPageBtn.addEventListener("click", () => {
        renderMangaSpread(Math.max(0, currentSpreadIndex - 1));
      });
    }
    const nextPageBtn = document.getElementById("manga-next-page");
    if (nextPageBtn) {
      nextPageBtn.addEventListener("click", () => {
        renderMangaSpread(
          Math.min(MANGA_BOOK.spreads.length - 1, currentSpreadIndex + 1)
        );
      });
    }
    if (mangaModal) {
      mangaModal.addEventListener("click", (event) => {
        if (event.target === mangaModal) closeMangaModal();
      });
    }
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mangaModal && mangaModal.classList.contains("is-open")) {
        closeMangaModal();
      }
    });
    function renderWorks(roomKey) {
      const data = WORKS[roomKey];
      if (!data || !rootEl) return;
      activeRoomKey = roomKey;
      const world = document.createElement("section");
      world.className = `genre-world ${data.theme}-world`;
      world.setAttribute("aria-label", data.title);
      const heading = document.createElement("h3");
      heading.className = "genre-world__title";
      heading.textContent = data.title;
      const intro = document.createElement("p");
      intro.className = "genre-world__intro";
      intro.textContent = data.renderIntro;
      world.appendChild(heading);
      world.appendChild(intro);
      if (roomKey === "illust") {
        const rail = document.createElement("div");
        rail.className = "spotlight-rail";
        data.cards.forEach((card) => {
          const piece = document.createElement("article");
          piece.className = "spotlight-rail__piece";
          const art = document.createElement("div");
          art.className = "spotlight-rail__art";
          art.innerHTML = createCardArtwork(card);
          const name = document.createElement("h4");
          name.className = "spotlight-rail__name";
          name.textContent = card.title;
          const desc = document.createElement("p");
          desc.className = "spotlight-rail__desc";
          desc.textContent = card.desc;
          piece.appendChild(art);
          piece.appendChild(name);
          piece.appendChild(desc);
          rail.appendChild(piece);
        });
        world.appendChild(rail);
      } else if (roomKey === "3d") {
        const row = document.createElement("div");
        row.className = "model-pedestal-row";
        data.cards.forEach((card) => {
          const piece = document.createElement("article");
          piece.className = "model-pedestal";
          const art = document.createElement("div");
          art.className = "model-pedestal__art";
          art.innerHTML = createCardArtwork(card);
          const name = document.createElement("h4");
          name.className = "model-pedestal__name";
          name.textContent = card.title;
          const desc = document.createElement("p");
          desc.className = "model-pedestal__desc";
          desc.textContent = card.desc;
          const hint = document.createElement("p");
          hint.className = "model-pedestal__hint";
          hint.textContent = "ドラッグで回転（プレースホルダー）";
          piece.appendChild(art);
          piece.appendChild(name);
          piece.appendChild(desc);
          piece.appendChild(hint);
          row.appendChild(piece);
        });
        world.appendChild(row);
        const viewerFrame = document.createElement("div");
        viewerFrame.className = "model-viewer-frame";
        const canvasWrap = document.createElement("div");
        canvasWrap.className = "model-viewer-frame__canvas-wrap";
        canvasWrap.id = "model-viewer-canvas-wrap";
        const label = document.createElement("p");
        label.className = "model-viewer-frame__label";
        label.textContent = "3Dモデルビューア（プレースホルダー）";
        const caption = document.createElement("p");
        caption.className = "model-viewer-frame__caption";
        caption.textContent = "Three.jsで3Dモデルを360度回転させながら眺める展示です。";
        const hint = document.createElement("p");
        hint.className = "model-viewer-frame__hint";
        hint.textContent = "※ Three.jsの読み込みと3Dモデルの配置は、モデルが用意できたら差し替えてください。";
        viewerFrame.appendChild(canvasWrap);
        viewerFrame.appendChild(label);
        viewerFrame.appendChild(caption);
        viewerFrame.appendChild(hint);
        world.appendChild(viewerFrame);
        initThreeViewer(canvasWrap);
      } else if (roomKey === "manga") {
        const shelf = document.createElement("div");
        shelf.className = "manga-shelf";
        data.cards.forEach((card) => {
          const book = document.createElement("button");
          book.type = "button";
          book.className = "manga-shelf__book";
          book.style.setProperty("--book-cover", card.colors[0]);
          book.style.setProperty("--book-spine", card.colors[1]);
          const cover = document.createElement("div");
          cover.className = "manga-shelf__cover";
          const category = document.createElement("span");
          category.className = "manga-shelf__category";
          category.textContent = card.tag;
          const coverTitle = document.createElement("h4");
          coverTitle.className = "manga-shelf__cover-title";
          coverTitle.textContent = card.title;
          const coverArt = document.createElement("div");
          coverArt.className = "manga-shelf__cover-art";
          coverArt.textContent = "表紙（仮）";
          const meta = document.createElement("p");
          meta.className = "manga-shelf__meta";
          meta.innerHTML = `<strong>${card.title}</strong>${card.desc}`;
          cover.appendChild(category);
          cover.appendChild(coverTitle);
          cover.appendChild(coverArt);
          book.appendChild(cover);
          book.appendChild(meta);
          book.addEventListener("click", () => {
            openMangaModal(card);
          });
          shelf.appendChild(book);
        });
        world.appendChild(shelf);
      } else if (roomKey === "media") {
        const screen = document.createElement("div");
        screen.className = "theater-screen";
        const light = document.createElement("div");
        light.className = "theater-screen__light";
        const screenTitle = document.createElement("h3");
        screenTitle.className = "theater-screen__title";
        screenTitle.textContent = "上映中の作品：お仕事紹介動画（仮）";
        screen.appendChild(light);
        screen.appendChild(screenTitle);
        world.appendChild(screen);
        const seats = document.createElement("div");
        seats.className = "theater-seats";
        for (let i = 0; i < 18; i += 1) {
          const seat = document.createElement("div");
          seat.className = "theater-seat";
          if (i % 6 === 2 || i % 6 === 3) {
            seat.classList.add("theater-seat--aisle");
          }
          seats.appendChild(seat);
        }
        world.appendChild(seats);
        const mediaRow = document.createElement("div");
        mediaRow.className = "media-row";
        data.cards.forEach((card) => {
          const mediaCard = document.createElement("article");
          mediaCard.className = "media-card";
          const thumb = document.createElement("div");
          thumb.className = "media-card__thumb";
          thumb.innerHTML = createMediaArtwork(card);
          const playBadge = document.createElement("span");
          playBadge.className = "media-card__play";
          playBadge.textContent = "▶ 再生（仮）";
          thumb.appendChild(playBadge);
          const title = document.createElement("h4");
          title.className = "media-card__title";
          title.textContent = card.title;
          const meta = document.createElement("p");
          meta.className = "media-card__meta";
          meta.textContent = `${card.tag} / ${card.desc}`;
          const playBtn = document.createElement("button");
          playBtn.type = "button";
          playBtn.className = "tactile-btn tactile-btn--coral tactile-btn--sm";
          playBtn.textContent = "カチンコを鳴らして上映";
          playBtn.addEventListener("click", () => {
            playClapper(card.title);
          });
          mediaCard.appendChild(thumb);
          mediaCard.appendChild(title);
          mediaCard.appendChild(meta);
          mediaCard.appendChild(playBtn);
          mediaRow.appendChild(mediaCard);
        });
        world.appendChild(mediaRow);
      }
      rootEl.innerHTML = "";
      rootEl.appendChild(world);
      if (stage) {
        stage.classList.remove("is-hidden");
      }
      if (titleEl) {
        titleEl.textContent = data.title;
      }
      if (navKickerEl) {
        navKickerEl.textContent = `1階 美術館 / ${data.nav}の部屋`;
      }
      const mapSection = document.getElementById("museum-floor-map");
      if (mapSection) {
        mapSection.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
      }
      if (stage) {
        stage.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
      }
    }
    function playClapper(mediaTitle) {
      if (!clapperOverlay || !clapperboard) return;
      activeMedia = mediaTitle;
      if (clapperSceneTitle) {
        clapperSceneTitle.textContent = mediaTitle;
      }
      clapperOverlay.classList.add("is-open");
      clapperOverlay.setAttribute("aria-hidden", "false");
      if (clapperboard) {
        clapperboard.classList.remove("is-clapped");
      }
      if (bangBadge) {
        bangBadge.classList.remove("is-visible");
      }
      window.setTimeout(() => {
        if (clapperboard) {
          clapperboard.classList.add("is-clapped");
        }
        if (bangBadge) {
          bangBadge.classList.add("is-visible");
        }
      }, 460);
      window.setTimeout(() => {
        if (clapperOverlay) {
          clapperOverlay.classList.remove("is-open");
          clapperOverlay.setAttribute("aria-hidden", "true");
        }
      }, 1700);
    }
    function initThreeViewer(canvasWrap) {
      if (!canvasWrap) return;
      if (!window.THREE) {
        const notice = document.createElement("p");
        notice.className = "model-viewer-frame__hint";
        notice.textContent = "Three.jsの読み込みに失敗しました。3Dモデルはプレースホルダー表示です。";
        canvasWrap.appendChild(notice);
        return;
      }
      try {
        const scene = new window.THREE.Scene();
        scene.background = new window.THREE.Color(0xeaf6ff);
        const camera = new window.THREE.PerspectiveCamera(45, 1, 0.1, 100);
        camera.position.set(0, 1.8, 5);
        const renderer = new window.THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(canvasWrap.clientWidth, canvasWrap.clientHeight);
        renderer.setPixelRatio(window.devicePixelRatio || 1);
        canvasWrap.appendChild(renderer.domElement);
        const light = new window.THREE.AmbientLight(0xffffff, 0.9);
        scene.add(light);
        const directional = new window.THREE.DirectionalLight(0xffffff, 1.1);
        directional.position.set(4, 6, 4);
        scene.add(directional);
        const group = new window.THREE.Group();
        const sphere = new window.THREE.Mesh(
          new window.THREE.SphereGeometry(0.7, 32, 32),
          new window.THREE.MeshStandardMaterial({ color: 0x8fd8f7, roughness: 0.4 })
        );
        sphere.position.set(-1.1, 0.2, 0);
        const box = new window.THREE.Mesh(
          new window.THREE.BoxGeometry(1.1, 1.1, 1.1),
          new window.THREE.MeshStandardMaterial({ color: 0xff9a7b, roughness: 0.55 })
        );
        box.position.set(0.8, 0.1, 0.2);
        const torus = new window.THREE.Mesh(
          new window.THREE.TorusGeometry(0.5, 0.16, 16, 48),
          new window.THREE.MeshStandardMaterial({ color: 0x9fe6d4, roughness: 0.45 })
        );
        torus.position.set(0, -0.7, -0.4);
        torus.rotation.x = Math.PI / 2.6;
        group.add(sphere);
        group.add(box);
        group.add(torus);
        scene.add(group);
        const ground = new window.THREE.Mesh(
          new window.THREE.CircleGeometry(2.6, 48),
          new window.THREE.MeshStandardMaterial({ color: 0xd9f1fc, roughness: 0.85 })
        );
        ground.rotation.x = -Math.PI / 2;
        ground.position.y = -1.25;
        scene.add(ground);
        const resize = () => {
          const width = canvasWrap.clientWidth || 1;
          const height = canvasWrap.clientHeight || 1;
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height);
        };
        window.addEventListener("resize", resize);
        const animate = () => {
          group.rotation.y += 0.006;
          renderer.render(scene, camera);
          window.requestAnimationFrame(animate);
        };
        animate();
      } catch (error) {
        const notice = document.createElement("p");
        notice.className = "model-viewer-frame__hint";
        notice.textContent = "3Dモデルの描画に失敗しました。プレースホルダー表示です。";
        canvasWrap.appendChild(notice);
      }
    }
    rooms.forEach((room) => {
      room.addEventListener("click", () => {
        renderWorks(room.dataset.roomTarget);
      });
      room.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          renderWorks(room.dataset.roomTarget);
        }
      });
    });
  });
})();
