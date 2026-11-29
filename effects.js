import * as THREE from 'https://esm.sh/three@0.170.0';
import { GLTFLoader } from 'https://esm.sh/three@0.170.0/examples/jsm/loaders/GLTFLoader.js';

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarsePointer = matchMedia('(pointer: coarse)').matches;
const lowPower = matchMedia('(prefers-reduced-data: reduce)').matches;

const DRAGON_RIG_GLB = 'assets/models/chinese-dragon-rig.glb';
const DRAGON_AI_GLB = 'assets/models/chinese-dragon-ai.glb';

function dragonGlbForLevel(level) {
  if (level === 'phone') return 'assets/models/chinese-dragon.glb';
  return 'assets/models/chinese-dragon-full.glb';
}

const _box = new THREE.Box3();
const _size = new THREE.Vector3();
const _center = new THREE.Vector3();
const _vel = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _fwd = new THREE.Vector3(0, 0, 1);
const _quat = new THREE.Quaternion();
const _smooth = new THREE.Vector3();
const _look = new THREE.Vector3();
const _boneLocal = new THREE.Vector3();
const _parentInv = new THREE.Matrix4();
const _worldPos = new THREE.Vector3();

function tier() {
  const w = innerWidth;
  if (w < 480) return 'phone';
  if (w < 900) return 'tablet';
  return 'desktop';
}

function segmentCount(level) {
  if (level === 'phone') return 20;
  if (level === 'tablet') return 26;
  return 32;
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

function longestAxis(size) {
  if (size.x >= size.y && size.x >= size.z) return 'x';
  if (size.y >= size.x && size.y >= size.z) return 'y';
  return 'z';
}

function splitGeometryAlongZ(geometry, parts) {
  const geom = geometry.index ? geometry.toNonIndexed() : geometry.clone();
  geom.computeBoundingBox();
  const minZ = geom.boundingBox.min.z;
  const maxZ = geom.boundingBox.max.z;
  const span = Math.max(maxZ - minZ, 1e-5);
  const buckets = Array.from({ length: parts }, () => []);
  const pos = geom.attributes.position;

  for (let i = 0; i < pos.count; i += 3) {
    const cz = (pos.getZ(i) + pos.getZ(i + 1) + pos.getZ(i + 2)) / 3;
    const u = (cz - minZ) / span;
    const bi = Math.min(parts - 1, Math.max(0, Math.floor(u * parts)));
    for (let v = 0; v < 3; v++) {
      const j = i + v;
      buckets[bi].push(pos.getX(j), pos.getY(j), pos.getZ(j));
    }
  }

  return buckets
    .map((arr) => {
      if (arr.length < 9) return null;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
      g.computeVertexNormals();
      return g;
    })
    .filter(Boolean);
}

function initSerpentPath(count, span) {
  const pts = [];
  for (let i = 0; i < count; i++) {
    const u = i / (count - 1);
    const x =
      Math.sin(u * Math.PI * 2.1) * span * 0.38 * (0.5 + 0.5 * (1 - u)) +
      Math.sin(u * Math.PI * 4.2 + 0.7) * span * 0.07;
    const y =
      Math.cos(u * Math.PI * 1.25 + 0.35) * span * 0.11 * (1 - u * 0.4) - u * span * 0.05;
    const z = -u * span * 0.55 - 0.35;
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
  const step = Math.max(1, Math.floor(pts.length / 28));
  return pts.filter((_, i) => i % step === 0 || i === pts.length - 1).map((p) => p.bone);
}

function applySpineChain(spineBones, positions, root, skeleton) {
  const n = Math.min(spineBones.length, positions.length);
  if (!n) return;

  for (let i = 0; i < n; i++) {
    const bone = spineBones[i];
    bone.parent.updateMatrixWorld();
    _parentInv.copy(bone.parent.matrixWorld).invert();
    _boneLocal.copy(positions[i]).applyMatrix4(_parentInv);
    bone.position.lerp(_boneLocal, 0.38);

    if (i < n - 1) {
      _look.copy(positions[i + 1]);
      bone.lookAt(_look);
    }
  }
  skeleton.update();
}

async function loadRigDragon(gltf, level) {
  const root = gltf.scene;
  polishDragonMaterials(root);

  _box.setFromObject(root);
  _box.getCenter(_center);
  _box.getSize(_size);
  root.position.sub(_center);

  const maxDim = Math.max(_size.x, _size.y, _size.z, 0.001);
  const scale = (desiredDragonSize(level) * 1.15) / maxDim;
  root.scale.setScalar(scale);
  root.rotation.x = -0.05;
  root.rotation.y = Math.PI * 0.5;

  const skinned = findSkinnedMesh(root);
  const skeleton = skinned?.skeleton ?? null;
  const spineBones = skeleton ? buildSpineBoneChain(root, skeleton) : [];

  const span = level === 'phone' ? 4.8 : level === 'tablet' ? 5.8 : 6.6;
  const chainN = Math.max(
    level === 'phone' ? 22 : level === 'tablet' ? 28 : 32,
    Math.min(spineBones.length, 36)
  );
  const positions = initSerpentPath(chainN, span);
  const linkLen = (desiredDragonSize(level) * 1.05) / Math.max(chainN - 1, 1);

  return {
    mode: 'rig',
    root,
    positions,
    linkLen,
    spineBones,
    skeleton,
    mixer: null,
  };
}

function loadSegmentDragonFromGltf(gltf, level) {
  const source = gltf.scene;

  polishDragonMaterials(source);

  let srcMesh = null;
  source.traverse((o) => {
    if (!srcMesh && o.isMesh) srcMesh = o;
  });
  if (!srcMesh?.geometry) throw new Error('Dragon mesh missing');

  const material = Array.isArray(srcMesh.material) ? srcMesh.material[0] : srcMesh.material;

  _box.setFromObject(source);
  _box.getCenter(_center);
  _box.getSize(_size);

  const axis = longestAxis(_size);

  let geom = srcMesh.geometry.clone();
  if (axis === 'x') {
    geom.applyMatrix4(new THREE.Matrix4().makeRotationY(Math.PI / 2));
  } else if (axis === 'y') {
    geom.applyMatrix4(new THREE.Matrix4().makeRotationX(-Math.PI / 2));
  }
  srcMesh.updateMatrixWorld(true);
  geom.applyMatrix4(srcMesh.matrixWorld);
  const centroid = _center.clone();
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    pos.setXYZ(
      i,
      pos.getX(i) - centroid.x,
      pos.getY(i) - centroid.y,
      pos.getZ(i) - centroid.z
    );
  }
  pos.needsUpdate = true;
  geom.computeBoundingBox();
  _box.setFromBufferAttribute(pos);
  _box.getSize(_size);
  const maxDim = Math.max(_size.x, _size.y, _size.z, 0.001);
  const scale = desiredDragonSize(level) / maxDim;
  geom.scale(scale, scale, scale);

  const parts = segmentCount(level);
  const pieceGeos = splitGeometryAlongZ(geom, parts);

  const root = new THREE.Group();
  const meshes = pieceGeos.map((geo) => {
    const m = new THREE.Mesh(geo, material);
    m.frustumCulled = false;
    root.add(m);
    return m;
  });

  root.rotation.x = -0.06;
  root.rotation.y = Math.PI * 0.5;

  _box.setFromObject(root);
  const bodyLen = Math.max(_box.max.z - _box.min.z, 0.5);
  const linkLen = (bodyLen / Math.max(meshes.length - 1, 1)) * 0.92;

  const chainN = meshes.length;
  const span = level === 'phone' ? 4.6 : level === 'tablet' ? 5.4 : 6.2;
  const positions = initSerpentPath(chainN, span);

  return { mode: 'segments', root, meshes, positions, linkLen };
}

async function loadFlexDragon(level) {
  const loader = new GLTFLoader();

  if (level !== 'phone') {
    try {
      const aiGltf = await loader.loadAsync(DRAGON_AI_GLB);
      return loadSegmentDragonFromGltf(aiGltf, level);
    } catch {
      /* AI mesh optional — see assets/models/README.md */
    }
  }

  try {
    const rigGltf = await loader.loadAsync(DRAGON_RIG_GLB);
    if (hasSkinnedMesh(rigGltf)) return loadRigDragon(rigGltf, level);
  } catch {
    /* optional rigged file — see assets/models/README.md */
  }

  const gltf = await loader.loadAsync(dragonGlbForLevel(level));
  return loadSegmentDragonFromGltf(gltf, level);
}

function poseFlexDragon(meshes, positions, time) {
  const n = Math.min(meshes.length, positions.length);

  for (let i = 0; i < n; i++) {
    const mesh = meshes[i];
    mesh.position.copy(positions[i]);

    if (i < n - 1) {
      _dir.subVectors(positions[i + 1], positions[i]).normalize();
    } else if (i > 0) {
      _dir.subVectors(positions[i], positions[i - 1]).normalize();
    }

    if (_dir.lengthSq() > 1e-8) {
      _quat.setFromUnitVectors(_fwd, _dir);
      mesh.quaternion.copy(_quat);
    }

    const u = i / Math.max(n - 1, 1);
    const sway = Math.sin(time * 2.1 - u * 6.5) * 0.035 * (1 - u * 0.35);
    mesh.rotation.z += sway;
  }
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

  let flex = null;

  loadFlexDragon(t)
    .then((rig) => {
      flex = rig;
      dragonHolder.add(rig.root);
      if (rig.mode === 'segments') poseFlexDragon(rig.meshes, rig.positions, 0);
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
        flex.root.rotation.set(-0.05, Math.PI * 0.5, 0);
        if (flex.spineBones?.length && flex.skeleton) {
          applySpineChain(flex.spineBones, positions, flex.root, flex.skeleton);
        } else {
          flex.root.position.copy(positions[0]);
          _dir.subVectors(positions[1], positions[0]);
          if (_dir.lengthSq() > 1e-6) {
            _dir.normalize();
            _look.copy(positions[0]).add(_dir);
            flex.root.lookAt(_look);
            flex.root.rotateY(Math.PI);
          }
        }
      } else {
        poseFlexDragon(flex.meshes, positions, tSec);
      }
    }

    const head = flex?.positions?.[0] ?? _smooth;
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