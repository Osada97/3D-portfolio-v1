import SceneLoader from "../_components/three/SceneLoader";

export default function Monitor() {
  return (
    <div className="fixed inset-0">
      <SceneLoader />
    </div>
  );
}
