import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment } from '@react-three/drei';

function RotatingModel({ url }) {
  const { scene } = useGLTF(url);
  const ref = useRef();
  const clock = useRef(0);
  useFrame(() => {
    if (!ref.current) return;
    clock.current += 0.01;
    // Slight idle rotation for subtle motion
    ref.current.rotation.y = Math.sin(clock.current) * 0.1;
  });
  return <primitive ref={ref} object={scene} scale={1.5} />;
}

export default function Car3DCanvas({ modelUrl }) {
  return (
    <div className="relative w-full h-[55vh] sm:h-[60vh] bg-white rounded-xl overflow-hidden shadow-lg">
      <Canvas camera={{ position: [2, 1, 3], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />
        <Suspense fallback={null}>
          <RotatingModel url={modelUrl} />
          <Environment preset="city" />
        </Suspense>
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}
