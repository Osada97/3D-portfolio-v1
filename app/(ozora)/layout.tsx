import { Ozora } from "../_components/Ozora";
import { getPostSummaries } from "../_lib/posts";

/**
 * Holds the 3D scene and the desktop. Next.js keeps a layout when you move
 * between its pages, so the monitor model is loaded once and the open windows
 * stay open. The pages are drawn on top of the scene.
 */
export default async function OzoraLayout({ children }: LayoutProps<"/">) {
  return <Ozora posts={await getPostSummaries()}>{children}</Ozora>;
}
