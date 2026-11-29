import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarsePointer = matchMedia('(pointer: coarse)').matches;
const lowPower = matchMedia('(prefers-reduced-data: reduce)').matches;

const _up = new THREE.Vector3(0, 1, 0);
const _fwd = new THREE.Vector3(0, 0, 1);
const _dir = new THREE.Vector3();
const _dummy = new THREE.Object3D();
const _quat = new THREE.Quaternion();

function tier() {
  const w = innerWidth;
  if (w < 480) return 'phone';
  if (w < 900) return 'tablet';
  return 'desktop';
}

function makeDragonMaterials() {
  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: 0x9b5cff,
    metalness: 0.35,
    roughness: 0.28,
    emissive: 0x5a22c8,
    emissiveIntensity: 0.72,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
    sheen: 1,
    sheenColor: 0xffd466,
    sheenRoughness: 0.25,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xffe066,
    metalness: 0.88,
    roughness: 0.14,
    emissive: 0xffb020,
    emissiveIntensity: 0.78,
  });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xfff4cc });
  const pupilMat = new THREE.MeshBasicMaterial({ color: 0x0a0612 });
  const whiskerMat = new THREE.MeshBasicMaterial({
    color: 0xffe9a8,
    transparent: true,
    opacity: 0.85,
  });
  return { bodyMat, goldMat, eyeMat, pupilMat, whiskerMat };
}

function initElegantSPath(count, span) {
  const pts = [];
  for (let i = 0; i < count; i++) {
    const u = i / (count - 1);
    const eased = u * u * (3 - 2 * u);
    const x =
      Math.sin(u * Math.PI * 1.65) * span * 0.32 * (0.7 + 0.3 * (1 - u)) +
      Math.sin(u * Math.PI * 3.2 + 0.6) * span * 0.05;
    const y =
      Math.cos(u * Math.PI * 1.1 + 0.35) * span * 0.1 * (1 - u * 0.5) -
      u * span * 0.04;
    const z = -u * span * 0.46;
    pts.push(new THREE.Vector3(x, y, z));
  }
  return pts;
}

function constrainChain(positions, linkLen) {
  for (let i = 1; i < positions.length; i++) {
    const a = positions[i - 1];
    const b = positions[i];
    _dir.subVectors(b, a);
    const dist = _dir.length();
    if (dist < 1e-6) continue;
    _dir.divideScalar(dist);
    b.copy(a).addScaledVector(_dir, linkLen);
  }
}

function createSerpentDragon(level) {
  const t = level;
  const mats = makeDragonMaterials();
  const root = new THREE.Group();

  const count = t === 'phone' ? 17 : t === 'tablet' ? 20 : 23;
  const linkLen = t === 'phone' ? 0.3 : t === 'tablet' ? 0.32 : 0.34;
  const span = t === 'phone' ? 2.75 : t === 'tablet' ? 3.1 : 3.45;

  const positions = initElegantSPath(count, span);

  const bodyGeo = new THREE.SphereGeometry(1, t === 'phone' ? 12 : 16, t === 'phone' ? 10 : 14);
  const bodyMesh = new THREE.InstancedMesh(bodyGeo, mats.bodyMat, count);
  bodyMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

  const scaleGeo = new THREE.OctahedronGeometry(1, 0);
  const scaleInstances = Math.floor(count * 1.4);
  const scales = new THREE.InstancedMesh(scaleGeo, mats.goldMat, scaleInstances);

  const maneGroup = new THREE.Group();
  const maneCount = t === 'phone' ? 9 : 14;
  const maneMeshes = [];
  for (let i = 0; i < maneCount; i++) {
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(0.06, 0.32, 5),
      mats.goldMat
    );
    maneGroup.add(cone);
    maneMeshes.push(cone);
  }

  const head = new THREE.Group();
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.38, 18, 16), mats.bodyMat);
  skull.scale.set(1.05, 0.9, 1.45);
  head.add(skull);

  const snoutUpper = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.38, 6, 10), mats.bodyMat);
  snoutUpper.rotation.x = Math.PI / 2;
  snoutUpper.position.set(0, -0.02, 0.38);
  head.add(snoutUpper);

  const snoutLower = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.28, 5, 8), mats.bodyMat);
  snoutLower.rotation.x = Math.PI / 2;
  snoutLower.position.set(0, -0.14, 0.32);
  head.add(snoutLower);

  for (const side of [-1, 1]) {
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.42, 7), mats.goldMat);
    horn.position.set(side * 0.18, 0.26, -0.02);
    horn.rotation.z = side * 0.4;
    head.add(horn);

    const eyeWhite = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), mats.eyeMat);
    eyeWhite.position.set(side * 0.2, 0.06, 0.2);
    head.add(eyeWhite);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), mats.pupilMat);
    pupil.position.set(side * 0.2, 0.06, 0.27);
    head.add(pupil);

    for (let w = 0; w < 3; w++) {
      const whisker = new THREE.Mesh(
        new THREE.CylinderGeometry(0.004, 0.001, 0.55 + w * 0.12, 4),
        mats.whiskerMat
      );
      whisker.rotation.z = side * (0.85 + w * 0.18);
      whisker.rotation.x = 0.25 + w * 0.08;
      whisker.position.set(side * 0.12, -0.04 - w * 0.03, 0.38 + w * 0.05);
      head.add(whisker);
    }
  }

  for (let i = 0; i < 7; i++) {
    const crest = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.22, 5), mats.goldMat);
    crest.position.set(0, 0.2 + i * 0.04, -0.15 - i * 0.09);
    head.add(crest);
  }

  head.scale.setScalar(1.32);
  root.add(bodyMesh, scales, maneGroup, head);

  const legPairs = [
    { u: 0.16, s: -1 },
    { u: 0.2, s: 1 },
    { u: 0.34, s: -1 },
    { u: 0.38, s: 1 },
  ];
  const legs = legPairs.map((pair) => {
    const leg = new THREE.Group();
    const upper = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.075, 0.2, 6, 10),
      mats.goldMat
    );
    upper.position.y = -0.14;
    leg.add(upper);
    const lower = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.062, 0.16, 5, 8),
      mats.bodyMat
    );
    lower.position.y = -0.36;
    leg.add(lower);
    const paw = new THREE.Group();
    paw.position.y = -0.52;
    for (let c = -1; c <= 1; c++) {
      const toe = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.16, 5), mats.goldMat);
      toe.position.set(c * 0.075, -0.06, 0.05);
      toe.rotation.x = Math.PI * 0.88;
      paw.add(toe);
    }
    leg.add(paw);
    root.add(leg);
    return { leg, u: pair.u, s: pair.s };
  });

  const scaleFactor = t === 'phone' ? 0.58 : t === 'tablet' ? 0.68 : 0.78;
  root.scale.setScalar(scaleFactor);

  function radiusAt(u) {
    const neck = u < 0.12 ? 1.28 - u * 1.2 : 1;
    const belly = 0.44 * Math.pow(1 - u, 0.48) + 0.045;
    const tail = u > 0.72 ? Math.max(0.018, 1 - (u - 0.72) / 0.28) : 1;
    return belly * neck * tail;
  }

  const _worldUp = new THREE.Vector3(0, 1, 0);
  const _right = new THREE.Vector3();
  const _down = new THREE.Vector3();
  const _tangent = new THREE.Vector3();

  function updatePose(time) {
    const n = positions.length;

    for (let i = 0; i < n; i++) {
      const u = i / (n - 1);
      const r = radiusAt(u);

      _dummy.position.copy(positions[i]);
      if (i < n - 1) {
        _dir.subVectors(positions[i + 1], positions[i]).normalize();
        _quat.setFromUnitVectors(_fwd, _dir);
        _dummy.quaternion.copy(_quat);
      } else if (i > 0) {
        _dir.subVectors(positions[i], positions[i - 1]).normalize();
        _quat.setFromUnitVectors(_fwd, _dir);
        _dummy.quaternion.copy(_quat);
      }
      const squash = 1.15 + Math.sin(u * Math.PI) * 0.08;
      _dummy.scale.set(r * 1.02, r * 0.88, r * squash);
      _dummy.updateMatrix();
      bodyMesh.setMatrixAt(i, _dummy.matrix);
    }
    bodyMesh.instanceMatrix.needsUpdate = true;

    let si = 0;
    for (let i = 0; i < n; i += 1) {
      const u = i / (n - 1);
      if (u < 0.04) continue;
      const r = radiusAt(u) * 1.05;
      _dummy.position.copy(positions[i]);
      _dummy.position.y += r * 0.55;
      if (i < n - 1) {
        _dir.subVectors(positions[i + 1], positions[i]).normalize();
        _quat.setFromUnitVectors(_up, _dir);
        _dummy.quaternion.copy(_quat);
      }
      const s = r * 0.22;
      _dummy.scale.set(s, s * 1.3, s);
      _dummy.rotation.z += (i % 2) * 0.55;
      _dummy.updateMatrix();
      if (si < scaleInstances) scales.setMatrixAt(si++, _dummy.matrix);
    }
  for (let j = si; j < scaleInstances; j++) {
      _dummy.scale.setScalar(0);
      _dummy.updateMatrix();
      scales.setMatrixAt(j, _dummy.matrix);
    }
    scales.instanceMatrix.needsUpdate = true;

    for (let i = 0; i < maneCount; i++) {
      const idx = 2 + Math.floor((i / maneCount) * (n - 6));
      const u = idx / (n - 1);
      const mesh = maneMeshes[i];
      mesh.position.copy(positions[idx]);
      mesh.position.y += radiusAt(u) * 0.62;
      if (idx < n - 1) {
        _dir.subVectors(positions[idx + 1], positions[idx]).normalize();
        mesh.quaternion.setFromUnitVectors(_up, _dir);
      }
      const wave = Math.sin(time * 2.2 - i * 0.35) * 0.12;
      mesh.rotation.x += wave;
      mesh.scale.setScalar(0.85 + (1 - u) * 0.4);
    }

    head.position.copy(positions[0]);
    if (n > 2) {
      _dir.subVectors(positions[0], positions[2]).normalize();
      head.quaternion.setFromUnitVectors(_fwd, _dir);
    }
    head.rotation.z += Math.sin(time * 1.4) * 0.03;

    legs.forEach(({ leg, u, s }) => {
      const link = Math.min(n - 1, Math.max(1, Math.floor(u * (n - 1))));
      const pu = link / (n - 1);
      const r = radiusAt(pu);
      _tangent.subVectors(
        positions[Math.min(link + 1, n - 1)],
        positions[Math.max(link - 1, 0)]
      ).normalize();
      _right.crossVectors(_tangent, _worldUp);
      if (_right.lengthSq() < 0.01) _right.set(1, 0, 0);
      _right.normalize();
      _down.crossVectors(_right, _tangent).normalize();

      leg.position.copy(positions[link]);
      leg.position.addScaledVector(_right, s * (r * 1.05 + 0.12));
      leg.position.addScaledVector(_down, -(r * 0.35 + 0.08));

      _quat.setFromUnitVectors(_up, _down.clone().negate());
      leg.quaternion.copy(_quat);
      leg.rotation.y += s * 0.15;
    });
  }

  return {
    root,
    positions,
    linkLen,
    updatePose,
  };
}

export function initWebGL(canvas) {
  if (!canvas || reduceMotion) return () => {};

  const t = tier();
  const particleCount = t === 'phone' ? 100 : t === 'tablet' ? 200 : 320;
  const maxDpr = t === 'phone' ? 1.25 : t === 'tablet' ? 1.5 : 2;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, innerWidth / innerHeight, 0.1, 120);
  camera.position.set(0, 0.15, 12.5);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: t !== 'phone',
    powerPreference: lowPower ? 'low-power' : 'high-performance',
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, maxDpr));
  renderer.setSize(innerWidth, innerHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;

  const serpent = createSerpentDragon(t);
  scene.add(serpent.root);

  const gold = 0xe8b84a;
  const particles = new THREE.Points(
    new THREE.BufferGeometry().setFromPoints(
      Array.from({ length: particleCount }, () => {
        const r = 3 + Math.random() * 5;
        const ang = Math.random() * Math.PI * 2;
        const p = Math.acos(2 * Math.random() - 1);
        return new THREE.Vector3(
          r * Math.sin(p) * Math.cos(ang),
          r * Math.sin(p) * Math.sin(ang),
          r * Math.cos(p) - 3
        );
      })
    ),
    new THREE.PointsMaterial({
      color: gold,
      size: t === 'phone' ? 0.034 : 0.028,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  scene.add(particles);

  scene.add(new THREE.AmbientLight(0xfff5e6, 0.62));
  const key = new THREE.DirectionalLight(0xffeebb, 1.55);
  key.position.set(4, 6, 8);
  scene.add(key);
  const fill = new THREE.PointLight(0xffc040, 1.4, 28);
  fill.position.set(2, -3, 6);
  scene.add(fill);
  const rim = new THREE.PointLight(0xb58cff, 3.2, 36);
  rim.position.set(-5, 2, 5);
  scene.add(rim);

  const target = new THREE.Vector3(0, 0, 0);
  const spreadX = t === 'phone' ? 5.8 : t === 'tablet' ? 6.8 : 7.8;
  const spreadY = t === 'phone' ? 4 : t === 'tablet' ? 4.8 : 5.4;

  const setPointer = (clientX, clientY) => {
    const nx = clientX / innerWidth - 0.5;
    const ny = clientY / innerHeight - 0.5;
    target.set(nx * spreadX * 2, -ny * spreadY * 2, 0);
  };

  setPointer(innerWidth / 2, innerHeight / 2);
  serpent.positions[0].copy(target);

  const onPointer = (e) => setPointer(e.clientX, e.clientY);
  addEventListener('pointermove', onPointer, { passive: true });
  addEventListener('pointerdown', (e) => setPointer(e.clientX, e.clientY), { passive: true });
  addEventListener('touchmove', (e) => {
    const touch = e.touches[0];
    if (touch) setPointer(touch.clientX, touch.clientY);
  }, { passive: true });
  addEventListener('touchstart', (e) => {
    const touch = e.touches[0];
    if (touch) setPointer(touch.clientX, touch.clientY);
  }, { passive: true });

  const resize = () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(devicePixelRatio, maxDpr));
    renderer.setSize(innerWidth, innerHeight, false);
  };
  addEventListener('resize', resize, { passive: true });

  let running = true;
  const onVis = () => { running = !document.hidden; };
  document.addEventListener('visibilitychange', onVis);

  const headEase = coarsePointer ? 0.13 : 0.1;
  const { positions, linkLen } = serpent;
  let raf = 0;

  const tick = (time) => {
    raf = requestAnimationFrame(tick);
    if (!running) return;
    const tSec = time * 0.001;

    positions[0].lerp(target, headEase);

    for (let i = 1; i < positions.length; i++) {
      const u = i / (positions.length - 1);
      const idle =
        Math.sin(tSec * 1.45 - u * 5.8) * 0.014 * (1 - u) +
        Math.cos(tSec * 1.1 - u * 4.2) * 0.01 * (1 - u);
      positions[i].x += idle;
      positions[i].y += idle * 0.65;
    }

    constrainChain(positions, linkLen);

    for (let k = 0; k < 2; k++) constrainChain(positions, linkLen);

    serpent.updatePose(tSec);

    particles.rotation.y = tSec * 0.025;
    particles.position.lerp(positions[0], 0.018);

    renderer.render(scene, camera);
  };
  raf = requestAnimationFrame(tick);
  serpent.updatePose(0);

  return () => {
    cancelAnimationFrame(raf);
    removeEventListener('pointermove', onPointer);
    removeEventListener('resize', resize);
    document.removeEventListener('visibilitychange', onVis);
    renderer.dispose();
  };
}

export function initCursorGlow() {
  if (reduceMotion) return;

  const glow = document.createElement('div');
  glow.className = 'cursor-glow';
  glow.setAttribute('aria-hidden', 'true');
  document.body.append(glow);

  let x = innerWidth / 2;
  let y = innerHeight / 3;
  let cx = x;
  let cy = y;
  let active = false;

  const move = (clientX, clientY) => {
    x = clientX;
    y = clientY;
    active = true;
    glow.classList.add('is-active');
  };

  addEventListener('pointermove', (e) => move(e.clientX, e.clientY), { passive: true });
  addEventListener('touchstart', (e) => {
    const touch = e.touches[0];
    if (touch) move(touch.clientX, touch.clientY);
  }, { passive: true });
  addEventListener('touchmove', (e) => {
    const touch = e.touches[0];
    if (touch) move(touch.clientX, touch.clientY);
  }, { passive: true });
  addEventListener('touchend', () => {
    active = false;
    glow.classList.remove('is-active');
  }, { passive: true });

  const loop = () => {
    const ease = coarsePointer ? 0.22 : 0.14;
    cx += (x - cx) * ease;
    cy += (y - cy) * ease;
    const scale = active ? 1 : coarsePointer ? 0.85 : 0.6;
    const size = coarsePointer ? 220 : 280;
    glow.style.width = `${size}px`;
    glow.style.height = `${size}px`;
    glow.style.margin = `${-size / 2}px 0 0 ${-size / 2}px`;
    glow.style.transform = `translate(${cx}px, ${cy}px) scale(${scale})`;
    requestAnimationFrame(loop);
  };
  loop();
}

export function initMagneticButtons() {
  if (reduceMotion) return;

  const strength = coarsePointer ? 0.05 : 0.08;

  document.querySelectorAll('.btn, .stat, .card[data-tilt]').forEach((el) => {
    const setOffset = (clientX, clientY) => {
      const r = el.getBoundingClientRect();
      const dx = clientX - (r.left + r.width / 2);
      const dy = clientY - (r.top + r.height / 2);
      if (Math.abs(dx) < r.width * 0.8 && Math.abs(dy) < r.height * 0.8) {
        el.style.setProperty('--mx', `${dx * strength}px`);
        el.style.setProperty('--my', `${dy * strength}px`);
      }
    };
    el.addEventListener('pointermove', (e) => setOffset(e.clientX, e.clientY));
    el.addEventListener('touchmove', (e) => {
      const touch = e.touches[0];
      if (touch) setOffset(touch.clientX, touch.clientY);
    }, { passive: true });
    el.addEventListener('pointerleave', reset);
    el.addEventListener('touchend', reset);
    function reset() {
      el.style.setProperty('--mx', '0px');
      el.style.setProperty('--my', '0px');
    }
  });
}

export function initHeroParallax() {
  if (reduceMotion) return;
  const hero = document.querySelector('.hero__content');
  const img = document.querySelector('.hero__image');
  if (!hero && !img) return;

  const factor = coarsePointer ? 0.1 : 0.18;

  const onScroll = () => {
    const y = scrollY * factor;
    if (hero) hero.style.transform = `translateY(${y * 0.35}px)`;
    if (img) img.style.transform = `scale(${coarsePointer ? 1.05 : 1.08}) translateY(${y * 0.12}px)`;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

export { coarsePointer, reduceMotion };
