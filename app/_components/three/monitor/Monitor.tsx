import { useGLTF } from "@react-three/drei";

export const MONITOR_CENTER: [number, number, number] = [0, 0.22, 0];

export function Monitor() {
  const { scene } = useGLTF("/models/monitor.glb");

  return (
    <group>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload("/models/monitor.glb");
