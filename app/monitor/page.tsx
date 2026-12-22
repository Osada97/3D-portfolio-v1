import { Suspense } from "react";
import SceneLoader from "../_components/three/SceneLoader";
import { getPosts } from "../_lib/posts";

export default async function MonitorPage({
  searchParams,
}: PageProps<"/monitor">) {
  return (
    <div className="fixed inset-0">
      <Suspense fallback={<div className="h-full w-full bg-backdrop" />}>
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
  const [{ debug }, posts] = await Promise.all([searchParams, getPosts()]);
  return <SceneLoader debug={debug === "true"} posts={posts} />;
}
