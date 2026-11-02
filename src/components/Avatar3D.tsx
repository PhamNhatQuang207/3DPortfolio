import { Suspense, useRef, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Float, Center, Html, useProgress } from '@react-three/drei';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { MTLLoader } from 'three/examples/jsm/loaders/MTLLoader.js';
import { useLoader } from '@react-three/fiber';
import { useInView } from 'framer-motion';
import type { Group } from 'three';
import useMediaQuery from '../hooks/useMediaQuery';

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

// Spins the model itself so idle rotation works without OrbitControls (touch devices)
function Spin({ enabled, children }: { enabled: boolean; children: ReactNode }) {
  const ref = useRef<Group>(null);
  useFrame((_, delta) => {
    if (enabled && ref.current) ref.current.rotation.y += delta * 0.19; // matches the previous OrbitControls autoRotateSpeed of 1.8
  });
  return <group ref={ref}>{children}</group>;
}

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div role="status" className="flex flex-col items-center gap-3 text-[#D7E2EA]/70 text-xs uppercase tracking-widest whitespace-nowrap">
        <div className="h-[2px] w-32 bg-[#D7E2EA]/15 overflow-hidden rounded-full">
          <div className="h-full bg-[#D7E2EA]/70 transition-[width] duration-200" style={{ width: `${progress}%` }} />
        </div>
        Loading model {Math.round(progress)}%
      </div>
    </Html>
  );
}

export default function Avatar3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef);
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  // Drag-to-rotate only with a mouse: on touch, OrbitControls sets touch-action:none and traps page scroll
  const canDrag = useMediaQuery('(pointer: fine)');

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={`3D model of Quang${canDrag ? '. Drag to rotate.' : ''}`}
      className={`w-full aspect-square relative ${canDrag ? 'cursor-grab active:cursor-grabbing' : ''}`}
    >
      {/* Stop rendering while scrolled out of view to save GPU/battery */}
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]} frameloop={inView ? 'always' : 'never'}>
        <Suspense fallback={<Loader />}>
          <Environment preset="studio" />
          <ambientLight intensity={0.8} />
          <directionalLight position={[5, 10, 5]} intensity={1.2} />
          <directionalLight position={[-5, 5, -5]} intensity={0.5} />

          <Float enabled={!reduceMotion} speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
            <Spin enabled={!reduceMotion}>
              {/* Center automatically centers the geometry and scales it uniformly */}
              <Center scale={1.8}>
                <Model
                  objUrl="/object/Meshy_AI__0527184256_texture.obj"
                  mtlUrl="/object/Meshy_AI__0527184256_texture.mtl"
                />
              </Center>
            </Spin>
          </Float>

          {/* Controls: rotation only — no zoom, pan, or key controls */}
          {canDrag && (
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              enableDamping={true}
              dampingFactor={0.05}
            />
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}
