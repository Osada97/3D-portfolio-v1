import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Article } from "../../../_components/desktop/apps/oread/Article";
import { PROFILE } from "../../../_components/desktop/profile";
import { SitePage } from "../../../_components/desktop/site/SitePage";
import { getPost, getPosts } from "../../../_lib/posts";

type Props = PageProps<"/oread/[slug]">;

/** Builds a page for every post ahead of time. */
export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return { title: "Story not found" };

  return {
    title: post.title,
    description: post.subtitle,
    openGraph: {
      type: "article",
      siteName: "Oread",
      title: post.title,
      description: post.subtitle,
      publishedTime: post.isoDate,
      authors: [PROFILE.name],
    },
  };
}

export default function PostPage({ params }: Props) {
  return (
    // The slug is not known until a link is clicked, so it needs a boundary.
    <Suspense>
      <PostContent params={params} />
    </Suspense>
  );
}

async function PostContent({ params }: Pick<Props, "params">) {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  return (
    <SitePage progress>
      <Article post={post} />
    </SitePage>
  );
}
