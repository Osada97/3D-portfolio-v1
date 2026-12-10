"use client";
import dynamic from "next/dynamic";

const Experience = dynamic(() => import("./Experience"), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-[#050505]" />,
});

export default function SceneLoader({ debug }: { debug: boolean }) {
  return <Experience debug={debug} />;
}
