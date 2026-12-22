"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useOsActions } from "../os/OsProvider";
import type { PopoverId } from "../os/types";

/**
 * Put this on a button that opens a popover. Clicks on it are left to the
 * button, instead of counting as a click outside.
 */
export function popoverTrigger(id: PopoverId) {
  return { "data-popover-trigger": id };
}

type Props = {
  id: PopoverId;
  label: string;
  className: string;
  children: ReactNode;
};

/** A glass panel above the taskbar. Closes on an outside click and on Esc. */
export function Popover({ id, label, className, children }: Props) {
  const { closePopover } = useOsActions();
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const triggerSelector = `[data-popover-trigger="${id}"]`;

    const onPointerDown = ({ target }: PointerEvent) => {
      if (!(target instanceof Element)) return;
      if (panel.current?.contains(target)) return;
      if (target.closest("[data-popover-trigger]")) return;
      closePopover();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // Give focus back to the button, so it is not lost with the panel.
      if (panel.current?.contains(document.activeElement)) {
        document.querySelector<HTMLElement>(triggerSelector)?.focus();
      }
      closePopover();
    };

    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [id, closePopover]);

  return (
    <div
      ref={panel}
      role="dialog"
      aria-label={label}
      className={`glass popover-fit absolute bottom-23 z-10 flex animate-pop flex-col rounded-popover shadow-popover ${className}`}
    >
      {children}
    </div>
  );
}
