import * as THREE from 'three';

const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
const easeOutBack = t => {
  const c1 = 1.35;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

function createCurvedPageGeometry(width, height, archHeight, side) {
  const geo = new THREE.PlaneGeometry(width, height, 14, 1);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    // Normalize 0 at spine -> 1 at outer edge
    const u = side < 0 ? (width / 2 - x) / width : (x + width / 2) / width;
    const arch = Math.sin(u * Math.PI) * archHeight * (1 - u * 0.15);
    const curl = Math.pow(u, 2) * 0.05;
    pos.setZ(i, arch - curl);
  }
  geo.rotateX(-Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

function createSoftShadowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(128, 128, 16, 128, 128, 124);
  grad.addColorStop(0, 'rgba(18, 59, 102, 0.24)');
  grad.addColorStop(0.55, 'rgba(18, 59, 102, 0.09)');
  grad.addColorStop(1, 'rgba(18, 59, 102, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBadgeTexture(colorHex, accentHex, lines) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = colorHex;
  ctx.fillRect(0, 0, 128, 96);

  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 0, 128, 12);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
  for (let i = 0; i < lines; i++) {
    const w = i === 0 ? 74 : i === 1 ? 56 : 42;
    ctx.fillRect(16, 28 + i * 16, w, 6);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function mountScene(container) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
  camera.position.set(0, 3.8, 6.2);
  camera.lookAt(0, 0.15, 0);

  // Studio 3-point lighting
  const hemi = new THREE.HemisphereLight(0xf8fdff, 0x2b5a68, 2.35);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff9eb, 2.4);
  keyLight.position.set(3.2, 6.2, 4.0);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x6ee7e7, 1.15);
  rimLight.position.set(-4.0, 2.8, -3.5);
  scene.add(rimLight);

  const root = new THREE.Group();
  root.rotation.x = 0.08;
  scene.add(root);

  // Soft grounded shadow under book
  const shadowTex = createSoftShadowTexture();
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(4.8, 3.6),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = -0.34;
  root.add(shadowPlane);

  // Book assembly
  const bookGroup = new THREE.Group();
  root.add(bookGroup);

  const coverMat = new THREE.MeshStandardMaterial({ color: 0x123b66, roughness: 0.55, metalness: 0.08 });
  const spineMat = new THREE.MeshStandardMaterial({ color: 0x0d2b4c, roughness: 0.6, metalness: 0.1 });
  const pageBlockMat = new THREE.MeshStandardMaterial({ color: 0xf4ecd6, roughness: 0.85 });
  const pageSheetMat = new THREE.MeshStandardMaterial({ color: 0xfffcf2, roughness: 0.72, side: THREE.DoubleSide });
  const inkLineMat = new THREE.MeshStandardMaterial({ color: 0xc2d8dc, roughness: 0.8 });
  const tealAccentMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.45 });
  const coralAccentMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.45 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35, metalness: 0.15 });

  // Central spine
  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 2.12), spineMat);
  spine.position.set(0, -0.04, 0);
  bookGroup.add(spine);

  // Hinged left wing
  const leftWing = new THREE.Group();
  leftWing.position.set(-0.08, 0, 0);
  bookGroup.add(leftWing);

  const leftCover = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.07, 2.12), coverMat);
  leftCover.position.set(-0.78, -0.04, 0);
  leftWing.add(leftCover);

  const leftPages = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.14, 1.98), pageBlockMat);
  leftPages.position.set(-0.74, 0.06, 0);
  leftWing.add(leftPages);

  const leftArchGeo = createCurvedPageGeometry(1.42, 1.94, 0.14, -1);
  const leftArch = new THREE.Mesh(leftArchGeo, pageSheetMat);
  leftArch.position.set(-0.73, 0.135, 0);
  leftWing.add(leftArch);

  // Subtle decorative ruled lines on left page
  for (let i = 0; i < 4; i++) {
    const mat = i === 0 ? tealAccentMat : i === 1 ? coralAccentMat : inkLineMat;
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.75 - i * 0.08, 0.012, 0.055), mat);
    bar.position.set(-0.76, 0.23, -0.45 + i * 0.22);
    leftWing.add(bar);
  }

  // Hinged right wing
  const rightWing = new THREE.Group();
  rightWing.position.set(0.08, 0, 0);
  bookGroup.add(rightWing);

  const rightCover = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.07, 2.12), coverMat);
  rightCover.position.set(0.78, -0.04, 0);
  rightWing.add(rightCover);

  const rightPages = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.14, 1.98), pageBlockMat);
  rightPages.position.set(0.74, 0.06, 0);
  rightWing.add(rightPages);

  const rightArchGeo = createCurvedPageGeometry(1.42, 1.94, 0.14, 1);
  const rightArch = new THREE.Mesh(rightArchGeo, pageSheetMat);
  rightArch.position.set(0.73, 0.135, 0);
  rightWing.add(rightArch);

  // Gold header strip & lines on right page
  const rightBadge = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.014, 0.18), goldMat);
  rightBadge.position.set(0.74, 0.23, -0.46);
  rightWing.add(rightBadge);
  for (let i = 0; i < 3; i++) {
    const line = new THREE.Mesh(new THREE.BoxGeometry(0.82 - i * 0.1, 0.012, 0.05), inkLineMat);
    line.position.set(0.72, 0.23, -0.14 + i * 0.22);
    rightWing.add(line);
  }

  // Center turning page leaf (animates smoothly from right to left during intro)
  const turningPivot = new THREE.Group();
  turningPivot.position.set(0, 0.14, 0);
  bookGroup.add(turningPivot);
  const turnLeafGeo = createCurvedPageGeometry(1.38, 1.92, 0.1, 1);
  const turnLeaf = new THREE.Mesh(turnLeafGeo, pageSheetMat);
  turnLeaf.position.set(0.71, 0.02, 0);
  turningPivot.add(turnLeaf);

  // Golden ribbon bookmark draping over front spine
  const ribbon = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.02, 1.25), goldMat);
  ribbon.position.set(0.06, 0.14, 0.64);
  ribbon.rotation.x = 0.08;
  ribbon.rotation.y = 0.07;
  bookGroup.add(ribbon);

  // Four floating service emblem cards representing the 4 Ninz English programs
  const emblemSpecs = [
    { color: 0x0284c7, hex: '#0284c7', accent: '#facc15', lines: 3, target: [-1.95, 0.68, -0.78], rot: [0.18, 0.32, -0.08] }, // General English
    { color: 0x0d9488, hex: '#0d9488', accent: '#facc15', lines: 3, target: [1.98, 0.76, -0.68], rot: [0.16, -0.34, 0.09] },  // IELTS
    { color: 0xea580c, hex: '#ea580c', accent: '#ffffff', lines: 2, target: [-1.85, 0.52, 0.92], rot: [-0.1, 0.24, 0.06] },   // TOEFL
    { color: 0x7c3aed, hex: '#7c3aed', accent: '#facc15', lines: 2, target: [1.88, 0.58, 0.88], rot: [-0.12, -0.26, -0.06] }   // Mentoring
  ];

  const emblems = emblemSpecs.map(spec => {
    const tex = createBadgeTexture(spec.hex, spec.accent, spec.lines);
    const tileMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.4, metalness: 0.06 });
    const edgeMat = new THREE.MeshStandardMaterial({ color: spec.color, roughness: 0.55 });
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.07, 0.50),
      [edgeMat, edgeMat, tileMat, edgeMat, edgeMat, edgeMat]
    );
    mesh.position.set(0, 0.15, 0);
    mesh.scale.setScalar(0.01);
    root.add(mesh);
    return { mesh, spec };
  });

  // Animation & demand-driven render state
  let frame = 0;
  let visible = true;
  let introDone = false;
  let start = performance.now();

  let targetTiltX = 0;
  let targetTiltY = 0;
  let currentTiltX = 0;
  let currentTiltY = 0;

  function draw() {
    renderer.render(scene, camera);
  }

  function resize() {
    const { width, height } = container.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    draw();
  }

  function applyState(introT) {
    const e = easeOutCubic(introT);
    const pop = easeOutBack(Math.max(0, Math.min((introT - 0.18) / 0.82, 1)));

    // Book opens smoothly from slightly closed to natural open reading posture
    const openAngle = 0.72 * (1 - e) + 0.06;
    leftWing.rotation.z = -openAngle;
    rightWing.rotation.z = openAngle;

    // Center page leaf flips smoothly from right side to left side during first 80%
    const flipProgress = easeOutCubic(Math.min(introT / 0.82, 1));
    turningPivot.rotation.z = flipProgress * (Math.PI - 0.16);
    turningPivot.visible = flipProgress < 0.99;

    // Gentle whole-group poise + subtle pointer tilt
    root.rotation.y = (1 - e) * -0.42 + currentTiltY;
    root.rotation.x = 0.08 + currentTiltX;
    bookGroup.position.y = (1 - e) * -0.22;
    bookGroup.scale.setScalar(0.84 + 0.16 * e);

    shadowPlane.material.opacity = 0.55 + 0.45 * e;

    // Four service emblems glide out into poised orbital arrangement
    emblems.forEach(({ mesh, spec }, idx) => {
      const stagger = Math.max(0, Math.min((introT - idx * 0.07) / 0.78, 1));
      const p = easeOutBack(stagger);
      const scale = Math.max(0.01, easeOutCubic(stagger));
      mesh.position.set(
        spec.target[0] * p + currentTiltY * (idx % 2 === 0 ? 0.35 : -0.35),
        0.15 + (spec.target[1] - 0.15) * p,
        spec.target[2] * p
      );
      mesh.rotation.set(spec.rot[0], spec.rot[1] + currentTiltY * 0.4, spec.rot[2]);
      mesh.scale.setScalar(scale * pop > 0 ? scale : 0.01);
    });
  }

  function tick(now) {
    frame = 0;
    if (!visible || document.hidden) return;

    const introT = introDone ? 1 : Math.min((now - start) / 1250, 1);
    if (introT === 1) introDone = true;

    const dx = targetTiltX - currentTiltX;
    const dy = targetTiltY - currentTiltY;
    currentTiltX += dx * 0.14;
    currentTiltY += dy * 0.14;

    const tiltSettled = Math.abs(dx) < 0.0005 && Math.abs(dy) < 0.0005;
    if (tiltSettled) {
      currentTiltX = targetTiltX;
      currentTiltY = targetTiltY;
    }

    applyState(introT);
    draw();

    if (!introDone || !tiltSettled) {
      frame = requestAnimationFrame(tick);
    }
  }

  function scheduleTick() {
    if (!frame && visible && !document.hidden) {
      frame = requestAnimationFrame(tick);
    }
  }

  const finePointer = window.matchMedia('(pointer: fine)');
  const onPointerMove = e => {
    if (!finePointer.matches) return;
    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    targetTiltY = nx * 0.11;
    targetTiltX = ny * 0.07;
    scheduleTick();
  };

  const onPointerLeave = () => {
    targetTiltX = 0;
    targetTiltY = 0;
    scheduleTick();
  };

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    } else if (visible && (!introDone || Math.abs(targetTiltX - currentTiltX) > 0.0005 || Math.abs(targetTiltY - currentTiltY) > 0.0005)) {
      scheduleTick();
    }
  });

  const onVisibility = () => {
    if (document.hidden && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    } else if (!document.hidden && visible) {
      scheduleTick();
    }
  };

  const onLoss = e => {
    e.preventDefault();
    container.removeAttribute('data-ready');
    if (frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };

  renderer.domElement.addEventListener('webglcontextlost', onLoss);
  container.addEventListener('pointermove', onPointerMove, { passive: true });
  container.addEventListener('pointerleave', onPointerLeave, { passive: true });
  container.appendChild(renderer.domElement);
  container.dataset.ready = 'true';

  const sizing = new ResizeObserver(resize);
  sizing.observe(container);
  observer.observe(container);
  document.addEventListener('visibilitychange', onVisibility);

  resize();
  scheduleTick();

  return () => {
    if (frame) cancelAnimationFrame(frame);
    sizing.disconnect();
    observer.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
    container.removeEventListener('pointermove', onPointerMove);
    container.removeEventListener('pointerleave', onPointerLeave);
    renderer.domElement.removeEventListener('webglcontextlost', onLoss);
    scene.traverse(o => {
      o.geometry?.dispose();
      if (Array.isArray(o.material)) {
        o.material.forEach(m => { m.map?.dispose(); m.dispose(); });
      } else if (o.material) {
        o.material.map?.dispose();
        o.material.dispose();
      }
    });
    renderer.dispose();
    renderer.domElement.remove();
    container.removeAttribute('data-ready');
  };
}
