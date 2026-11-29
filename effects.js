import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarsePointer = matchMedia('(pointer: coarse)').matches;
const lowPower = matchMedia('(prefers-reduced-data: reduce)').matches;

function tier() {
  const w = innerWidth;
  if (w < 480) return 'phone';
  if (w < 900) return 'tablet';
  return 'desktop';
}

function makeDragonMaterials() {
  const scaleMat = new THREE.MeshPhysicalMaterial({
    color: 0x3d1f6e,
    metalness: 0.5,
    roughness: 0.38,
    emissive: 0x1a0a38,
    emissiveIntensity: 0.35,
    clearcoat: 0.85,
    clearcoatRoughness: 0.18,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf0c85a,
    metalness: 0.9,
    roughness: 0.22,
    emissive: 0x8b5a12,
    emissiveIntensity: 0.4,
  });
  const membraneMat = new THREE.MeshPhysicalMaterial({
    color: 0x7c5cff,
    metalness: 0.15,
    roughness: 0.55,
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
    emissive: 0x3d20aa,
    emissiveIntensity: 0.15,
  });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xfff2c4 });
  const pupilMat = new THREE.MeshBasicMaterial({ color: 0x0c0614 });
  return { scaleMat, goldMat, membraneMat, eyeMat, pupilMat };
}

function createProceduralDragon(level) {
  const t = level;
  const mats = makeDragonMaterials();
  const root = new THREE.Group();
  const wings = [];

  const spine = [];
  const segments = t === 'phone' ? 18 : t === 'tablet' ? 22 : 28;
  for (let i = 0; i < segments; i++) {
    const p = i / (segments - 1);
    spine.push(
      new THREE.Vector3(
        Math.sin(p * Math.PI * 2.4) * 0.42 * (1 - p * 0.45),
        Math.cos(p * Math.PI * 1.6) * 0.28 - p * 0.12,
        -p * 5.2
      )
    );
  }
  const curve = new THREE.CatmullRomCurve3(spine);
  const body = new THREE.Mesh(
    new THREE.TubeGeometry(curve, t === 'phone' ? 80 : 140, 0.26, t === 'phone' ? 10 : 16, false),
    mats.scaleMat
  );
  root.add(body);

  const scaleCount = t === 'phone' ? 24 : t === 'tablet' ? 40 : 64;
  const scaleGeo = new THREE.OctahedronGeometry(0.055, 0);
  for (let i = 0; i < scaleCount; i++) {
    const u = (i + 0.5) / scaleCount;
    const pos = curve.getPointAt(Math.min(0.92, u * 0.95));
    const tangent = curve.getTangentAt(Math.min(0.92, u * 0.95)).normalize();
    const scale = new THREE.Mesh(scaleGeo, mats.goldMat);
    scale.position.copy(pos);
    scale.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tangent);
    scale.rotation.z += (i % 2) * 0.5;
    root.add(scale);
  }

  const head = new THREE.Group();
  const headBase = curve.getPointAt(0);
  const headTan = curve.getTangentAt(0).normalize();
  head.position.copy(headBase);
  head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, -1), headTan.clone().negate());

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.38, 16, 14), mats.scaleMat);
  skull.scale.set(1.1, 0.95, 1.25);
  head.add(skull);

  const snout = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.55, 10), mats.scaleMat);
  snout.rotation.x = Math.PI / 2;
  snout.position.z = 0.42;
  head.add(snout);

  const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.35), mats.scaleMat);
  jaw.position.set(0, -0.18, 0.28);
  head.add(jaw);

  for (const side of [-1, 1]) {
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.55, 8), mats.goldMat);
    horn.position.set(side * 0.22, 0.32, -0.05);
    horn.rotation.z = side * 0.35;
    head.add(horn);

    const brow = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), mats.eyeMat);
    brow.position.set(side * 0.2, 0.08, 0.22);
    head.add(brow);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), mats.pupilMat);
    pupil.position.set(side * 0.2, 0.08, 0.3);
    head.add(pupil);

    const whisker = new THREE.Mesh(
      new THREE.CylinderGeometry(0.008, 0.003, 0.7, 4),
      mats.goldMat
    );
    whisker.rotation.z = side * 1.2;
    whisker.rotation.x = 0.4;
    whisker.position.set(side * 0.15, -0.05, 0.45);
    head.add(whisker);
  }

  const crest = [];
  for (let i = 0; i < 5; i++) {
    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.28, 6), mats.goldMat);
    spike.position.set(0, 0.22 + i * 0.08, -0.2 - i * 0.14);
    crest.push(spike);
    head.add(spike);
  }

  root.add(head);

  function wing(side) {
    const wingRoot = new THREE.Group();
    wingRoot.position.copy(curve.getPointAt(0.12));
    const wTan = curve.getTangentAt(0.12);
    wingRoot.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), wTan);

    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.quadraticCurveTo(0.9 * side, 0.55, 1.6 * side, 0.05);
    shape.quadraticCurveTo(1.1 * side, -0.35, 0, 0);
    const wingMesh = new THREE.Mesh(
      new THREE.ShapeGeometry(shape, t === 'phone' ? 8 : 12),
      mats.membraneMat
    );
    wingMesh.rotation.x = -Math.PI / 2;
    wingMesh.position.y = side * 0.08;
    wingRoot.add(wingMesh);

    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.75, 6), mats.goldMat);
    arm.rotation.z = side * Math.PI / 3;
    arm.position.set(0.35 * side, 0, 0);
    wingRoot.add(arm);
    root.add(wingRoot);
    wings.push(wingRoot);
    return wingRoot;
  }
  wing(-1);
  wing(1);

  for (let i = 0; i < 4; i++) {
    const legPos = curve.getPointAt(0.35 + i * 0.14);
    const legTan = curve.getTangentAt(0.35 + i * 0.14);
    const leg = new THREE.Group();
    leg.position.copy(legPos);
    leg.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), legTan);
    const side = i % 2 === 0 ? -1 : 1;
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.28, 6), mats.scaleMat);
    thigh.position.set(side * 0.22, -0.18, 0);
    thigh.rotation.z = side * 0.5;
    leg.add(thigh);
    const claw = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.14, 5), mats.goldMat);
    claw.position.set(side * 0.32, -0.38, 0);
    claw.rotation.x = Math.PI;
    leg.add(claw);
    root.add(leg);
  }

  const tailFinCount = t === 'phone' ? 5 : 8;
  for (let i = 0; i < tailFinCount; i++) {
    const u = 0.55 + (i / tailFinCount) * 0.42;
    const pos = curve.getPointAt(u);
    const tan = curve.getTangentAt(u);
    const fin = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.22, 4), mats.goldMat);
    fin.position.copy(pos);
    fin.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
    fin.rotation.x += Math.PI / 2;
    root.add(fin);
  }

  root.scale.setScalar(t === 'phone' ? 0.38 : t === 'tablet' ? 0.48 : 0.55);
  root.userData.isProcedural = true;
  return { dragon: root, wings };
}

export function initWebGL(canvas) {
  if (!canvas || reduceMotion) return () => {};

  const t = tier();
  const particleCount = t === 'phone' ? 120 : t === 'tablet' ? 220 : 360;
  const maxDpr = t === 'phone' ? 1.25 : t === 'tablet' ? 1.5 : 2;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(52, innerWidth / innerHeight, 0.1, 120);
  camera.position.set(0, 0.3, 11);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: t !== 'phone',
    powerPreference: lowPower ? 'low-power' : 'high-performance',
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, maxDpr));
  renderer.setSize(innerWidth, innerHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const dragonRig = new THREE.Group();
  scene.add(dragonRig);

  const procedural = createProceduralDragon(t);
  dragonRig.add(procedural.dragon);
  const wings = procedural.wings;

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
      size: t === 'phone' ? 0.03 : 0.024,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  scene.add(particles);

  scene.add(new THREE.AmbientLight(0xffffff, 0.42));
  const key = new THREE.DirectionalLight(0xffe3a1, 1.15);
  key.position.set(4, 6, 8);
  scene.add(key);
  const rim = new THREE.PointLight(0x7c5cff, 2.2, 30);
  rim.position.set(-4, -2, 4);
  scene.add(rim);

  const target = new THREE.Vector3(0, 0, 0);
  const smooth = new THREE.Vector3(0, 0, 0);
  const look = new THREE.Vector3();
  const prev = new THREE.Vector3();
  let running = true;

  const spreadX = t === 'phone' ? 5.5 : t === 'tablet' ? 6.5 : 7.5;
  const spreadY = t === 'phone' ? 3.8 : t === 'tablet' ? 4.5 : 5.2;

  const setPointer = (clientX, clientY) => {
    const nx = clientX / innerWidth - 0.5;
    const ny = clientY / innerHeight - 0.5;
    target.set(nx * spreadX * 2, -ny * spreadY * 2, 0);
  };

  setPointer(innerWidth / 2, innerHeight / 2);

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

  const onVis = () => { running = !document.hidden; };
  document.addEventListener('visibilitychange', onVis);

  let raf = 0;
  const followEase = coarsePointer ? 0.075 : 0.055;

  const tick = (time) => {
    raf = requestAnimationFrame(tick);
    if (!running) return;
    const tSec = time * 0.001;

    smooth.lerp(target, followEase);
    dragonRig.position.copy(smooth);

    const vel = smooth.clone().sub(prev);
    look.copy(smooth);
    if (vel.lengthSq() > 0.00005) {
      look.add(vel.multiplyScalar(3));
    } else {
      look.z += 2;
    }
    look.y += 0.15;
    dragonRig.lookAt(look);
    dragonRig.rotation.z = Math.sin(tSec * 1.2) * 0.04;
    prev.copy(smooth);

    const flap = Math.sin(tSec * 3.2) * 0.35;
    wings.forEach((w, i) => {
      if (w) w.rotation.y = (i % 2 === 0 ? 1 : -1) * flap;
    });

    particles.rotation.y = tSec * 0.03;
    particles.position.lerp(smooth.clone().multiplyScalar(0.15), 0.02);

    renderer.render(scene, camera);
  };
  raf = requestAnimationFrame(tick);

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