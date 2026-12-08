import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useAccessibility } from '../../context/AccessibilityContext';

export const Temple3DOrnament: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useAccessibility();

  useEffect(() => {
    const container = mountRef.current;
    if (!container || reducedMotion) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.z = 5.2;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Subtle sacred golden mandala ring + gentle floating dust particles
    const group = new THREE.Group();
    const ringGeo = new THREE.TorusGeometry(1.75, 0.015, 16, 96);
    const goldMat = new THREE.MeshBasicMaterial({
      color: 0xc49a52,
      transparent: true,
      opacity: 0.35,
    });
    const outerRing = new THREE.Mesh(ringGeo, goldMat);
    group.add(outerRing);

    const innerRingGeo = new THREE.TorusGeometry(1.32, 0.01, 12, 72);
    const innerRing = new THREE.Mesh(
      innerRingGeo,
      new THREE.MeshBasicMaterial({ color: 0xd58a36, transparent: true, opacity: 0.25 })
    );
    group.add(innerRing);

    // Delicate floating golden particles
    const particleCount = 65;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 7;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 4.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xf4ebdd,
      size: 0.03,
      transparent: true,
      opacity: 0.45,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);
    scene.add(group);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      outerRing.rotation.z += 0.0012;
      innerRing.rotation.z -= 0.0018;
      group.rotation.x = Math.sin(Date.now() * 0.0003) * 0.12;
      particles.rotation.y += 0.0004;
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      ringGeo.dispose();
      innerRingGeo.dispose();
      pGeo.dispose();
      goldMat.dispose();
      pMat.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="hidden md:block absolute inset-0 pointer-events-none z-10 opacity-75"
    />
  );
};
