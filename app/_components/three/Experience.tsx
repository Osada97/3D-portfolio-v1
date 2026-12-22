"use client";

import { Suspense, useState } from "react";
import { createPortal } from "react-dom";
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { Monitor } from "./monitor/Monitor";
import { DebugControls } from "./debug/DebugControls";
import { Leva } from "leva";
import { FlatScreen } from "./monitor/FlatScreen";
import { Desktop } from "../desktop/Desktop";

export type ExperienceProps = {
  debug: boolean;
  /** True while a full-screen site hides the scene. */
  covered: boolean;
};

export default function Experience({ debug, covered }: ExperienceProps) {
  // Debug mode: the place on the 3D monitor where the desktop is drawn. A
  // portal is needed, because React context does not reach inside the canvas.
  const [screen, setScreen] = useState<HTMLElement | null>(null);

  return (
    <>
      <Leva hidden={!debug} />
      {/* The canvas pauses while its model loads. Without its own boundary,
          React would hide the desktop as well until the model is ready. */}
      <Suspense fallback={null}>
        {/* Nobody sees the scene behind a site, so stop drawing every frame. */}
        <Canvas camera={{ fov: 40 }} frameloop={covered ? "demand" : "always"}>
          <Environment preset="city" />
          <Monitor screen={debug && <div ref={setScreen} />} />
          <DebugControls debug={debug} />
        </Canvas>
      </Suspense>
      {!debug && (
        <FlatScreen>
          <Desktop />
        </FlatScreen>
      )}
      {screen && createPortal(<Desktop />, screen)}
    </>
  );
}
