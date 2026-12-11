import { useGLTF } from "@react-three/drei";
import { ScreenDesktop } from "./ScreenDesktop";

export function Monitor({ screen3D = false }: { screen3D?: boolean }) {
  const { scene } = useGLTF("/models/monitor.glb");

  return (
    <group>
      <primitive object={scene} />
      {screen3D && <ScreenDesktop />}
    </group>
  );
}

useGLTF.preload("/models/monitor.glb");
