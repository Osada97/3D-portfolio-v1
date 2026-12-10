"use client";

import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { Monitor } from "./monitor/Monitor";
import { DebugControls } from "./debug/DebugControls";
import { Leva } from "leva";

export default function Experience({ debug }: { debug: boolean }) {
  return (
    <>
      <Leva hidden={!debug} />
      <Canvas camera={{ fov: 40 }}>
        <Environment preset="city" />
        <Monitor />
        <DebugControls debug={debug} />
      </Canvas>
    </>
  );
}
