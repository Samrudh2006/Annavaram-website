import { useEffect, useRef, useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';

/**
 * Stage D - subtle interactive 3D brass temple bell (Ghanta).
 *
 * The bell mesh is an original procedural model (lathe + hanging ring)
 * generated in-repo, exported as GLB - no third-party model licence needed.
 * Environment lighting uses the CC0 HDRI "brown_photostudio_03" from
 * Poly Haven (https://polyhaven.com/a/brown_photostudio_03, CC0 - no
 * attribution required, credit kept here for provenance).
 *
 * Behaviour:
 * - three.js and the model load lazily, only when the bell nears the viewport.
 * - Slow auto-rotation; visitors can drag to turn the bell.
 * - Reduced motion: a single static frame is rendered (no animation loop).
 * - WebGL unavailable or asset load failure: static image fallback.
 */
const isMobileDevice = () =>
  typeof window !== 'undefined' &&
  (window.matchMedia('(max-width: 768px)').matches || window.matchMedia('(pointer: coarse)').matches);

export function TempleBell({ className = '' }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [failed, setFailed] = useState(false);
  const { reducedMotion } = useAccessibility();
  const base = import.meta.env.BASE_URL || '/';
  // Plan rule: mobile disables heavy 3D - serve the Blender-rendered still.
  const staticOnly = failed || isMobileDevice();

  useEffect(() => {
    const host = hostRef.current;
    if (!host || staticOnly) return;

    let disposed = false;
    let cleanup: (() => void) | undefined;
    let started = false;

    const start = async () => {
      if (started || disposed) return;
      started = true;
      try {
        const THREE = await import('three');
        const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
        const { RGBELoader } = await import('three/examples/jsm/loaders/RGBELoader.js');
        if (disposed) return;

        const width = host.clientWidth;
        const height = host.clientHeight;
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(width, height);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 0.95;
        host.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 20);
        camera.position.set(0, 0.22, 2.0);
        camera.lookAt(0, 0.14, 0);

        const key = new THREE.DirectionalLight(0xfff2d9, 1.1);
        key.position.set(1.4, 2.2, 1.6);
        scene.add(key);
        scene.add(new THREE.AmbientLight(0x402a18, 0.5));

        const pmrem = new THREE.PMREMGenerator(renderer);
        const hdr = await new RGBELoader().loadAsync(`${base}env/brown_photostudio_03_1k.hdr`);
        scene.environment = pmrem.fromEquirectangular(hdr).texture;
        scene.environmentIntensity = 0.85;
        hdr.dispose();

        const gltf = await new GLTFLoader().loadAsync(`${base}models/bell-v6.glb`);
        if (disposed) return;
        const bell = gltf.scene;
        // Hang it: rotation origin at the very top of the hook/chain, bell
        // body below, so the sway pivots like a real hanging bell.
        const box = new THREE.Box3().setFromObject(bell);
        bell.position.x -= (box.min.x + box.max.x) / 2;
        bell.position.z -= (box.min.z + box.max.z) / 2;
        bell.position.y -= box.max.y;
        bell.position.y += 0.52; // raise pivot into frame
        scene.add(bell);

        // A bell on its axis is rotationally symmetric, so spinning it shows
        // nothing. It gently sways like a rung temple bell instead, and a
        // horizontal drag pushes the swing.
        let swing = 0;
        let swingVel = 0;
        let idlePhase = 0;
        let dragging = false;
        let lastX = 0;

        const onDown = (e: PointerEvent) => {
          dragging = true;
          lastX = e.clientX;
          renderer.domElement.setPointerCapture(e.pointerId);
          renderer.domElement.style.cursor = 'grabbing';
        };
        const onMove = (e: PointerEvent) => {
          if (!dragging) return;
          swingVel += (e.clientX - lastX) * 0.0022;
          lastX = e.clientX;
        };
        const onUp = () => {
          dragging = false;
          renderer.domElement.style.cursor = 'grab';
        };
        renderer.domElement.style.cursor = 'grab';
        renderer.domElement.style.touchAction = 'pan-y';
        renderer.domElement.addEventListener('pointerdown', onDown);
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);

        let raf = 0;
        let last = performance.now();
        let onScreen = true;
        const render = (now: number) => {
          const dt = Math.min((now - last) / 1000, 0.05);
          last = now;
          if (!reducedMotion) {
            idlePhase += dt;
            // pendulum pull back to centre + light damping
            swingVel += (-swing * 3.2 - swingVel * 0.6) * dt;
            swing += swingVel * dt;
          }
          const idle = reducedMotion ? 0 : 0.035 * Math.sin(idlePhase * 1.1);
          bell.rotation.z = swing + idle;
          renderer.render(scene, camera);
          raf = 0;
          if (onScreen && (!reducedMotion || dragging)) raf = requestAnimationFrame(render);
        };
        const kickOff = () => {
          if (!raf && onScreen) {
            last = performance.now();
            raf = requestAnimationFrame(render);
          }
        };
        // Plan rule: pause when offscreen.
        const pauseIO = new IntersectionObserver((entries) => {
          onScreen = entries.some((e) => e.isIntersecting);
          if (onScreen) kickOff();
        });
        pauseIO.observe(host);
        kickOff();
        // Reduced motion: keep drag responsive with on-demand frames.
        const kick = () => {
          if (reducedMotion) kickOff();
        };
        renderer.domElement.addEventListener('pointerdown', kick);

        cleanup = () => {
          pauseIO.disconnect();
          if (raf) cancelAnimationFrame(raf);
          renderer.domElement.removeEventListener('pointerdown', onDown);
          renderer.domElement.removeEventListener('pointerdown', kick);
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          pmrem.dispose();
          renderer.dispose();
          renderer.domElement.remove();
        };
      } catch {
        if (!disposed) setFailed(true);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          void start();
        }
      },
      { rootMargin: '300px' }
    );
    io.observe(host);

    return () => {
      disposed = true;
      io.disconnect();
      cleanup?.();
    };
  }, [base, reducedMotion, staticOnly]);

  if (staticOnly) {
    return (
      <div className={className} aria-hidden="true">
        <img
          src={`${base}models/brass-bell-fallback.webp`}
          alt=""
          loading="lazy"
          className="mx-auto h-64 w-auto opacity-90"
        />
      </div>
    );
  }

  return (
    <div
      ref={hostRef}
      className={className}
      role="img"
      aria-label="Interactive 3D brass temple bell - drag to rotate"
    />
  );
}
