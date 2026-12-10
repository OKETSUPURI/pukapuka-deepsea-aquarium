/* ============================================================
   3Dの部屋（model.html）
   1. 縦スクロールに連動して、展示台が横へ流れる回廊
   2. 3Dビューア：球・立方体・円環の立体物がゆっくり回転する
      （Three.js。ドラッグで回転できるプレースホルダー）
   ============================================================ */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ---- 1. スクロール連動の横移動 ----
    var section = document.getElementById("model-scroll-section");
    var track = document.getElementById("model-track");

    function updateTrack() {
      if (!section || !track) {
        return;
      }
      var rect = section.getBoundingClientRect();
      var total = section.offsetHeight - window.innerHeight;
      if (total <= 0) {
        track.style.transform = "translateX(0px)";
        return;
      }
      var progress = Math.min(1, Math.max(0, -rect.top / total));
      var maxShift = Math.max(0, track.scrollWidth - window.innerWidth);
      track.style.transform = "translateX(" + -progress * maxShift + "px)";
    }

    if (!prefersReducedMotion && section && track) {
      var ticking = false;
      var requestUpdate = function () {
        if (ticking) {
          return;
        }
        ticking = true;
        window.requestAnimationFrame(function () {
          ticking = false;
          updateTrack();
        });
      };
      window.addEventListener("scroll", requestUpdate, { passive: true });
      window.addEventListener("resize", requestUpdate);
      updateTrack();
    } else {
      updateTrack();
    }

    // ---- 2. 3Dビューア ----
    var canvasWrap = document.getElementById("model-viewer-canvas-wrap");
    if (!canvasWrap || typeof THREE === "undefined") {
      return;
    }
    initThreeViewer(canvasWrap);
  });

  function initThreeViewer(canvasWrap) {
    var canvas = document.createElement("canvas");
    canvas.setAttribute("aria-label", "3Dビューア：球・立方体・円環の立体物");
    canvasWrap.appendChild(canvas);

    var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    var scene = new THREE.Scene();
    scene.background = new THREE.Color(0xeaf6ff);
    var camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 1.2, 6);

    var ambient = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambient);
    var keyLight = new THREE.DirectionalLight(0xfff6d8, 1.2);
    keyLight.position.set(2, 4, 3);
    keyLight.castShadow = true;
    scene.add(keyLight);

    var group = new THREE.Group();
    var sphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.7, 48, 32),
      new THREE.MeshStandardMaterial({ color: 0x8fd8f7, roughness: 0.45, metalness: 0.05 })
    );
    sphere.position.set(-1.1, 0.2, 0);
    sphere.castShadow = true;
    group.add(sphere);

    var box = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.9, 0.9),
      new THREE.MeshStandardMaterial({ color: 0xff9a7b, roughness: 0.5, metalness: 0.05 })
    );
    box.position.set(0.8, 0.1, 0.2);
    box.rotation.y = 0.5;
    box.castShadow = true;
    group.add(box);

    var torus = new THREE.Mesh(
      new THREE.TorusGeometry(0.55, 0.22, 24, 48),
      new THREE.MeshStandardMaterial({ color: 0x9fe6d4, roughness: 0.4, metalness: 0.05 })
    );
    torus.position.set(0, -0.7, -0.4);
    torus.rotation.x = Math.PI / 2.6;
    torus.castShadow = true;
    group.add(torus);
    scene.add(group);

    var ground = new THREE.Mesh(
      new THREE.CircleGeometry(2.4, 48),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 0 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -1.1;
    ground.receiveShadow = true;
    scene.add(ground);

    var autoRot = 0;
    var dragRotY = 0;
    var dragRotX = 0;
    var isDown = false;
    var lastX = 0;
    var lastY = 0;

    canvasWrap.addEventListener("pointerdown", function (event) {
      isDown = true;
      lastX = event.clientX;
      lastY = event.clientY;
      if (canvasWrap.setPointerCapture) {
        canvasWrap.setPointerCapture(event.pointerId);
      }
    });
    canvasWrap.addEventListener("pointermove", function (event) {
      if (!isDown) {
        return;
      }
      dragRotY += (event.clientX - lastX) * 0.01;
      dragRotX += (event.clientY - lastY) * 0.008;
      dragRotX = Math.max(-0.9, Math.min(0.9, dragRotX));
      lastX = event.clientX;
      lastY = event.clientY;
    });
    var endDrag = function () {
      isDown = false;
    };
    canvasWrap.addEventListener("pointerup", endDrag);
    canvasWrap.addEventListener("pointercancel", endDrag);
    canvasWrap.addEventListener("pointerleave", endDrag);

    function resize() {
      var width = canvasWrap.clientWidth || 1;
      var height = canvasWrap.clientHeight || 1;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }
    window.addEventListener("resize", resize);
    resize();

    function animate() {
      window.requestAnimationFrame(animate);
      autoRot += 0.006;
      group.rotation.y = autoRot + dragRotY;
      group.rotation.x = dragRotX;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    }
    animate();
  }
})();
