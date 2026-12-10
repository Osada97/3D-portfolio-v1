import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
import * as THREE from "three";
import { SCREEN } from "../monitor/Monitor";

const BEZEL_MARGIN = 1.06;

export const ScreenCamera = () => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const size = useThree((s) => s.size);

  useEffect(() => {
    const aspect = size.width / size.height;
    const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);

    const disForHeight = SCREEN.height / 2 / Math.tan(halfFov);
    const distForWidth = SCREEN.width / 2 / (Math.tan(halfFov) * aspect);
    const distance = Math.max(disForHeight, distForWidth) * BEZEL_MARGIN;

    const [x, y, z] = SCREEN.center;
    camera.position.set(x, y, z + distance);
    camera.lookAt(x, y, z);
  }, [camera, size]);

  return null;
};
