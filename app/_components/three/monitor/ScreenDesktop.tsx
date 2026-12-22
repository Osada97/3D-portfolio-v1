import type { ReactNode } from "react";
import { Html } from "@react-three/drei";
import { SCREEN } from "../constants";

const DESKTOP_WIDTH_PX = 1920;
const PX_PER_METRE = 40;
const scale = SCREEN.width / (DESKTOP_WIDTH_PX / PX_PER_METRE);

export const ScreenDesktop = ({ children }: { children: ReactNode }) => {
  const [x, y, z] = SCREEN.center;
  return (
    <Html
      transform
      occlude="blending"
      zIndexRange={[100, 0]}
      position={[x, y, z + 0.0005]}
      scale={scale}
    >
      {children}
    </Html>
  );
};
