"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import { Monitor, MONITOR_CENTER } from "./monitor/Monitor";

export default function Experience() {
  return (
    <Canvas camera={{ position: [0, 0.3, 0.85], fov: 40 }}>
      <Environment preset="city" />
      <Monitor />
      <OrbitControls target={MONITOR_CENTER} />
    </Canvas>
  );
}
