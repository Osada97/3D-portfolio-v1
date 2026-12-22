"use client";

import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { Monitor } from "./monitor/Monitor";
import { DebugControls } from "./debug/DebugControls";
import { Leva } from "leva";
import { FlatScreen } from "./monitor/FlatScreen";
import { Desktop } from "../desktop/Desktop";
import type { Post } from "../desktop/apps/oread/types";

export type ExperienceProps = { debug: boolean; posts: Post[] };

export default function Experience({ debug, posts }: ExperienceProps) {
  const desktop = <Desktop posts={posts} />;

  return (
    <>
      <Leva hidden={!debug} />
      <Canvas camera={{ fov: 40 }}>
        <Environment preset="city" />
        <Monitor screen={debug && desktop} />
        <DebugControls debug={debug} />
      </Canvas>
      {!debug && <FlatScreen>{desktop}</FlatScreen>}
    </>
  );
}
