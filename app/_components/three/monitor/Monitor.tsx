import type { ReactNode } from "react";
import { useGLTF } from "@react-three/drei";
import { ScreenDesktop } from "./ScreenDesktop";

export function Monitor({ screen }: { screen?: ReactNode }) {
  const { scene } = useGLTF("/models/monitor.glb");

  return (
    <group>
      <primitive object={scene} />
      {screen && <ScreenDesktop>{screen}</ScreenDesktop>}
    </group>
  );
}

useGLTF.preload("/models/monitor.glb");
