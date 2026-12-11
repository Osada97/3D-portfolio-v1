"use client";

import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { Monitor } from "./monitor/Monitor";
import { DebugControls } from "./debug/DebugControls";
import { Leva } from "leva";
import { FlatScreen } from "./monitor/FlatScreen";

export default function Experience({ debug }: { debug: boolean }) {
  return (
    <>
      <Leva hidden={!debug} />
      <Canvas camera={{ fov: 40 }}>
        <Environment preset="city" />
        <Monitor screen3D={debug} />
        <DebugControls debug={debug} />
      </Canvas>
      {!debug && <FlatScreen />}
    </>
  );
}
