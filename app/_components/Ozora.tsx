"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState, type ReactNode } from "react";
import { PostsContext } from "./desktop/apps/oread/PostsContext";
import type { PostSummary } from "./desktop/apps/oread/types";
import { getDockButton } from "./desktop/os/dockPosition";
import { OsProvider, useOsActions, useOsState } from "./desktop/os/OsProvider";
import { SCENE_ATTRIBUTE } from "./desktop/site/constants";
import SceneLoader from "./three/SceneLoader";

type Props = { posts: PostSummary[]; children: ReactNode };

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

/** The monitor. It is switched off while a site covers it. */
function Scene() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  // Read once: changing the view later would build the desktop again.
  const [debug] = useState(() => searchParams.get("debug") === "true");
  const { activeSite } = useOsState();
  const { visit } = useOsActions();

  const search = searchParams.toString();
  const url = search ? `${pathname}?${search}` : pathname;
  useEffect(() => visit(url), [visit, url]);

  // Back from a site: give the keyboard to the button of that site.
  useEffect(() => {
    if (!activeSite) return;
    return () => getDockButton(activeSite)?.focus({ preventScroll: true });
  }, [activeSite]);

  return (
    <div
      {...{ [SCENE_ATTRIBUTE]: "" }}
      inert={activeSite !== null}
      className="fixed inset-0 isolate"
    >
      <SceneLoader debug={debug} covered={activeSite !== null} />
    </div>
  );
}
