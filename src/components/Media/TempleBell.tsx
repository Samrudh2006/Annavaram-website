import { useEffect, useRef, useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';

/**
 * Stage D - the brass temple bell (Ghanta) under the hero.
 *
 * The bell mesh is an original procedural model (lathe + hanging ring)
 * generated in-repo, exported as GLB - no third-party model licence needed.
 * Environment lighting uses the CC0 HDRI "brown_photostudio_03" from
 * Poly Haven (https://polyhaven.com/a/brown_photostudio_03, CC0 - no
 * attribution required, credit kept here for provenance).
 *
 * Cost decides the default. The still is 16KB and reads better at this size
 * than the model does; the 3D path is 773KB of three.js plus a 1.5MB HDR and a
 * 1.3MB GLB (about 790KB over the wire, 3.7MB decoded). So:
 *
 * - The still renders on every visit, cold, with no three.js request at all.
 * - three.js and the model load only after an explicit "Turn the bell" tap.
 * - The still stays behind the canvas as a poster, and if the model's own
 *   textures fail to load the canvas is dropped and the still remains, so a
 *   visitor never sees an untextured white bell.
 * - Reduced motion: a single static frame is rendered (no animation loop).
 * - Mobile keeps the still only: it is the same image, and the tap would cost
 *   a phone visitor the whole download for a drag gesture.
 */
const isMobileDevice = () =>
  typeof window !== 'undefined' &&
  (window.matchMedia('(max-width: 768px)').matches || window.matchMedia('(pointer: coarse)').matches);

export function TempleBell({ className = '' }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [failed, setFailed] = useState(false);
  const [wanted, setWanted] = useState(false);
  const [ready, setReady] = useState(false);
  const { reducedMotion } = useAccessibility();
  const base = import.meta.env.BASE_URL || '/';
  const canOffer3d = !isMobileDevice();
  const show3d = wanted && !failed && canOffer3d;

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !show3d) return;

    let disposed = false;
    let cleanup: (() => void) | undefined;

    const start = async () => {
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
        renderer.toneMappingExposure = 1.15;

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
        scene.environmentIntensity = 1.0;
        hdr.dispose();

        const gltf = await new GLTFLoader().loadAsync(`${base}models/bell-v6.glb`);
        if (disposed) return;

        // A model whose textures failed to decode renders as a plain white
        // silhouette. Any missing map keeps the still and drops the canvas: a
        // finished still beats an untextured bell.
        let textured = 0;
        let missing = 0;
        gltf.scene.traverse((obj) => {
          const mesh = obj as unknown as { material?: { map?: { image?: { width?: number } } } };
          const map = mesh.material?.map;
          if (!map) return;
          if (map.image && (map.image.width ?? 0) > 0) textured += 1;
          else missing += 1;
        });
        if (missing > 0) {
          pmrem.dispose();
          renderer.dispose();
          setFailed(true);
          return;
        }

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
        let shown = false;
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
          if (!shown) {
            shown = true;
            // First real frame is on screen: reveal the canvas over the poster.
            host.appendChild(renderer.domElement);
            setReady(true);
          }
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

    void start();

    return () => {
      disposed = true;
      cleanup?.();
      setReady(false);
    };
  }, [base, reducedMotion, show3d]);

  return (
    <div className={`relative ${className}`}>
      {/* The still is the default, the poster under the canvas, and the fallback. */}
      <img
        src={`${base}models/brass-bell-fallback.webp`}
        alt="Brass temple bell hanging from its chain"
        loading="lazy"
        width={640}
        height={640}
        className={`h-full w-full object-contain transition-opacity duration-500 ${ready ? 'opacity-0' : 'opacity-90'}`}
      />
      <div
        ref={hostRef}
        className="absolute inset-0"
        role={ready ? 'img' : undefined}
        aria-label={ready ? 'Interactive 3D brass temple bell - drag to rotate' : undefined}
        aria-hidden={ready ? undefined : true}
      />
      {canOffer3d && !wanted && !failed && (
        <button
          type="button"
          onClick={() => setWanted(true)}
          className="absolute inset-x-0 bottom-0 mx-auto w-max rounded-md border border-[#F5A623]/60 bg-[#2E0B14]/80 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-[#F5A623] backdrop-blur-sm transition-colors hover:bg-[#2E0B14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
        >
          Turn the bell
        </button>
      )}
    </div>
  );
}
