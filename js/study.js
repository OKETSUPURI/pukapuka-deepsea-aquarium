/* ============================================================
   勉強の部屋：幾何学石膏デッサン練習ツール
   Three.jsで12種類の幾何学石膏を描画する。
   形・光の当たり方・止まる時間（タイマー）を選び、
   石膏がゆっくり回転してランダムな角度で止まる。
   ドラッグで自由に回転、ホイールでズームできる。
   台座の表示ON/OFFと角度のリセットもできる。
   ============================================================ */
(function () {
  "use strict";

  // ------------------------------------------------------------
  // 1. DOM参照と定数
  // ------------------------------------------------------------
  var canvasWrap = document.getElementById("plaster-canvas-wrap");
  var plasterCanvas = document.getElementById("plaster-canvas");
  var phaseLabel = document.getElementById("phase-label");
  var currentShapeName = document.getElementById("current-shape-name");
  var currentLightName = document.getElementById("current-light-name");
  var timerRemainingEl = document.getElementById("timer-remaining");
  var toggleAutoBtn = document.getElementById("toggle-auto-btn");
  var toggleGuideBtn = document.getElementById("toggle-guide-btn");
  var togglePedestalBtn = document.getElementById("toggle-pedestal-btn");
  var resetAngleBtn = document.getElementById("reset-angle-btn");
  var shapeButtons = document.querySelectorAll("[data-shape]");
  var lightButtons = document.querySelectorAll("[data-light]");
  var durationButtons = document.querySelectorAll("[data-duration]");

  var SHAPE_LABELS = {
    cube: "立方体",
    cuboid: "直方体",
    sphere: "球",
    hemisphere: "半球",
    cylinder: "円柱",
    cone: "円錐",
    pyramid: "四角錐",
    prism: "六角柱",
    tetrahedron: "正四面体",
    octahedron: "正八面体",
    cross: "十字型",
    stairs: "階段型"
  };

  var LIGHT_NAMES = {
    top: "光：上から",
    side: "光：横から",
    bottom: "光：下から",
    backlight: "光：逆光",
    orbit: "光：ゆっくり回る",
    "random-stop": "光：止まるたびに変わる"
  };

  var STOPPED_LABEL = "停止中（「スタート」で自動回転＆タイマー開始）";

  if (!canvasWrap || !plasterCanvas) {
    return;
  }

  if (typeof THREE === "undefined") {
    if (phaseLabel) {
      phaseLabel.textContent = "3D表示の読み込みに失敗しました。";
    }
    return;
  }

  // ------------------------------------------------------------
  // 2. Three.jsシーンの構築
  // ------------------------------------------------------------
  var renderer = new THREE.WebGLRenderer({
    canvas: plasterCanvas,
    antialias: true
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  var scene = new THREE.Scene();
  scene.background = new THREE.Color(0xdcdde0);
  scene.fog = new THREE.Fog(0xdcdde0, 12, 26);

  var camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  var cameraTarget = new THREE.Vector3(0, 0.65, 0);

  // 床（台座の下、y = -0.68）
  var floor = new THREE.Mesh(
    new THREE.PlaneGeometry(36, 36),
    new THREE.MeshStandardMaterial({ color: 0xdcdde0, roughness: 1, metalness: 0 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.68;
  floor.receiveShadow = true;
  scene.add(floor);

  // 台座（2段の円柱。上面が y = 0 になる）
  var pedestalMaterial = new THREE.MeshStandardMaterial({
    color: 0xe8e9ec,
    roughness: 0.95,
    metalness: 0
  });
  var pedestalBase = new THREE.Mesh(
    new THREE.CylinderGeometry(1.85, 1.9, 0.22, 56),
    pedestalMaterial
  );
  pedestalBase.position.y = -0.57;
  pedestalBase.castShadow = true;
  pedestalBase.receiveShadow = true;
  scene.add(pedestalBase);

  var pedestalTop = new THREE.Mesh(
    new THREE.CylinderGeometry(1.66, 1.74, 0.46, 56),
    pedestalMaterial
  );
  pedestalTop.position.y = -0.23;
  pedestalTop.castShadow = true;
  pedestalTop.receiveShadow = true;
  scene.add(pedestalTop);

  // 光源
  var ambientLight = new THREE.AmbientLight(0xf3f5f8, 0.3);
  scene.add(ambientLight);

  var hemisphereLight = new THREE.HemisphereLight(0xffffff, 0x8f96a3, 0.38);
  scene.add(hemisphereLight);

  var keyLight = new THREE.DirectionalLight(0xfffdf8, 2.0);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.left = -4;
  keyLight.shadow.camera.right = 4;
  keyLight.shadow.camera.top = 4;
  keyLight.shadow.camera.bottom = -4;
  keyLight.shadow.camera.near = 0.5;
  keyLight.shadow.camera.far = 20;
  keyLight.shadow.bias = -0.0005;
  keyLight.position.set(0.6, 6.5, 1.6);
  keyLight.target.position.set(0, 1, 0);
  scene.add(keyLight);
  scene.add(keyLight.target);

  // 補助線（グリッド）— 台座上面のすぐ上に置く
  var guideGrid = new THREE.GridHelper(3.1, 10, 0x6f7c8f, 0x9aa4b2);
  guideGrid.position.y = 0.003;
  guideGrid.visible = false;
  scene.add(guideGrid);

  var edgeLineMaterial = new THREE.LineBasicMaterial({
    color: 0x6f7c8f,
    transparent: true,
    opacity: 0.9
  });

  // ------------------------------------------------------------
  // 3. 石膏モデルの構築（全12種）
  // ------------------------------------------------------------
  var plasterMaterial = new THREE.MeshStandardMaterial({
    color: 0xf5f2ea,
    roughness: 0.92,
    metalness: 0
  });

  var plasterGroup = new THREE.Group();
  scene.add(plasterGroup);

  var showGuides = false;
  var currentShapeKey = "cube";

  function addPlasterPart(geometry, x, y, z, rotX, rotY, rotZ) {
    var mesh = new THREE.Mesh(geometry, plasterMaterial);
    mesh.position.set(x || 0, y || 0, z || 0);
    mesh.rotation.set(rotX || 0, rotY || 0, rotZ || 0);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    var edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(geometry, 30),
      edgeLineMaterial
    );
    edges.visible = showGuides;
    mesh.add(edges);
    plasterGroup.add(mesh);
    return mesh;
  }

  function disposePlasterGroup() {
    while (plasterGroup.children.length > 0) {
      var child = plasterGroup.children[0];
      plasterGroup.remove(child);
      child.traverse(function (obj) {
        if (obj.geometry) {
          obj.geometry.dispose();
        }
      });
    }
  }

  function buildGeometricPlaster(shapeKey) {
    disposePlasterGroup();
    plasterGroup.rotation.y = 0;
    currentShapeKey = shapeKey;

    switch (shapeKey) {
      // 1. 立方体
      case "cube": {
        var s = 1.28;
        addPlasterPart(new THREE.BoxGeometry(s, s, s), 0, 0.64, 0);
        break;
      }
      // 2. 直方体
      case "cuboid": {
        var w = 1.7;
        var h = 0.85;
        var d = 1.05;
        addPlasterPart(new THREE.BoxGeometry(w, h, d), 0, h / 2, 0);
        break;
      }
      // 3. 球
      case "sphere": {
        var r = 0.72;
        addPlasterPart(new THREE.SphereGeometry(r, 56, 42), 0, r, 0);
        break;
      }
      // 4. 半球（ドーム型：底面が台座に接地し、滑らかな曲面と円形底面を持つ）
      case "hemisphere": {
        var dome = new THREE.SphereGeometry(0.78, 56, 28, 0, Math.PI * 2, 0, Math.PI / 2);
        addPlasterPart(dome, 0, 0.1, 0);
        var baseCap = new THREE.CylinderGeometry(0.78, 0.78, 0.1, 56);
        addPlasterPart(baseCap, 0, 0.05, 0);
        break;
      }
      // 5. 円柱
      case "cylinder": {
        addPlasterPart(new THREE.CylinderGeometry(0.62, 0.62, 1.28, 56), 0, 0.64, 0);
        break;
      }
      // 6. 円錐
      case "cone": {
        addPlasterPart(new THREE.ConeGeometry(0.76, 1.4, 56), 0, 0.7, 0);
        break;
      }
      // 7. 四角錐
      case "pyramid": {
        var pyramidGeo = new THREE.ConeGeometry(0.92, 1.3, 4);
        addPlasterPart(pyramidGeo, 0, 0.65, 0, 0, Math.PI / 4, 0);
        break;
      }
      // 8. 六角柱
      case "prism": {
        addPlasterPart(new THREE.CylinderGeometry(0.72, 0.72, 1.32, 6), 0, 0.66, 0);
        break;
      }
      // 9. 正四面体
      case "tetrahedron": {
        var tetraGeo = new THREE.TetrahedronGeometry(0.95);
        addPlasterPart(tetraGeo, 0, 0.62, 0, 0.6, 0.4, 0);
        break;
      }
      // 10. 正八面体（三角形の面が台座に水平接地する向き）
      case "octahedron": {
        var octGeo = new THREE.OctahedronGeometry(0.85);
        addPlasterPart(octGeo, 0, 0.62, 0, 0.9553, Math.PI / 4, 0);
        break;
      }
      // 11. 十字型（3方向に伸びる直方体の組み合わせ）
      case "cross": {
        addPlasterPart(new THREE.BoxGeometry(0.5, 1.5, 0.5), 0, 0.75, 0);
        addPlasterPart(new THREE.BoxGeometry(1.5, 0.5, 0.5), 0, 0.75, 0);
        addPlasterPart(new THREE.BoxGeometry(0.5, 0.5, 1.5), 0, 0.75, 0);
        break;
      }
      // 12. 階段型（3段の段差が連なる構成石膏）
      case "stairs": {
        addPlasterPart(new THREE.BoxGeometry(1.5, 0.5, 0.5), 0, 0.25, 0.5);
        addPlasterPart(new THREE.BoxGeometry(1.5, 1, 0.5), 0, 0.5, 0);
        addPlasterPart(new THREE.BoxGeometry(1.5, 1.5, 0.5), 0, 0.75, -0.5);
        break;
      }
      default: {
        var fallback = 1.28;
        addPlasterPart(new THREE.BoxGeometry(fallback, fallback, fallback), 0, 0.64, 0);
        break;
      }
    }

    if (currentShapeName) {
      currentShapeName.textContent = SHAPE_LABELS[shapeKey] || shapeKey;
    }
  }

  // ------------------------------------------------------------
  // 4. 光の当たり方
  // ------------------------------------------------------------
  var currentLightKey = "top";
  var orbitAngle = 0.6;
  var randomLightAngle = Math.PI * 0.25;
  var randomLightHeight = 3.0;

  function pickRandomLightDirection() {
    randomLightAngle = Math.random() * Math.PI * 2;
    randomLightHeight = 1.6 + Math.random() * 2.4;
  }

  function applyLightPosition(dt) {
    var pos = keyLight.position;
    switch (currentLightKey) {
      case "top":
        pos.set(0.6, 6.5, 1.6);
        break;
      case "side":
        pos.set(5.5, 2.6, 1.2);
        break;
      case "bottom":
        pos.set(1.6, 0.4, 2.4);
        break;
      case "backlight":
        pos.set(-3.2, 3.4, -4.6);
        break;
      case "orbit":
        orbitAngle += dt * 0.35;
        pos.set(Math.cos(orbitAngle) * 4.5, 3.2, Math.sin(orbitAngle) * 4.5);
        break;
      case "random-stop":
        pos.set(
          Math.cos(randomLightAngle) * 4.5,
          randomLightHeight,
          Math.sin(randomLightAngle) * 4.5
        );
        break;
      default:
        pos.set(0.6, 6.5, 1.6);
        break;
    }
    keyLight.target.position.set(0, 1, 0);
    keyLight.target.updateMatrixWorld();
  }

  // ------------------------------------------------------------
  // 5. タイマーと自動回転サイクル
  // ------------------------------------------------------------
  var stopDurationSec = 60;
  var remainingSec = stopDurationSec;
  var modePhase = "stopped";
  var rotateTimer = 0;
  var ROTATE_SECONDS = 2.2;
  var ROTATE_SPEED = 0.7;

  function formatTime(totalSeconds) {
    var safe = Math.max(0, Math.ceil(totalSeconds));
    var m = Math.floor(safe / 60);
    var s = safe % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function updateTimerUI() {
    if (timerRemainingEl) {
      timerRemainingEl.textContent = formatTime(remainingSec);
      timerRemainingEl.classList.toggle("is-urgent", modePhase === "observing" && remainingSec <= 10);
    }
  }

  function stopAutoCycle() {
    modePhase = "stopped";
    remainingSec = stopDurationSec;
    updateTimerUI();
    if (phaseLabel) {
      phaseLabel.textContent = STOPPED_LABEL;
    }
    if (toggleAutoBtn) {
      toggleAutoBtn.textContent = "スタート";
    }
  }

  function startAutoCycle() {
    modePhase = "rotating";
    rotateTimer = ROTATE_SECONDS;
    if (phaseLabel) {
      phaseLabel.textContent = "回転中…ランダムな角度で止まります";
    }
    if (toggleAutoBtn) {
      toggleAutoBtn.textContent = "ストップ";
    }
  }

  function updateAutoCycle(dt) {
    if (modePhase === "rotating") {
      plasterGroup.rotation.y += dt * ROTATE_SPEED;
      rotateTimer -= dt;
      if (rotateTimer <= 0) {
        plasterGroup.rotation.y = Math.random() * Math.PI * 2;
        modePhase = "observing";
        remainingSec = stopDurationSec;
        updateTimerUI();
        if (currentLightKey === "random-stop") {
          pickRandomLightDirection();
        }
        if (phaseLabel) {
          phaseLabel.textContent = "観察中";
        }
      }
    } else if (modePhase === "observing") {
      remainingSec -= dt;
      if (remainingSec <= 0) {
        modePhase = "rotating";
        rotateTimer = ROTATE_SECONDS;
        if (phaseLabel) {
          phaseLabel.textContent = "回転中…ランダムな角度で止まります";
        }
      }
      updateTimerUI();
    }
  }

  if (toggleAutoBtn) {
    toggleAutoBtn.addEventListener("click", function () {
      if (modePhase === "stopped") {
        startAutoCycle();
      } else {
        stopAutoCycle();
      }
    });
  }

  // ------------------------------------------------------------
  // 6. 補助線の表示切り替え
  // ------------------------------------------------------------
  if (toggleGuideBtn) {
    toggleGuideBtn.addEventListener("click", function () {
      showGuides = !showGuides;
      guideGrid.visible = showGuides;
      plasterGroup.traverse(function (obj) {
        if (obj.isLineSegments) {
          obj.visible = showGuides;
        }
      });
      toggleGuideBtn.setAttribute("aria-pressed", String(showGuides));
      toggleGuideBtn.textContent = showGuides ? "補助線：ON" : "補助線：OFF";
    });
  }

  // ------------------------------------------------------------
  // 6b. 台座（土台）の表示切り替え
  //      OFFにすると台座が消え、石膏だけが浮いた状態で表示される。
  // ------------------------------------------------------------
  var pedestalVisible = true;

  function setPedestalVisible(visible) {
    pedestalVisible = visible;
    pedestalBase.visible = visible;
    pedestalTop.visible = visible;
    if (togglePedestalBtn) {
      togglePedestalBtn.setAttribute("aria-pressed", String(visible));
      togglePedestalBtn.textContent = visible
        ? "台座の表示：ON"
        : "台座の表示：OFF（浮遊中）";
    }
  }

  if (togglePedestalBtn) {
    togglePedestalBtn.addEventListener("click", function () {
      setPedestalVisible(!pedestalVisible);
    });
  }

  // ------------------------------------------------------------
  // 7. 減衰（ダンピング）付きポインター＆ズーム操作
  // ------------------------------------------------------------
  var targetSpherical = new THREE.Spherical(6.4, 1.12, 0.7);
  var currentSpherical = targetSpherical.clone();
  var isPointerDown = false;
  var lastPointerX = 0;
  var lastPointerY = 0;

  if (canvasWrap) {
    canvasWrap.addEventListener("pointerdown", function (event) {
      isPointerDown = true;
      lastPointerX = event.clientX;
      lastPointerY = event.clientY;
      if (canvasWrap.setPointerCapture) {
        canvasWrap.setPointerCapture(event.pointerId);
      }
    });
    canvasWrap.addEventListener("pointermove", function (event) {
      if (!isPointerDown) {
        return;
      }
      var dx = event.clientX - lastPointerX;
      var dy = event.clientY - lastPointerY;
      lastPointerX = event.clientX;
      lastPointerY = event.clientY;
      targetSpherical.theta -= dx * 0.005;
      targetSpherical.phi -= dy * 0.005;
      targetSpherical.phi = Math.max(0.15, Math.min(1.45, targetSpherical.phi));
    });
    var endPointer = function () {
      isPointerDown = false;
    };
    canvasWrap.addEventListener("pointerup", endPointer);
    canvasWrap.addEventListener("pointercancel", endPointer);
    canvasWrap.addEventListener("pointerleave", endPointer);
    canvasWrap.addEventListener(
      "wheel",
      function (event) {
        event.preventDefault();
        targetSpherical.radius *= 1 + event.deltaY * 0.001;
        targetSpherical.radius = Math.max(3.5, Math.min(10, targetSpherical.radius));
      },
      { passive: false }
    );
  }

  // ------------------------------------------------------------
  // 7b. 角度のリセット
  //      ドラッグで変えた視点（カメラの角度・距離）と石膏の向きを
  //      初期位置へ戻す。
  // ------------------------------------------------------------
  var INITIAL_CAMERA = { radius: 6.4, phi: 1.12, theta: 0.7 };

  if (resetAngleBtn) {
    resetAngleBtn.addEventListener("click", function () {
      targetSpherical.set(
        INITIAL_CAMERA.radius,
        INITIAL_CAMERA.phi,
        INITIAL_CAMERA.theta
      );
      plasterGroup.rotation.y = 0;
    });
  }

  // ------------------------------------------------------------
  // 8. 選択ピルの配線
  // ------------------------------------------------------------
  function setSelectedPill(buttons, selectedButton) {
    buttons.forEach(function (button) {
      var isSelected = button === selectedButton;
      button.classList.toggle("is-selected", isSelected);
      button.setAttribute("aria-checked", String(isSelected));
    });
  }

  shapeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var key = button.getAttribute("data-shape");
      if (!key || !SHAPE_LABELS[key]) {
        return;
      }
      setSelectedPill(shapeButtons, button);
      buildGeometricPlaster(key);
    });
  });

  lightButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var key = button.getAttribute("data-light");
      if (!key || !LIGHT_NAMES[key]) {
        return;
      }
      currentLightKey = key;
      setSelectedPill(lightButtons, button);
      if (currentLightName) {
        currentLightName.textContent = LIGHT_NAMES[key];
      }
      if (key === "random-stop") {
        pickRandomLightDirection();
      }
    });
  });

  durationButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var seconds = parseInt(button.getAttribute("data-duration"), 10);
      if (!seconds) {
        return;
      }
      stopDurationSec = seconds;
      setSelectedPill(durationButtons, button);
      if (modePhase === "stopped") {
        remainingSec = stopDurationSec;
        updateTimerUI();
      }
    });
  });

  // ------------------------------------------------------------
  // 9. リサイズとアニメーションループ
  // ------------------------------------------------------------
  function resizeRenderer() {
    var width = canvasWrap.clientWidth || 1;
    var height = canvasWrap.clientHeight || 1;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  window.addEventListener("resize", resizeRenderer);
  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(resizeRenderer).observe(canvasWrap);
  }

  buildGeometricPlaster(currentShapeKey);
  updateTimerUI();
  resizeRenderer();

  var clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    var dt = Math.min(clock.getDelta(), 0.05);
    updateAutoCycle(dt);
    applyLightPosition(dt);
    var damping = 1 - Math.exp(-8 * dt);
    currentSpherical.radius += (targetSpherical.radius - currentSpherical.radius) * damping;
    currentSpherical.phi += (targetSpherical.phi - currentSpherical.phi) * damping;
    var dTheta = targetSpherical.theta - currentSpherical.theta;
    dTheta = Math.atan2(Math.sin(dTheta), Math.cos(dTheta));
    currentSpherical.theta += dTheta * damping;
    camera.position.setFromSpherical(currentSpherical).add(cameraTarget);
    camera.lookAt(cameraTarget);
    renderer.render(scene, camera);
  }

  animate();
})();
