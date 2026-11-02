import { useMemo, useRef, type ReactNode, type RefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { useInView, useScroll, type MotionValue } from 'framer-motion';
import { CatmullRomCurve3, MathUtils, Vector3, type Group } from 'three';
import useMediaQuery from '../hooks/useMediaQuery';
import { CINNABAR, EGGSHELL, GOLD, INK } from '../palette';

// Glossy clear-coated paint, like a lacquer panel
function Lacquer({ color }: { color: string }) {
  return <meshPhysicalMaterial color={color} roughness={0.35} clearcoat={1} clearcoatRoughness={0.08} />;
}

function Gold() {
  return <meshStandardMaterial color={GOLD} metalness={1} roughness={0.28} />;
}

// The cat from "Cat on a Desk", sitting and facing the viewer
function Cat() {
  const tail = useMemo(
    () => new CatmullRomCurve3([
      new Vector3(0.3, -0.5, -0.25),
      new Vector3(0.62, -0.38, -0.15),
      new Vector3(0.72, 0.0, -0.05),
      new Vector3(0.6, 0.38, 0.02),
      new Vector3(0.66, 0.52, 0.05),
    ]),
    [],
  );

  return (
    <group>
      <mesh scale={[1, 1.12, 0.85]}><sphereGeometry args={[0.5, 48, 48]} /><Lacquer color={EGGSHELL} /></mesh>
      <mesh position={[0, 0.8, 0.05]} scale={[1.08, 0.95, 1]}><sphereGeometry args={[0.36, 48, 48]} /><Lacquer color={EGGSHELL} /></mesh>
      {[-1, 1].map((s) => (
        <group key={s}>
          {/* ear with a cinnabar inner */}
          <mesh position={[s * 0.22, 1.12, 0.02]} rotation={[0, 0, -s * 0.32]}><coneGeometry args={[0.15, 0.34, 4]} /><Lacquer color={EGGSHELL} /></mesh>
          <mesh position={[s * 0.215, 1.1, 0.075]} rotation={[0, 0, -s * 0.32]}><coneGeometry args={[0.085, 0.22, 4]} /><Lacquer color={CINNABAR} /></mesh>
          {/* almond gold eyes */}
          <mesh position={[s * 0.14, 0.84, 0.32]} rotation={[0, 0, s * 0.35]} scale={[1.5, 0.9, 0.6]}><sphereGeometry args={[0.048, 24, 24]} /><Gold /></mesh>
          {/* whiskers */}
          {[-0.06, 0.03].map((dy) => (
            <mesh key={dy} position={[s * 0.3, 0.71 + dy, 0.3]} rotation={[0, 0, Math.PI / 2 + s * dy * 3]}><cylinderGeometry args={[0.006, 0.006, 0.32, 6]} /><Gold /></mesh>
          ))}
          {/* front paws */}
          <mesh position={[s * 0.16, -0.52, 0.32]} scale={[1, 0.6, 1.3]}><sphereGeometry args={[0.12, 24, 24]} /><Lacquer color={EGGSHELL} /></mesh>
        </group>
      ))}
      <mesh position={[0, 0.74, 0.36]} scale={[1.3, 0.9, 1]}><sphereGeometry args={[0.035, 16, 16]} /><Lacquer color={CINNABAR} /></mesh>
      <mesh position={[0, 0.5, 0.02]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.27, 0.03, 12, 48]} /><Gold /></mesh>
      <mesh><tubeGeometry args={[tail, 48, 0.065, 16]} /><Lacquer color={EGGSHELL} /></mesh>
    </group>
  );
}

// For FitTrack: black-lacquer plates on a gold bar
function Dumbbell() {
  return (
    <group rotation={[0, 0, Math.PI / 2]}>
      <mesh><cylinderGeometry args={[0.05, 0.05, 1.7, 24]} /><Gold /></mesh>
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh position={[0, s * 0.5, 0]}><cylinderGeometry args={[0.36, 0.36, 0.16, 6]} /><Lacquer color={INK} /></mesh>
          <mesh position={[0, s * 0.66, 0]}><cylinderGeometry args={[0.28, 0.28, 0.14, 6]} /><Lacquer color={CINNABAR} /></mesh>
          <mesh position={[0, s * 0.8, 0]}><cylinderGeometry args={[0.08, 0.08, 0.1, 24]} /><Gold /></mesh>
        </group>
      ))}
    </group>
  );
}

// Gold bamboo with eggshell leaves, after the print on Quang's shirt
function Bamboo() {
  // [x, y, z-rotation]: two leaves sprouting right from the top node, two left from the middle
  const leaves: [number, number, number][] = [
    [0.3, 0.75, -0.95],
    [0.38, 0.55, -1.55],
    [-0.3, 0.05, 0.95],
    [-0.38, -0.12, 1.6],
  ];
  return (
    <group rotation={[0, 0, -0.2]}>
      {[-0.55, 0, 0.55].map((y) => (
        <group key={y}>
          <mesh position={[0, y, 0]}><cylinderGeometry args={[0.07, 0.075, 0.52, 24]} /><Gold /></mesh>
          <mesh position={[0, y + 0.27, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.078, 0.018, 12, 32]} /><Gold /></mesh>
        </group>
      ))}
      {leaves.map(([x, y, rot], i) => (
        <mesh key={i} position={[x, y, 0.05]} rotation={[0.3, 0, rot]} scale={[0.075, 0.42, 0.02]}>
          <sphereGeometry args={[1, 24, 24]} />
          <Lacquer color={EGGSHELL} />
        </mesh>
      ))}
    </group>
  );
}

// Vietnamese phin coffee: gold drip filter on a glass of coffee over condensed milk
function Phin() {
  return (
    <group position={[0, -0.25, 0]}>
      <mesh><cylinderGeometry args={[0.32, 0.27, 0.72, 48, 1, true]} /><meshPhysicalMaterial color={EGGSHELL} transparent opacity={0.22} roughness={0.05} clearcoat={1} side={2} /></mesh>
      <mesh position={[0, 0.05, 0]}><cylinderGeometry args={[0.295, 0.27, 0.5, 48]} /><Lacquer color="#3A1D10" /></mesh>
      <mesh position={[0, -0.27, 0]}><cylinderGeometry args={[0.27, 0.265, 0.14, 48]} /><Lacquer color={EGGSHELL} /></mesh>
      <mesh position={[0, 0.38, 0]}><cylinderGeometry args={[0.44, 0.44, 0.03, 48]} /><Gold /></mesh>
      <mesh position={[0, 0.57, 0]}><cylinderGeometry args={[0.28, 0.25, 0.36, 48]} /><Gold /></mesh>
      <mesh position={[0, 0.77, 0]}><cylinderGeometry args={[0.31, 0.31, 0.04, 48]} /><Gold /></mesh>
      <mesh position={[0, 0.83, 0]}><sphereGeometry args={[0.06, 24, 24]} /><Gold /></mesh>
    </group>
  );
}

// Turns an object as the section scrolls past; the motion follows the reader instead of looping on its own
function Turn({
  progress,
  reduceMotion,
  phase,
  children,
}: {
  progress: MotionValue<number>;
  reduceMotion: boolean;
  phase: number;
  children: ReactNode;
}) {
  const ref = useRef<Group>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    const target = phase + (reduceMotion ? 0 : (progress.get() - 0.5) * Math.PI * 0.7);
    ref.current.rotation.y = MathUtils.damp(ref.current.rotation.y, target, 5, delta);
  });
  return <group ref={ref} rotation={[0, phase, 0]}>{children}</group>;
}

function Objects({ progress, reduceMotion }: { progress: MotionValue<number>; reduceMotion: boolean }) {
  const { width: w, height: h } = useThree((s) => s.viewport);
  const unit = Math.min(w * 0.11, h * 0.1);
  // Portrait screens: push objects into the corners, clear of the centered heading and text
  const [ax, ay] = w < h ? [0.36, 0.42] : [0.36, 0.3];
  const items = [
    { key: 'cat', at: [-ax, ay], tilt: [0.1, 0, 0.05], phase: 0.25, node: <Cat /> },
    { key: 'phin', at: [ax, ay], tilt: [0.25, 0, -0.1], phase: 0, node: <Phin /> },
    { key: 'bamboo', at: [-ax, -ay], tilt: [0.1, 0, 0.2], phase: -0.4, node: <Bamboo /> },
    { key: 'dumbbell', at: [ax, -ay], tilt: [0.5, 0, 0.35], phase: 0.6, node: <Dumbbell /> },
  ] as const;

  return items.map(({ key, at, tilt, phase, node }) => (
    <group key={key} position={[at[0] * w, at[1] * h, 0]} rotation={[...tilt]} scale={unit}>
      <Turn progress={progress} reduceMotion={reduceMotion} phase={phase}>{node}</Turn>
    </group>
  ));
}

export default function AboutDecor({ sectionRef }: { sectionRef: RefObject<HTMLElement | null> }) {
  const inView = useInView(sectionRef);
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });

  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 10], fov: 35 }} dpr={[1, 2]} frameloop={inView ? 'always' : 'never'}>
        <Environment preset="studio" />
        <ambientLight intensity={0.4} />
        <directionalLight position={[4, 6, 6]} intensity={1.4} color="#FFE9CC" />
        <directionalLight position={[-6, -2, 4]} intensity={0.4} color="#F1C6B0" />
        <Objects progress={scrollYProgress} reduceMotion={reduceMotion} />
      </Canvas>
    </div>
  );
}
