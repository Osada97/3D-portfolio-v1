import { Suspense } from "react";
import SceneLoader from "../_components/three/SceneLoader";

export default async function MonitorPage({
  searchParams,
}: PageProps<"/monitor">) {
  return (
    <div className="fixed inset-0">
      <Suspense fallback={<div className="h-full w-full bg-[#050505]" />}>
        <MonitorScene searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function MonitorScene({
  searchParams,
}: {
  searchParams: PageProps<"/monitor">["searchParams"];
}) {
  const { debug } = await searchParams;
  return <SceneLoader debug={debug === "true"} />;
}
