"use client";

import { useState } from "react";
import { useOsState } from "../../os/OsProvider";
import { getFocusedApp } from "../../os/osReducer";
import { BlockedPage } from "./BlockedPage";
import { toEmbedUrl } from "./embedUrl";
import { useEmbeddable } from "./useEmbeddable";

type Props = { url: string; title: string };

/** Shows a real website, or a card with a link when the site forbids it. */
export function WebPage({ url, title }: Props) {
  const embedUrl = toEmbedUrl(url);
  const embeddable = useEmbeddable(embedUrl);
  const [loaded, setLoaded] = useState(false);

  if (embeddable === "no") return <BlockedPage url={url} />;

  return (
    <div className="relative h-full bg-window">
      {!loaded && <LoadingBar />}
      {embeddable === "yes" && (
        <iframe
          src={embedUrl}
          title={title}
          onLoad={() => setLoaded(true)}
          // Lets the site work, but not take over the portfolio's own page.
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
          allow="fullscreen"
          className="size-full"
        />
      )}
      <FrameShield />
    </div>
  );
}

function LoadingBar() {
  return (
    <div
      role="status"
      className="absolute inset-x-0 top-0 h-0.75 overflow-clip bg-ink-200"
    >
      <span className="sr-only">Loading the page</span>
      <span className="block h-full w-1/3 animate-loading rounded-full bg-accent" />
    </div>
  );
}

/**
 * Clicks inside an iframe never reach OZORA. So while Cirrus is behind another
 * window, or a popover is open, this catches the first click: it brings the
 * window forward or closes the popover, like a click anywhere else.
 */
function FrameShield() {
  const state = useOsState();
  if (getFocusedApp(state) === "cirrus" && !state.popover) return null;
  return <div className="absolute inset-0" />;
}
