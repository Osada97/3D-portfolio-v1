import SceneLoader from "../_components/three/SceneLoader";

export default async function MonitorPage({
  searchParams,
}: PageProps<"/monitor">) {
  const { debug } = await searchParams;
  return (
    <div className="fixed inset-0">
      <SceneLoader debug={debug === "true"} />
    </div>
  );
}
