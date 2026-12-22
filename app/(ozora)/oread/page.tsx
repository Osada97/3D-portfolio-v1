import { Feed } from "../../_components/desktop/apps/oread/Feed";
import { SitePage } from "../../_components/desktop/site/SitePage";
import { getPostSummaries } from "../../_lib/posts";

export default async function OreadPage() {
  return (
    <SitePage>
      <Feed posts={await getPostSummaries()} />
    </SitePage>
  );
}
