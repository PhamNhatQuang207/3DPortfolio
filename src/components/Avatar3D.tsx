import { Suspense, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Center, Html, useProgress } from '@react-three/drei';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { MTLLoader } from 'three/examples/jsm/loaders/MTLLoader.js';
import { useLoader } from '@react-three/fiber';
import { motion } from 'framer-motion';
import { MathUtils, type Group } from 'three';
import useMediaQuery from '../hooks/useMediaQuery';
import { avatarAttention, attentionHandlers } from '../avatarAttention';

function Model({ objUrl, mtlUrl }: { objUrl: string; mtlUrl: string }) {
  // Load material (.mtl) file first
  const mtl = useLoader(MTLLoader, mtlUrl);

  // Load object (.obj) file and assign loaded materials to it
  const obj = useLoader(OBJLoader, objUrl, (loader) => {
    mtl.preload();
    loader.setMaterials(mtl);
  });

  return <primitive object={obj} />;
}

// 0 = sitting in the hero slot, 1 = docked as a medallion in the bottom-right corner
type Pose = { dock: number };

// Turns the bust toward the mouse; when idle it looks around, and once docked it faces the page content
function LookAt({
  pose,
  frameRef,
  reduceMotion,
  children,
}: {
  pose: RefObject<Pose>;
  frameRef: RefObject<HTMLDivElement | null>;
  reduceMotion: boolean;
  children: ReactNode;
}) {
  const ref = useRef<Group>(null);
  const pointer = useRef({ x: 0, y: 0, at: -Infinity });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') pointer.current = { x: e.clientX, y: e.clientY, at: performance.now() };
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame((state, delta) => {
    const group = ref.current;
    const frame = frameRef.current;
    if (!group || !frame) return;

    // Idle: slow look-around in the hero, blending to "reading the page" (turned left, slightly down) when docked
    const sway = reduceMotion ? 0 : Math.sin(state.clock.elapsedTime * 0.4) * 0.35;
    let yaw = MathUtils.lerp(sway, -0.6, pose.current.dock);
    let pitch = MathUtils.lerp(0, 0.12, pose.current.dock);

    const p = pointer.current;
    if (!reduceMotion && performance.now() - p.at < 4000) {
      const r = frame.getBoundingClientRect();
      yaw = MathUtils.clamp((p.x - (r.left + r.width / 2)) / (window.innerWidth / 2), -1, 1) * 0.7;
      pitch = MathUtils.clamp((p.y - (r.top + r.height / 2)) / (window.innerHeight / 2), -1, 1) * 0.3;
    }
    if (avatarAttention.active) pitch += 0.15;

    group.rotation.y = MathUtils.damp(group.rotation.y, yaw, 4, delta);
    group.rotation.x = MathUtils.damp(group.rotation.x, pitch, 4, delta);
    group.scale.setScalar(MathUtils.damp(group.scale.x, avatarAttention.active ? 1.08 : 1, 6, delta));
  });

  return <group ref={ref}>{children}</group>;
}

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div role="status" className="flex flex-col items-center gap-3 text-eggshell/70 text-xs tracking-wide whitespace-nowrap">
        <div className="h-[2px] w-32 bg-eggshell/15 overflow-hidden rounded-full">
          <div className="h-full bg-gold transition-[width] duration-200" style={{ width: `${progress}%` }} />
        </div>
        Loading model {Math.round(progress)}%
      </div>
    </Html>
  );
}

const smoothstep = (t: number) => t * t * (3 - 2 * t);

/**
 * The avatar lives in a fixed overlay that tracks `slotRef` (an empty box in the hero) while the hero is
 * on screen, then shrinks into a corner medallion linking to Contact as you scroll on.
 * The frame is moved with transform only; the Canvas measures offsetSize so CSS scaling doesn't re-render at a smaller size.
 */
export default function Avatar3D({ slotRef }: { slotRef: RefObject<HTMLDivElement | null> }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const discRef = useRef<HTMLDivElement>(null);
  const modelRef = useRef<HTMLDivElement>(null);
  const pose = useRef<Pose>({ dock: 0 });
  const [docked, setDocked] = useState(false);
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const small = useMediaQuery('(max-width: 639px)');

  useEffect(() => {
    const frame = frameRef.current;
    const disc = discRef.current;
    const model = modelRef.current;
    const slot = slotRef.current;
    if (!frame || !disc || !model || !slot) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const s = slot.getBoundingClientRect();
      const e = smoothstep(MathUtils.clamp(window.scrollY / (window.innerHeight * 0.6), 0, 1));
      const size = small ? 72 : 108;
      const margin = small ? 16 : 28;
      const scale = MathUtils.lerp(1, size / s.width, e);
      const x = MathUtils.lerp(s.left, window.innerWidth - size - margin, e);
      const y = MathUtils.lerp(s.top, window.innerHeight - size - margin, e);

      frame.style.width = frame.style.height = `${s.width}px`;
      frame.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
      frame.style.setProperty('--inv-scale', String(1 / scale));
      // Below the hero's text bar while in the hero; above all sections once it starts docking
      frame.style.zIndex = e > 0.2 ? '50' : '10';
      // 75% radius covers the whole square (no clipping) in the hero; 50% is the medallion's edge
      model.style.clipPath = e > 0 ? `circle(${MathUtils.lerp(75, 50, e)}% at 50% 50%)` : '';
      disc.style.opacity = String(MathUtils.clamp((e - 0.4) / 0.5, 0, 1));
      pose.current.dock = e;
      setDocked(e > 0.95);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const ro = new ResizeObserver(schedule);
    ro.observe(slot);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      ro.disconnect();
    };
  }, [slotRef, small, pose]);

  return createPortal(
    <div ref={frameRef} className="fixed top-0 left-0 origin-top-left pointer-events-none" style={{ width: 0, height: 0 }}>
      <div ref={discRef} className="avatar-disc absolute inset-0 rounded-full bg-ink opacity-0" />
      <motion.div
        ref={modelRef}
        role="img"
        aria-label="3D model of Quang"
        className="absolute inset-0"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]} resize={{ offsetSize: true }}>
          <Suspense fallback={<Loader />}>
            <Environment preset="studio" />
            <ambientLight intensity={0.8} />
            <directionalLight position={[5, 10, 5]} intensity={1.2} color="#FFE9CC" />
            <directionalLight position={[-5, 5, -5]} intensity={0.5} />

            <Float enabled={!reduceMotion} speed={1.5} rotationIntensity={0.15} floatIntensity={0.6}>
              <LookAt pose={pose} frameRef={frameRef} reduceMotion={reduceMotion}>
                {/* Center automatically centers the geometry and scales it uniformly */}
                <Center scale={1.8}>
                  <Model
                    objUrl="/object/Meshy_AI__0527184256_texture.obj"
                    mtlUrl="/object/Meshy_AI__0527184256_texture.mtl"
                  />
                </Center>
              </LookAt>
            </Float>
          </Suspense>
        </Canvas>
      </motion.div>
      <a
        href="#contact"
        aria-label="Contact Quang"
        aria-hidden={!docked}
        tabIndex={docked ? 0 : -1}
        className={`avatar-link absolute inset-0 rounded-full ${docked ? 'pointer-events-auto cursor-pointer' : ''}`}
        {...attentionHandlers}
      />
    </div>,
    document.body,
  );
}
