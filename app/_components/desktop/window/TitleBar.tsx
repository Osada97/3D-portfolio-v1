"use client";

import type { ReactNode } from "react";
import { useOsActions } from "../os/OsProvider";
import {
  CloseIcon,
  FocusIcon,
  MaximiseIcon,
  MinimiseIcon,
  RestoreIcon,
} from "../ui/icons";
import { isOnControl } from "./useWindowDrag";
import { useWindow } from "./WindowContext";

type Props = { className?: string; children: ReactNode };

/**
 * The bar an app draws at the top of its window. Drag it to move the window,
 * double-click it to maximise. The window buttons are added on the right. In
 * focus mode there is no window, so it is only a bar.
 */
export function TitleBar({ className = "", children }: Props) {
  const { app, dragHandlers, inFocusMode } = useWindow();
  const { toggleMaximise } = useOsActions();

  if (inFocusMode) {
    return (
      <header className={`flex shrink-0 pr-4 ${className}`}>{children}</header>
    );
  }

  return (
    <header
      {...dragHandlers}
      onDoubleClick={(event) => {
        if (!isOnControl(event.target)) toggleMaximise(app.id);
      }}
      className={`flex shrink-0 touch-none ${className}`}
    >
      {children}
      <WindowControls />
    </header>
  );
}

function WindowControls() {
  const { app, maximised } = useWindow();
  const { toggleFocusMode, minimiseApp, toggleMaximise, closeApp } =
    useOsActions();
  const button =
    "flex w-11.5 items-center justify-center text-ink-700 -outline-offset-2 transition-colors";

  return (
    <div className="flex shrink-0 self-stretch">
      <button
        aria-label={`Focus on ${app.label}`}
        title="Focus mode (F)"
        onClick={() => toggleFocusMode(app.id)}
        className={`${button} hover:bg-subtle`}
      >
        <FocusIcon />
      </button>
      <button
        aria-label={`Minimise ${app.label}`}
        onClick={() => minimiseApp(app.id)}
        className={`${button} hover:bg-subtle`}
      >
        <MinimiseIcon />
      </button>
      <button
        aria-label={`${maximised ? "Restore" : "Maximise"} ${app.label}`}
        onClick={() => toggleMaximise(app.id)}
        className={`${button} hover:bg-subtle`}
      >
        {maximised ? <RestoreIcon /> : <MaximiseIcon />}
      </button>
      <button
        aria-label={`Close ${app.label}`}
        onClick={() => closeApp(app.id)}
        className={`${button} hover:bg-danger hover:text-window`}
      >
        <CloseIcon />
      </button>
    </div>
  );
}
