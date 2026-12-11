import { OrbitControls, Stats } from "@react-three/drei";
import { useControls } from "leva";
import { ScreenCamera } from "../camera/ScreenCamera";
import { SCREEN } from "../constants";

export function DebugControls({ debug }: { debug: boolean }) {
  const { orbitControls, axes, grid, stats } = useControls("Debug", {
    orbitControls: false,
    axes: false,
    grid: false,
    stats: false,
  });

  return (
    <>
      {debug && orbitControls ? (
        <OrbitControls target={SCREEN.center} />
      ) : (
        <ScreenCamera />
      )}
      {debug && axes ? <axesHelper args={[0.5]} /> : null}
      {debug && grid ? <gridHelper args={[10, 10]} /> : null}
      {debug && stats ? <Stats /> : null}
    </>
  );
}
