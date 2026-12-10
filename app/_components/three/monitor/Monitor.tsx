import { useGLTF } from "@react-three/drei";

export const SCREEN = {
  center: [0, 0.2596, 0.0063] as [number, number, number],
  width: 0.527,
  height: 0.2965,
};

export function Monitor() {
  const { scene } = useGLTF("/models/monitor.glb");

  return (
    <group>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload("/models/monitor.glb");
