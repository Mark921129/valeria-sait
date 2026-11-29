import * as THREE from 'https://esm.sh/three@0.170.0';
import { GLTFLoader } from 'https://esm.sh/three@0.170.0/examples/jsm/loaders/GLTFLoader.js';

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarsePointer = matchMedia('(pointer: coarse)').matches;
const lowPower = matchMedia('(prefers-reduced-data: reduce)').matches;

const DRAGON_RIG_GLB = 'assets/models/chinese-dragon-rig.glb';

function dragonGlbForLevel(level) {
  if (level === 'phone') return 'assets/models/chinese-dragon.glb';
  return 'assets/models/chinese-dragon-full.glb';
}

const _box = new THREE.Box3();
const _size = new THREE.Vector3();
const _center = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _fwd = new THREE.Vector3(0, 0, 1);
const _quat = new THREE.Quaternion();
const _look = new THREE.Vector3();
const _smooth = new THREE.Vector3();
const _parentInv = new THREE.Matrix4();
const _worldPos = new THREE.Vector3();
const _boneLocal = new THREE.Vector3();

function tier() {
  const w = innerWidth;
  if (w < 480) return 'phone';
  if (w < 900) return 'tablet';
  return 'desktop';
}

function desiredDragonSize(level) {
  if (level === 'phone') return 4.2;
  if (level === 'tablet') return 5.6;
  return 6.8;
}

function polishDragonMaterials(object) {
  object.traverse((node) => {
    if (!node.isMesh) return;
    node.castShadow = false;
    node.receiveShadow = false;
    const mats = Array.isArray(node.material) ? node.material : [node.material];
    mats.forEach((mat) => {
      if (!mat) return;
      if ('metalness' in mat) mat.metalness = Math.min(1, (mat.metalness ?? 0.35) + 0.1);
      if ('roughness' in mat) mat.roughness = Math.max(0.15, (mat.roughness ?? 0.5) * 0.9);
      if ('envMapIntensity' in mat) mat.envMapIntensity = 1.15;
      mat.needsUpdate = true;
    });
  });
}

function initSerpentPath(count, span) {
  const pts = [];
  for (let i = 0; i < count; i++) {
    const u = i / (count - 1);
    const x =
      Math.sin(u * Math.PI * 1.9) * span * 0.36 * (0.55 + 0.45 * (1 - u)) +
      Math.sin(u * Math.PI * 3.8 + 0.5) * span * 0.06;
    const y =
      Math.cos(u * Math.PI * 1.2 + 0.3) * span * 0.12 * (1 - u * 0.45) -
      u * span * 0.05;
    const z = -u * span * 0.58 - 0.2;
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

function constrainChainFromTail(positions, linkLen) {
  for (let i = positions.length - 2; i >= 0; i--) {
    const b = positions[i + 1];
    const a = positions[i];
    _dir.subVectors(a, b);
    const dist = _dir.length();
    if (dist < 1e-6) continue;
    _dir.divideScalar(dist);
    a.copy(b).addScaledVector(_dir, linkLen);
  }
}

function centerAndScaleRoot(root, level) {
  polishDragonMaterials(root);
  _box.setFromObject(root);
  _box.getCenter(_center);
  _box.getSize(_size);
  root.position.sub(_center);
  const maxDim = Math.max(_size.x, _size.y, _size.z, 0.001);
  const scale = (desiredDragonSize(level) * 1.35) / maxDim;
  root.scale.setScalar(scale);
  root.rotation.set(-0.08, Math.PI * 0.48, 0);
}

function hasSkinnedMesh(gltf) {
  let skinned = false;
  gltf.scene.traverse((o) => {
    if (o.isSkinnedMesh) skinned = true;
  });
  return skinned;
}

function findSkinnedMesh(root) {
  let mesh = null;
  root.traverse((o) => {
    if (!mesh && o.isSkinnedMesh) mesh = o;
  });
  return mesh;
}

function buildSpineBoneChain(root, skeleton) {
  root.updateMatrixWorld(true);
  const candidates = skeleton.bones.filter((b) => /^bone\d/i.test(b.name));
  const list = candidates.length ? candidates : skeleton.bones;
  const pts = list.map((bone) => {
    bone.getWorldPosition(_worldPos);
    return { bone, w: _worldPos.clone() };
  });
  const xs = pts.map((p) => p.w.x);
  const ys = pts.map((p) => p.w.y);
  const zs = pts.map((p) => p.w.z);
  const spanX = Math.max(...xs) - Math.min(...xs);
  const spanY = Math.max(...ys) - Math.min(...ys);
  const spanZ = Math.max(...zs) - Math.min(...zs);
  const key = spanZ >= spanX && spanZ >= spanY ? 'z' : spanX >= spanY ? 'x' : 'y';
  pts.sort((a, b) => a.w[key] - b.w[key]);
  const step = Math.max(1, Math.floor(pts.length / 24));
  return pts.filter((_, i) => i % step === 0 || i === pts.length - 1).map((p) => p.bone);
}

function applySpineChain(spineBones, positions, skeleton) {
  const n = Math.min(spineBones.length, positions.length);
  if (!n) return;

  for (let i = 0; i < n; i++) {
    const bone = spineBones[i];
    bone.parent.updateMatrixWorld();
    _parentInv.copy(bone.parent.matrixWorld).invert();
    _boneLocal.copy(positions[i]).applyMatrix4(_parentInv);
    bone.position.lerp(_boneLocal, 0.36);

    if (i < n - 1) {
      _look.copy(positions[i + 1]);
      bone.lookAt(_look);
    }
  }
  skeleton.update();
}

function makeDragonRig(gltf, level) {
  const root = gltf.scene;
  centerAndScaleRoot(root, level);

  const skinned = findSkinnedMesh(root);
  const skeleton = skinned?.skeleton ?? null;
  const spineBones = skeleton ? buildSpineBoneChain(root, skeleton) : [];

  const span = level === 'phone' ? 5.2 : level === 'tablet' ? 6 : 6.8;
  const chainN = Math.max(
    level === 'phone' ? 20 : 26,
    Math.min(spineBones.length || 28, 32)
  );
  const positions = initSerpentPath(chainN, span);
  const linkLen = (desiredDragonSize(level) * 1.08) / Math.max(chainN - 1, 1);

  return {
    mode: 'rig',
    root,
    positions,
    linkLen,
    spineBones,
    skeleton,
  };
}

function makeDragonFloat(gltf, level) {
  const root = gltf.scene;
  centerAndScaleRoot(root, level);
  root.rotation.y = Math.PI * 0.55;

  const chainN = level === 'phone' ? 16 : 20;
  const span = level === 'phone' ? 5.4 : level === 'tablet' ? 6.2 : 7;
  const positions = initSerpentPath(chainN, span);
  const linkLen = (desiredDragonSize(level) * 1.05) / Math.max(chainN - 1, 1);

  return { mode: 'float', root, positions, linkLen };
}

async function loadBackgroundDragon(level) {
  const loader = new GLTFLoader();

  if (level !== 'phone') {
    try {
      const gltf = await loader.loadAsync(dragonGlbForLevel(level));
      return makeDragonFloat(gltf, level);
    } catch (err) {
      console.warn('Detailed dragon GLB failed', err);
    }
  }

  try {
    const rigGltf = await loader.loadAsync(DRAGON_RIG_GLB);
    if (hasSkinnedMesh(rigGltf)) return makeDragonRig(rigGltf, level);
  } catch (err) {
    console.warn('Rigged dragon GLB failed', err);
  }

  const gltf = await loader.loadAsync(dragonGlbForLevel(level));
  return makeDragonFloat(gltf, level);
}

export function initWebGL(canvas) {
  if (!canvas || reduceMotion) return () => {};

  const t = tier();
  const particleCount = t === 'phone' ? 100 : t === 'tablet' ? 200 : 320;
  const maxDpr = t === 'phone' ? 1.25 : t === 'tablet' ? 1.5 : 2;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, innerWidth / innerHeight, 0.1, 120);
  camera.position.set(0, 0.2, 12.5);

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
  renderer.toneMappingExposure = 1.38;

  let flex = null;
  loadBackgroundDragon(t)
    .then((rig) => {
      flex = rig;
      scene.add(rig.root);
      document.body.dataset.dragon = rig.mode;
    })
    .catch((err) => console.warn('Background dragon failed', err));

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
  const fill = new THREE.PointLight(0xffc040, 1.5, 30);
  fill.position.set(2, -2.5, 7);
  scene.add(fill);
  const rim = new THREE.PointLight(0xc49bff, 3.2, 38);
  rim.position.set(-5.5, 2.5, 5);
  scene.add(rim);

  const target = new THREE.Vector3(0, 0, 0);
  const spreadX = t === 'phone' ? 5.4 : t === 'tablet' ? 6.4 : 7.4;
  const spreadY = t === 'phone' ? 3.6 : t === 'tablet' ? 4.4 : 5;

  const setPointer = (clientX, clientY) => {
    const nx = clientX / innerWidth - 0.5;
    const ny = clientY / innerHeight - 0.5;
    target.set(nx * spreadX * 2, -ny * spreadY * 2, -0.35);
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

  let running = true;
  const onVis = () => { running = !document.hidden; };
  document.addEventListener('visibilitychange', onVis);

  const headEase = coarsePointer ? 0.14 : 0.11;
  let raf = 0;
  let lastT = 0;

  const tick = (time) => {
    raf = requestAnimationFrame(tick);
    if (!running) return;
    const tSec = time * 0.001;
    const dt = lastT ? Math.min(0.05, tSec - lastT) : 0.016;
    lastT = tSec;

    if (flex) {
      const { positions, linkLen, mode } = flex;

      _smooth.lerp(target, headEase);
      positions[0].lerp(_smooth, 0.55);

      for (let i = 1; i < positions.length; i++) {
        const u = i / (positions.length - 1);
        const idle =
          Math.sin(tSec * 1.5 - u * 5.6) * 0.012 * (1 - u) +
          Math.cos(tSec * 1.15 - u * 4) * 0.008 * (1 - u);
        positions[i].x += idle;
        positions[i].y += idle * 0.7;
      }

      for (let k = 0; k < 2; k++) {
        constrainChain(positions, linkLen);
        constrainChainFromTail(positions, linkLen);
      }

      if (mode === 'rig') {
        flex.root.position.set(0, 0, 0);
        flex.root.rotation.set(-0.08, Math.PI * 0.48, 0);
        if (flex.spineBones?.length && flex.skeleton) {
          applySpineChain(flex.spineBones, positions, flex.skeleton);
        } else {
          flex.root.position.copy(positions[0]);
          _dir.subVectors(positions[1] ?? positions[0], positions[0]);
          if (_dir.lengthSq() > 1e-6) {
            _dir.normalize();
            _look.copy(positions[0]).add(_dir);
            flex.root.lookAt(_look);
            flex.root.rotateY(Math.PI);
          }
        }
      } else {
        const anchor = positions[Math.min(2, positions.length - 1)];
        flex.root.position.lerp(anchor, 0.42);
        _look.copy(_smooth);
        _look.z -= 1.4;
        flex.root.lookAt(_look);
        flex.root.rotation.y += Math.PI;
        flex.root.rotation.x += -0.06 + Math.sin(tSec * 1.1) * 0.045;
        flex.root.rotation.z += Math.sin(tSec * 0.9 + dt) * 0.055;
      }
    }

    const head = flex?.positions?.[0] ?? target;
    particles.rotation.y = tSec * 0.025;
    particles.position.lerp(head, 0.022);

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