import { useEffect } from 'react';
import * as THREE from 'three';

function perfProfile(level) {
  const coarsePointer = matchMedia('(pointer: coarse)').matches;
  const lowPower = matchMedia('(prefers-reduced-data: reduce)').matches;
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
    enableGlow: !coarsePointer,
  };
}

function tier() {
  const w = innerWidth;
  if (w < 480) return 'phone';
  if (w < 900) return 'tablet';
  return 'desktop';
}

export function useOrbitalWebGL(canvasRef) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const level = tier();
    const perf = perfProfile(level);
    const coarsePointer = matchMedia('(pointer: coarse)').matches;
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

    const gold = 0xc9a227;
    const vermilion = 0xc45c3e;
    const jade = 0x2f6f5e;

    const globe = new THREE.Mesh(
      new THREE.SphereGeometry(1.05 * scale, perf.globeSeg, Math.max(8, perf.globeSeg - 6)),
      new THREE.MeshBasicMaterial({ color: vermilion, wireframe: true, transparent: true, opacity: 0.55 })
    );
    group.add(globe);

    const innerCore = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.42 * scale, 0),
      new THREE.MeshBasicMaterial({ color: jade, transparent: true, opacity: 0.35, wireframe: true })
    );
    group.add(innerCore);

    const ringEN = new THREE.Mesh(
      new THREE.TorusGeometry(1.85 * scale, 0.016, 5, perf.ringSeg),
      new THREE.MeshBasicMaterial({ color: gold, transparent: true, opacity: 0.82 })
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

    const setPointer = (clientX, clientY) => {
      targetRx = (clientY / innerHeight - 0.5) * 0.45;
      targetRy = (clientX / innerWidth - 0.5) * 0.5;
    };
    const onPointer = (e) => setPointer(e.clientX, e.clientY);
    addEventListener('pointermove', onPointer, { passive: true });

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
      const follow = coarsePointer ? 0.1 : 0.07;
      rx += (targetRx - rx) * follow;
      ry += (targetRy - ry) * follow;
      group.rotation.x = rx + tSec * orbitSpeed;
      group.rotation.y = ry + tSec * (orbitSpeed + 0.035);
      particles.rotation.y = tSec * 0.035;
      ringEN.rotation.z = tSec * 0.28;
      ringZH.rotation.z = -tSec * 0.2;
      innerCore.rotation.y = tSec * 0.45;

      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      removeEventListener('pointermove', onPointer);
      removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);
      canvas.removeEventListener('webglcontextlost', onCtxLost);
      canvas.removeEventListener('webglcontextrestored', onCtxRestored);
      globe.geometry.dispose();
      globe.material.dispose();
      innerCore.geometry.dispose();
      innerCore.material.dispose();
      ringEN.geometry.dispose();
      ringEN.material.dispose();
      ringZH.geometry.dispose();
      ringZH.material.dispose();
      particles.geometry.dispose();
      particles.material.dispose();
      renderer.dispose();
    };
  }, [canvasRef]);
}