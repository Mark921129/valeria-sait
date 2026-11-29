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

function perfProfile(level) {
  const cores = navigator.hardwareConcurrency || 4;
  const mem = navigator.deviceMemory || 8;
  const lowEnd = cores <= 4 || mem < 4 || lowPower;
  const phone = level === 'phone';

  return {
    lowEnd,
    particles: phone ? (lowEnd ? 70 : 100) : level === 'tablet' ? (lowEnd ? 140 : 200) : lowEnd ? 260 : 360,
    maxDpr: phone ? 1 : level === 'tablet' ? 1.35 : 1.75,
    minFrameMs: phone ? 1000 / 30 : lowEnd ? 1000 / 45 : 1000 / 60,
    orbitSpeed: phone ? 0.07 : 0.11,
    globeSeg: phone ? 16 : level === 'tablet' ? 22 : 26,
    ringSeg: phone ? 48 : 96,
    antialias: !phone && !lowEnd,
    powerPreference: lowPower || phone ? 'low-power' : 'default',
    enableParallax: !phone && !coarsePointer,
    enableMagnetic: !coarsePointer && !reduceMotion,
    enableGlow: !coarsePointer && !reduceMotion,
  };
}

function createCursorGlow() {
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
  addEventListener('pointerleave', () => {
    active = false;
    glow.classList.remove('is-active');
  });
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

  const ease = coarsePointer ? 0.22 : 0.16;
  const size = coarsePointer ? 220 : 260;

  return () => {
    cx += (x - cx) * ease;
    cy += (y - cy) * ease;
    const scale = active ? 1 : 0.65;
    glow.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%) scale(${scale})`;
    glow.style.width = `${size}px`;
    glow.style.height = `${size}px`;
  };
}

/** Орбита + глобус — лёгкий WebGL без GLB. */
export function initWebGL(canvas) {
  if (!canvas || reduceMotion) return () => {};

  const level = tier();
  const perf = perfProfile(level);
  const scale = level === 'phone' ? 0.82 : 1;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(58, innerWidth / innerHeight, 0.1, 100);
  camera.position.z = level === 'phone' ? 6 : 5.2;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: perf.antialias,
    powerPreference: perf.powerPreference,
    failIfMajorPerformanceCaveat: false,
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, perf.maxDpr));
  renderer.setSize(innerWidth, innerHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const group = new THREE.Group();
  scene.add(group);

  const gold = 0xe8b84a;
  const purple = 0x7c5cff;
  const jade = 0x4ec9a8;

  const globeMat = new THREE.MeshBasicMaterial({
    color: purple,
    wireframe: true,
    transparent: true,
    opacity: 0.68,
  });
  const globe = new THREE.Mesh(
    new THREE.SphereGeometry(1.05 * scale, perf.globeSeg, Math.max(8, perf.globeSeg - 6)),
    globeMat
  );
  group.add(globe);

  const innerCore = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.42 * scale, 0),
    new THREE.MeshBasicMaterial({
      color: jade,
      transparent: true,
      opacity: 0.35,
      wireframe: true,
    })
  );
  group.add(innerCore);

  const ringMatEN = new THREE.MeshBasicMaterial({
    color: gold,
    transparent: true,
    opacity: 0.82,
  });
  const ringEN = new THREE.Mesh(
    new THREE.TorusGeometry(1.85 * scale, 0.016, 5, perf.ringSeg),
    ringMatEN
  );
  ringEN.rotation.x = Math.PI * 0.38;
  group.add(ringEN);

  const ringZH = new THREE.Mesh(
    new THREE.TorusGeometry(1.85 * scale * 0.88, 0.014, 5, perf.ringSeg),
    new THREE.MeshBasicMaterial({ color: jade, transparent: true, opacity: 0.55 })
  );
  ringZH.rotation.set(Math.PI * 0.72, Math.PI * 0.42, 0);
  group.add(ringZH);

  const particles = new THREE.Points(
    new THREE.BufferGeometry().setFromPoints(
      Array.from({ length: perf.particles }, () => {
        const r = 2.4 + Math.random() * 3;
        const ang = Math.random() * Math.PI * 2;
        const p = Math.acos(2 * Math.random() - 1);
        return new THREE.Vector3(
          r * Math.sin(p) * Math.cos(ang),
          r * Math.sin(p) * Math.sin(ang),
          r * Math.cos(p)
        );
      })
    ),
    new THREE.PointsMaterial({
      color: gold,
      size: level === 'phone' ? 0.032 : 0.024,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    })
  );
  scene.add(particles);

  let targetRx = 0;
  let targetRy = 0;
  let rx = 0;
  let ry = 0;
  let running = true;
  let lastFrame = 0;

  const tickGlow = perf.enableGlow ? createCursorGlow() : null;

  const setPointer = (clientX, clientY) => {
    targetRx = (clientY / innerHeight - 0.5) * 0.45;
    targetRy = (clientX / innerWidth - 0.5) * 0.5;
  };

  const onPointer = (e) => setPointer(e.clientX, e.clientY);
  addEventListener('pointermove', onPointer, { passive: true });

  let orientHandler = null;
  if (coarsePointer && 'DeviceOrientationEvent' in window && level === 'phone') {
    orientHandler = (e) => {
      if (e.gamma == null || e.beta == null) return;
      targetRy = Math.max(-0.4, Math.min(0.4, e.gamma * 0.01));
      targetRx = Math.max(-0.3, Math.min(0.3, (e.beta - 45) * 0.008));
    };
    window.addEventListener('deviceorientation', orientHandler, { passive: true });
  }

  let resizeTimer = 0;
  const applyResize = () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(devicePixelRatio, perf.maxDpr));
    renderer.setSize(innerWidth, innerHeight, false);
  };
  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(applyResize, 120);
  };
  addEventListener('resize', onResize, { passive: true });

  const onVis = () => { running = !document.hidden; };
  document.addEventListener('visibilitychange', onVis);

  const onCtxLost = (e) => {
    e.preventDefault();
    running = false;
  };
  const onCtxRestored = () => {
    running = true;
    applyResize();
  };
  canvas.addEventListener('webglcontextlost', onCtxLost, false);
  canvas.addEventListener('webglcontextrestored', onCtxRestored, false);

  document.body.dataset.bg3d = 'globe-orbit';
  if (perf.lowEnd) document.body.dataset.perf = 'lite';

  const orbitSpeed = perf.orbitSpeed;

  renderer.setAnimationLoop((time) => {
    if (!running) return;
    if (time - lastFrame < perf.minFrameMs) return;
    lastFrame = time;

    const tSec = time * 0.001;
    const follow = coarsePointer ? 0.1 : 0.07;
    rx += (targetRx - rx) * follow;
    ry += (targetRy - ry) * follow;
    group.rotation.x = rx + tSec * orbitSpeed;
    group.rotation.y = ry + tSec * (orbitSpeed + 0.035);
    particles.rotation.y = tSec * 0.035;
    ringEN.rotation.z = tSec * 0.28;
    ringZH.rotation.z = -tSec * 0.2;
    innerCore.rotation.y = tSec * 0.45;

    tickGlow?.();
    renderer.render(scene, camera);
  });

  return () => {
    renderer.setAnimationLoop(null);
    removeEventListener('pointermove', onPointer);
    removeEventListener('resize', onResize);
    document.removeEventListener('visibilitychange', onVis);
    canvas.removeEventListener('webglcontextlost', onCtxLost);
    canvas.removeEventListener('webglcontextrestored', onCtxRestored);
    if (orientHandler) window.removeEventListener('deviceorientation', orientHandler);
    globe.geometry.dispose();
    globeMat.dispose();
    innerCore.geometry.dispose();
    innerCore.material.dispose();
    ringEN.geometry.dispose();
    ringMatEN.dispose();
    ringZH.geometry.dispose();
    ringZH.material.dispose();
    particles.geometry.dispose();
    particles.material.dispose();
    renderer.dispose();
  };
}

export function initCursorGlow() {
  /* Совмещено с initWebGL (один rAF). */
}

export function initMagneticButtons() {
  if (reduceMotion || coarsePointer) return;

  const strength = 0.07;
  const items = document.querySelectorAll('.btn, .stat, .card[data-tilt]');

  items.forEach((el) => {
    let raf = 0;
    let px = 0;
    let py = 0;
    const apply = (clientX, clientY) => {
      const r = el.getBoundingClientRect();
      const dx = clientX - (r.left + r.width / 2);
      const dy = clientY - (r.top + r.height / 2);
      if (Math.abs(dx) < r.width * 0.85 && Math.abs(dy) < r.height * 0.85) {
        px = dx * strength;
        py = dy * strength;
      } else {
        px = 0;
        py = 0;
      }
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        el.style.setProperty('--mx', `${px}px`);
        el.style.setProperty('--my', `${py}px`);
      });
    };
    el.addEventListener('pointermove', (e) => apply(e.clientX, e.clientY), { passive: true });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--mx', '0px');
      el.style.setProperty('--my', '0px');
    });
  });
}

export function initHeroParallax() {
  if (reduceMotion || coarsePointer) return;
  const hero = document.querySelector('.hero__content');
  const img = document.querySelector('.hero__image');
  if (!hero && !img) return;

  const factor = 0.16;
  let pending = false;

  const apply = () => {
    pending = false;
    const y = scrollY * factor;
    if (hero) hero.style.transform = `translate3d(0, ${y * 0.35}px, 0)`;
    if (img) img.style.transform = `scale(1.06) translate3d(0, ${y * 0.12}px, 0)`;
  };

  addEventListener(
    'scroll',
    () => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(apply);
    },
    { passive: true }
  );
  apply();
}

export { coarsePointer, reduceMotion };