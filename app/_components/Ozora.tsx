"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState, type ReactNode } from "react";
import { PostsContext } from "./desktop/apps/oread/PostsContext";
import type { Post } from "./desktop/apps/oread/types";
import { OsProvider } from "./desktop/os/OsProvider";
import SceneLoader from "./three/SceneLoader";

type Props = { posts: Post[]; children: ReactNode };

/** Everything that stays alive while you move between OZORA's pages. */
export function Ozora({ posts, children }: Props) {
  return (
    <PostsContext value={posts}>
      <OsProvider>
        {/* The URL's ?debug=true is only known in the browser. */}
        <Suspense fallback={<div className="fixed inset-0 bg-backdrop" />}>
          <Scene />
        </Suspense>
        {children}
      </OsProvider>
    </PostsContext>
  );
}

function Scene() {
  const searchParams = useSearchParams();
  // Read once: changing the view later would build the desktop again.
  const [debug] = useState(() => searchParams.get("debug") === "true");

  return (
    <div className="fixed inset-0 isolate">
      <SceneLoader debug={debug} />
    </div>
  );
}
