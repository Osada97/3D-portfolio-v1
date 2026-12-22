"use client";
import dynamic from "next/dynamic";
import type { ExperienceProps } from "./Experience";

const Experience = dynamic(() => import("./Experience"), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-backdrop" />,
});

export default function SceneLoader(props: ExperienceProps) {
  return <Experience {...props} />;
}
