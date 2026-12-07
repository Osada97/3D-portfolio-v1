"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

export default function Experience() {
  return (
    <Canvas flat camera={{ position: [0, 0, 3], fov: 45 }} dpr={[1, 2]}>
      <color attach="background" args={["#050505"]} />

      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color="#ff0000" />
      </mesh>

      <OrbitControls />
    </Canvas>
  );
}
