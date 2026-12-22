"use client";

import { useRef, type ReactNode } from "react";
import { getApp, type SiteAppId } from "../os/apps";
import { CloseIcon, MinimiseIcon } from "../ui/icons";
import { useSiteMotion } from "./useSiteMotion";

type Props = {
  id: SiteAppId;
  /** What the site shows in its top bar, next to the two buttons. */
  header: ReactNode;
  children: ReactNode;
};

/**
 * A site app: a real web page that covers the monitor. Use it in the layout.tsx
 * of the site's route folder. Everything in it has its real size, because it is
 * outside the zoomed desktop.
 */
export function SiteShell({ id, header, children }: Props) {
  const site = useRef<HTMLDivElement>(null);
  const { minimise, close } = useSiteMotion(id, site);
  const { label } = getApp(id);
  const button =
    "flex w-11.5 items-center justify-center text-ink-700 -outline-offset-2 transition-colors";

  return (
    <div
      ref={site}
      className="fixed inset-0 z-10 flex animate-fade flex-col bg-window font-sans text-ink-900"
    >
      <header className="flex h-15 shrink-0 items-center border-b border-ink-200">
        {header}
        <div className="flex shrink-0 self-stretch">
          <button
            aria-label={`Minimise ${label}`}
            title="Minimise (Esc)"
            onClick={minimise}
            className={`${button} hover:bg-subtle`}
          >
            <MinimiseIcon />
          </button>
          <button
            aria-label={`Close ${label}`}
            title="Close"
            onClick={close}
            className={`${button} hover:bg-danger hover:text-window`}
          >
            <CloseIcon />
          </button>
        </div>
      </header>
      <main className="min-h-0 flex-1">{children}</main>
    </div>
  );
}
