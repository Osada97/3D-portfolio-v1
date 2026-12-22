"use client";

import { useEffect, useState } from "react";
import { SYSTEM_ICONS } from "./os/apps";
import { BOOT_FADE_MS, BOOT_MS } from "./os/constants";
import { AppIcon } from "./ui/AppIcon";

const KEY = "ozora:booted";

type Phase = "booting" | "fading" | "done";

function hasBooted() {
  try {
    return sessionStorage.getItem(KEY) !== null;
  } catch {
    return false;
  }
}

function rememberBoot() {
  try {
    sessionStorage.setItem(KEY, "true");
  } catch {
    // Storage is blocked: the boot screen just plays again next time.
  }
}

/** The start-up screen, shown once per browser session. Click to skip it. */
export function BootScreen() {
  const [phase, setPhase] = useState<Phase>(() =>
    hasBooted() ? "done" : "booting",
  );

  useEffect(() => {
    if (phase === "done") return;
    if (phase === "fading") rememberBoot();

    const [next, delay] =
      phase === "booting"
        ? (["fading", BOOT_MS] as const)
        : (["done", BOOT_FADE_MS] as const);
    const timer = setTimeout(() => setPhase(next), delay);
    return () => clearTimeout(timer);
  }, [phase]);

  if (phase === "done") return null;

  return (
    <button
      aria-label="OZORA is starting. Skip"
      onClick={() => setPhase("fading")}
      className={`absolute inset-0 z-30 flex flex-col items-center justify-center gap-8 bg-desktop -outline-offset-2 transition-opacity duration-400 ${
        phase === "fading" ? "pointer-events-none opacity-0" : ""
      }`}
    >
      <AppIcon src={SYSTEM_ICONS.ozora} size={128} />
      <span className="pl-3 font-display text-brand font-semibold tracking-boot">
        OZORA
      </span>
      <span className="h-0.75 w-60 overflow-clip rounded-full bg-sky-100/15">
        <span className="block h-full origin-left animate-boot rounded-full bg-sky-400" />
      </span>
    </button>
  );
}
