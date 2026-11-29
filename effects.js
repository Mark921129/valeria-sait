import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js';

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarsePointer = matchMedia('(pointer: coarse)').matches;
const lowPower = matchMedia('(prefers-reduced-data: reduce)').matches;

const DRAGON_GLB = new URL('assets/models/chinese-dragon.glb', import.meta.url).href;
const DRAGON_CDN =
  'https://grab3d.com/dl/chinese-dragon/chinese-dragon-light.glb';

const _box = new THREE.Box3();
const _size = new THREE.Vector3();
const _center = new THREE.Vector3();
const _vel = new THREE.Vector3();
const _look = new THREE.Vector3();
const _smooth = new THREE.Vector3();

function tier() {
  const w = innerWidth;
  if (w < 480) return 'phone';
  if (w < 900) return 'tablet';
  return 'desktop';
}

function desiredDragonSize(level) {
  if (level === 'phone') return 4;
  if (level === 'tablet') return 5.2;
  return 6.4;
}

function polishDragonMaterials(object) {
  object.traverse((node) => {
    if (!node.isMesh) return;
    node.castShadow = false;
    node.receiveShadow = false;
    const mats = Array.isArray(node.material) ? node.material : [node.material];
    mats.forEach((mat) => {
      if (!mat) return;
      if ('metalness' in mat) mat.metalness = Math.min(1, (mat.metalness ?? 0.35) + 0.12);
      if ('roughness' in mat) mat.roughness = Math.max(0.12, (mat.roughness ?? 0.45) * 0.92);
      if ('envMapIntensity' in mat) mat.envMapIntensity = 1.1;
      mat.needsUpdate = true;
    });
  });
}

async function loadChineseDragon(level) {
  const loader = new GLTFLoader();
  let gltf;
  try {
    gltf = await loader.loadAsync(DRAGON_GLB);
  } catch {
    gltf = await loader.loadAsync(DRAGON_CDN);
  }
  const root = gltf.scene;

  polishDragonMaterials(root);

  _box.setFromObject(root);
  _box.getCenter(_center);
  _box.getSize(_size);
  root.position.sub(_center);

  const maxDim = Math.max(_size.x, _size.y, _size.z, 0.001);
  const scale = desiredDragonSize(level) / maxDim;
  root.scale.setScalar(scale);

  // Модель обычно лежит вдоль оси; разворачиваем к камере и слегка приподнимаем.
  const pivot = new THREE.Group();
  pivot.add(root);
  root.rotation.x = -0.08;
  root.rotation.y = Math.PI * 0.5;
  root.position.y += _size.y * scale * 0.08;

  let mixer = null;
  if (gltf.animations?.length) {
    mixer = new THREE.AnimationMixer(root);
    for (const clip of gltf.animations) {
      const action = mixer.clipAction(clip);
      action.play();
      action.setEffectiveTimeScale(level === 'phone' ? 0.85 : 1);
    }
  }

  return { pivot, mixer };
}

export function initWebGL(canvas) {
  if (!canvas || reduceMotion) return () => {};

  const t = tier();
  const particleCount = t === 'phone' ? 100 : t === 'tablet' ? 200 : 320;
  const maxDpr = t === 'phone' ? 1.25 : t === 'tablet' ? 1.5 : 2;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, innerWidth / innerHeight, 0.1, 120);
  camera.position.set(0, 0.35, 12.5);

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
  renderer.toneMappingExposure = 1.42;

  const dragonHolder = new THREE.Group();
  scene.add(dragonHolder);

  let dragonMixer = null;
  let dragonLoaded = false;

  loadChineseDragon(t)
    .then(({ pivot, mixer }) => {
      dragonHolder.add(pivot);
      dragonMixer = mixer;
      dragonLoaded = true;
    })
    .catch((err) => {
      console.warn('Chinese dragon model failed to load', err);
    });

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

  scene.add(new THREE.AmbientLight(0xfff5e6, 0.58));
  const key = new THREE.DirectionalLight(0xffeebb, 1.65);
  key.position.set(4, 7, 9);
  scene.add(key);
  const fill = new THREE.PointLight(0xffc040, 1.55, 30);
  fill.position.set(2, -2.5, 7);
  scene.add(fill);
  const rim = new THREE.PointLight(0xc49bff, 3.4, 38);
  rim.position.set(-5.5, 2.5, 5);
  scene.add(rim);
  const accent = new THREE.SpotLight(0xffe8a0, 1.2, 22, 0.42, 0.65);
  accent.position.set(0, 8, 4);
  accent.target.position.set(0, 0, 0);
  scene.add(accent, accent.target);

  const target = new THREE.Vector3(0, 0, 0);
  const spreadX = t === 'phone' ? 5.4 : t === 'tablet' ? 6.4 : 7.4;
  const spreadY = t === 'phone' ? 3.6 : t === 'tablet' ? 4.4 : 5;

  const setPointer = (clientX, clientY) => {
    const nx = clientX / innerWidth - 0.5;
    const ny = clientY / innerHeight - 0.5;
    target.set(nx * spreadX * 2, -ny * spreadY * 2, -0.35);
  };

  setPointer(innerWidth / 2, innerHeight / 2);
  _smooth.copy(target);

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

  const headEase = coarsePointer ? 0.11 : 0.085;
  const prevPos = new THREE.Vector3();
  let raf = 0;
  let lastT = 0;

  const tick = (time) => {
    raf = requestAnimationFrame(tick);
    if (!running) return;
    const tSec = time * 0.001;
    const dt = lastT ? Math.min(0.05, tSec - lastT) : 0.016;
    lastT = tSec;

    if (dragonMixer) dragonMixer.update(dt);

    prevPos.copy(_smooth);
    _smooth.lerp(target, headEase);

    if (dragonLoaded) {
      _vel.subVectors(_smooth, prevPos);
      const bob = Math.sin(tSec * 1.35) * 0.04;
      dragonHolder.position.set(_smooth.x, _smooth.y + bob, _smooth.z);

      if (_vel.lengthSq() > 1e-6) {
        _look.copy(_smooth).add(_vel);
        dragonHolder.lookAt(_look);
        dragonHolder.rotateY(Math.PI);
      } else {
        dragonHolder.rotation.y += Math.sin(tSec * 0.45) * 0.004;
      }

      dragonHolder.rotation.z = Math.sin(tSec * 1.1) * 0.018;
    }

    particles.rotation.y = tSec * 0.025;
    particles.position.lerp(_smooth, 0.022);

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