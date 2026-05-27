import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Float, Center } from '@react-three/drei';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { MTLLoader } from 'three/examples/jsm/loaders/MTLLoader.js';
import { useLoader } from '@react-three/fiber';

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

export default function Avatar3D() {
  return (
    <div className="w-full aspect-square cursor-grab active:cursor-grabbing relative">
      {/* Set flat camera so OrbitControls can rotate without clipping, disable zoom completely */}
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <Suspense fallback={null}>
          <Environment preset="studio" />
          <ambientLight intensity={0.8} />
          <directionalLight position={[5, 10, 5]} intensity={1.2} />
          <directionalLight position={[-5, 5, -5]} intensity={0.5} />
          
          <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
            {/* Center automatically centers the geometry and scales it uniformly */}
            <Center scale={1.8}>
              <Model 
                objUrl="/object/Meshy_AI__0527184256_texture.obj" 
                mtlUrl="/object/Meshy_AI__0527184256_texture.mtl" 
              />
            </Center>
          </Float>
          
          {/* Controls: Enable standard rotation, completely disable zooming, panning, and key controls */}
          <OrbitControls 
            enableZoom={false} 
            enablePan={false} 
            enableDamping={true}
            dampingFactor={0.05}
            autoRotate 
            autoRotateSpeed={1.8} 
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
