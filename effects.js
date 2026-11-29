import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = matchMedia('(max-width: 820px)').matches;

export function initWebGL(canvas) {
  if (!canvas || reduceMotion || isMobile) return () => {};

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(58, innerWidth / innerHeight, 0.1, 100);
  camera.position.z = 5.2;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight, false);

  const group = new THREE.Group();
  scene.add(group);

  const gold = 0xe8b84a;
  const purple = 0x7c5cff;

  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.15, 1),
    new THREE.MeshStandardMaterial({
      color: purple,
      wireframe: true,
      transparent: true,
      opacity: 0.72,
      emissive: purple,
      emissiveIntensity: 0.35,
    })
  );
  group.add(core);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1.85, 0.018, 8, 120),
    new THREE.MeshBasicMaterial({ color: gold, transparent: true, opacity: 0.85 })
  );
  ring.rotation.x = Math.PI * 0.38;
  group.add(ring);

  const ring2 = ring.clone();
  ring2.rotation.x = Math.PI * 0.72;
  ring2.rotation.y = Math.PI * 0.42;
  ring2.scale.setScalar(0.88);
  group.add(ring2);

  const particles = new THREE.Points(
    new THREE.BufferGeometry().setFromPoints(
      Array.from({ length: 420 }, () => {
        const r = 2.4 + Math.random() * 3;
        const t = Math.random() * Math.PI * 2;
        const p = Math.acos(2 * Math.random() - 1);
        return new THREE.Vector3(
          r * Math.sin(p) * Math.cos(t),
          r * Math.sin(p) * Math.sin(t),
          r * Math.cos(p)
        );
      })
    ),
    new THREE.PointsMaterial({
      color: gold,
      size: 0.022,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  scene.add(particles);

  const amb = new THREE.AmbientLight(0xffffff, 0.35);
  const dir = new THREE.DirectionalLight(0xffe3a1, 1.1);
  dir.position.set(2, 2, 3);
  scene.add(amb, dir);

  let mx = 0;
  let my = 0;
  let targetRx = 0;
  let targetRy = 0;
  let rx = 0;
  let ry = 0;

  const onPointer = (e) => {
    mx = (e.clientX / innerWidth - 0.5) * 2;
    my = (e.clientY / innerHeight - 0.5) * 2;
    targetRx = my * 0.35;
    targetRy = mx * 0.45;
  };
  addEventListener('pointermove', onPointer, { passive: true });

  const resize = () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight, false);
  };
  addEventListener('resize', resize, { passive: true });

  let raf = 0;
  const tick = (t) => {
    raf = requestAnimationFrame(tick);
    const time = t * 0.001;
    rx += (targetRx - rx) * 0.06;
    ry += (targetRy - ry) * 0.06;
    group.rotation.x = rx + time * 0.12;
    group.rotation.y = ry + time * 0.16;
    particles.rotation.y = time * 0.04;
    particles.rotation.x = time * 0.025;
    ring.rotation.z = time * 0.3;
    ring2.rotation.z = -time * 0.22;
    renderer.render(scene, camera);
  };
  raf = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(raf);
    removeEventListener('pointermove', onPointer);
    removeEventListener('resize', resize);
    renderer.dispose();
  };
}

export function initCursorGlow() {
  if (reduceMotion || isMobile || !matchMedia('(pointer: fine)').matches) return;

  const glow = document.createElement('div');
  glow.className = 'cursor-glow';
  glow.setAttribute('aria-hidden', 'true');
  document.body.append(glow);

  let x = innerWidth / 2;
  let y = innerHeight / 2;
  let cx = x;
  let cy = y;

  const move = (e) => {
    x = e.clientX;
    y = e.clientY;
  };
  addEventListener('pointermove', move, { passive: true });

  const loop = () => {
    cx += (x - cx) * 0.14;
    cy += (y - cy) * 0.14;
    glow.style.transform = `translate(${cx}px, ${cy}px)`;
    requestAnimationFrame(loop);
  };
  loop();
}

export function initMagneticButtons() {
  if (reduceMotion || isMobile) return;

  document.querySelectorAll('.btn, .stat, .card[data-tilt]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      el.style.setProperty('--mx', `${dx * 0.08}px`);
      el.style.setProperty('--my', `${dy * 0.08}px`);
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--mx', '0px');
      el.style.setProperty('--my', '0px');
    });
  });
}

export function initHeroParallax() {
  if (reduceMotion) return;
  const hero = document.querySelector('.hero__content');
  const img = document.querySelector('.hero__image');
  if (!hero && !img) return;

  const onScroll = () => {
    const y = scrollY * 0.18;
    if (hero) hero.style.transform = `translateY(${y * 0.35}px)`;
    if (img) img.style.transform = `scale(1.08) translateY(${y * 0.12}px)`;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}