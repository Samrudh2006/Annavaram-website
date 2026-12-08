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
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Delicate floating golden temple lamp embers only (no distracting circles)
    const particleCount = 55;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 4.8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2.5;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xc49a52,
      size: 0.028,
      transparent: true,
      opacity: 0.42,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      particles.rotation.y += 0.00035;
      particles.position.y = Math.sin(Date.now() * 0.0004) * 0.06;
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
      pGeo.dispose();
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
      className="hidden md:block absolute inset-0 pointer-events-none z-10 opacity-70"
    />
  );
};
