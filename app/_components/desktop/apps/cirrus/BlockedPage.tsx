import { getHost } from "./address";

/** For sites that refuse to load in an iframe: a card that links to them. */
export function BlockedPage({ url }: { url: string }) {
  const host = getHost(url);

  return (
    <div className="flex min-h-full animate-fade items-center justify-center p-6">
      <div className="flex w-full max-w-130 flex-col items-start gap-3.5 rounded-window border border-ink-200 bg-window p-10 shadow-card">
        <div className="text-label font-semibold tracking-wide text-accent uppercase">
          Opens outside OZORA
        </div>
        <h2 className="text-notice font-semibold wrap-anywhere">
          {host} can&apos;t be shown inside another website.
        </h2>
        <p className="text-lead text-ink-700">
          Big sites block being embedded, for security. Cirrus opens them in a
          real browser tab instead.
        </p>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1.5 flex min-h-11 items-center rounded-full bg-accent px-5 text-lead font-semibold wrap-anywhere text-window transition-colors hover:bg-sky-800"
        >
          Open {host} in a new tab
        </a>
      </div>
    </div>
  );
}
