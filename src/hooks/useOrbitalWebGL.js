import { useEffect } from 'react';
import * as THREE from 'three';

/** Один визуальный профиль для всех устройств; на узком экране только лимит FPS и DPR. */
function perfProfile() {
  const lowPower = matchMedia('(prefers-reduced-data: reduce)').matches;
  const cores = navigator.hardwareConcurrency || 4;
  const mem = navigator.deviceMemory || 8;
  const lowEnd = cores <= 4 || mem < 4 || lowPower;
  const narrow = innerWidth < 768;

  return {
    lowEnd,
    particles: lowEnd ? 240 : 300,
    maxDpr: Math.min(devicePixelRatio, narrow ? 1.5 : 1.75),
    minFrameMs: narrow ? 1000 / 30 : 1000 / 60,
    orbitSpeed: 0.06,
    globeSeg: 48,
    ringSeg: 128,
    antialias: !lowEnd,
    powerPreference: lowPower ? 'low-power' : 'default',
    scale: 1,
    cameraZ: 5.4,
  };
}

function makeMeridianLines(radius, segments, color, opacity) {
  const group = new THREE.Group();
  const mat = new THREE.LineBasicMaterial({
    color,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  for (let i = 0; i < 12; i++) {
    const curve = new THREE.EllipseCurve(0, 0, radius, radius, 0, Math.PI * 2, false, i * (Math.PI / 12));
    const points = curve.getPoints(segments);
    const geo = new THREE.BufferGeometry().setFromPoints(
      points.map((p) => new THREE.Vector3(p.x, 0, p.y))
    );
    group.add(new THREE.Line(geo, mat));
  }

  for (let lat = -2; lat <= 2; lat++) {
    const y = (lat / 3) * radius * 0.92;
    const r = Math.sqrt(Math.max(radius * radius - y * y, 0.01));
    const curve = new THREE.EllipseCurve(0, 0, r, r, 0, Math.PI * 2);
    const points = curve.getPoints(segments);
    const geo = new THREE.BufferGeometry().setFromPoints(
      points.map((p) => new THREE.Vector3(p.x, y, p.y))
    );
    group.add(new THREE.Line(geo, mat));
  }

  return group;
}

export function useOrbitalWebGL(canvasRef) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const perf = perfProfile();
    const scale = perf.scale;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 100);
    camera.position.z = perf.cameraZ;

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
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const group = new THREE.Group();
    scene.add(group);

    const pearl = 0xe8ffff;
    const jade = 0x00f5d4;
    const teal = 0x7b2ff7;
    const champagne = 0xff2d8a;

    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.72 * scale, perf.globeSeg, perf.globeSeg),
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(teal),
        emissive: new THREE.Color(jade),
        emissiveIntensity: 0.22,
        metalness: 0.35,
        roughness: 0.25,
        transmission: 0.55,
        thickness: 0.8,
        transparent: true,
        opacity: 0.88,
        ior: 1.2,
        clearcoat: 1,
        clearcoatRoughness: 0.15,
      })
    );
    group.add(core);

    const meridians = makeMeridianLines(1.02 * scale, Math.min(perf.globeSeg, 64), champagne, 0.14);
    group.add(meridians);

    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(1.18 * scale, 32, 32),
      new THREE.MeshBasicMaterial({
        color: jade,
        transparent: true,
        opacity: 0.04,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    group.add(halo);

    const ringMat = new THREE.MeshBasicMaterial({
      color: champagne,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.72 * scale, 0.008, 8, perf.ringSeg), ringMat);
    ringA.rotation.x = Math.PI * 0.42;
    group.add(ringA);

    const ringB = new THREE.Mesh(
      new THREE.TorusGeometry(1.55 * scale, 0.006, 8, perf.ringSeg),
      new THREE.MeshBasicMaterial({
        color: pearl,
        transparent: true,
        opacity: 0.22,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    ringB.rotation.set(1.1, 0.35, 0.2);
    group.add(ringB);

    const particles = new THREE.Points(
      new THREE.BufferGeometry().setFromPoints(
        Array.from({ length: perf.particles }, () => {
          const r = 2.8 + Math.random() * 2.2;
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
        color: pearl,
        size: 0.015,
        transparent: true,
        opacity: 0.45,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      })
    );
    scene.add(particles);

    const light = new THREE.PointLight(0x00f5d4, 1.55, 24);
    light.position.set(2, 1.5, 3);
    scene.add(light);
    scene.add(new THREE.AmbientLight(0x2a1048, 0.85));

    let targetRx = 0;
    let targetRy = 0;
    let rx = 0;
    let ry = 0;
    let running = true;
    let lastFrame = 0;

    const setPointer = (clientX, clientY) => {
      targetRx = (clientY / innerHeight - 0.5) * 0.28;
      targetRy = (clientX / innerWidth - 0.5) * 0.32;
    };

    const onPointer = (e) => setPointer(e.clientX, e.clientY);
    addEventListener('pointermove', onPointer, { passive: true });

    const onTouch = (e) => {
      const t = e.touches[0];
      if (t) setPointer(t.clientX, t.clientY);
    };
    addEventListener('touchmove', onTouch, { passive: true });
    addEventListener('touchstart', onTouch, { passive: true });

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

    const onVis = () => {
      running = !document.hidden;
    };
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

    const orbitSpeed = perf.orbitSpeed;

    renderer.setAnimationLoop((time) => {
      if (!running) return;
      if (time - lastFrame < perf.minFrameMs) return;
      lastFrame = time;

      const tSec = time * 0.001;
      rx += (targetRx - rx) * 0.07;
      ry += (targetRy - ry) * 0.07;
      const breathe = 1 + Math.sin(tSec * 0.55) * 0.012;
      core.scale.setScalar(breathe);

      group.rotation.x = rx + tSec * orbitSpeed * 0.8;
      group.rotation.y = ry + tSec * (orbitSpeed + 0.02);
      particles.rotation.y = tSec * 0.02;
      ringA.rotation.z = tSec * 0.12;
      ringB.rotation.z = -tSec * 0.09;
      meridians.rotation.y = tSec * 0.08;

      renderer.render(scene, camera);
    });

    const disposables = [core, halo, ringA, ringB, particles, ...meridians.children];

    return () => {
      renderer.setAnimationLoop(null);
      removeEventListener('pointermove', onPointer);
      removeEventListener('touchmove', onTouch);
      removeEventListener('touchstart', onTouch);
      removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);
      canvas.removeEventListener('webglcontextlost', onCtxLost);
      canvas.removeEventListener('webglcontextrestored', onCtxRestored);
      meridians.children.forEach((line) => {
        line.geometry?.dispose();
        line.material?.dispose();
      });
      disposables.forEach((obj) => {
        obj.geometry?.dispose();
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
        else obj.material?.dispose();
      });
      renderer.dispose();
    };
  }, [canvasRef]);
}