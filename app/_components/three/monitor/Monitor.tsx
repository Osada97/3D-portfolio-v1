import { useGLTF } from "@react-three/drei";
import { ScreenDesktop } from "./ScreenDesktop";

export function Monitor() {
  const { scene } = useGLTF("/models/monitor.glb");

  return (
    <group>
      <primitive object={scene} />
      <ScreenDesktop />
    </group>
  );
}

useGLTF.preload("/models/monitor.glb");
