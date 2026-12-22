import { memo, type ComponentType } from "react";
import type { AppId } from "../os/apps";
import { Cirrus } from "./cirrus/Cirrus";
import { Oread } from "./oread/Oread";

export type AppProps = {
  /** What to show inside the app, or null for its home. */
  route: string | null;
};

/** Which component draws each app. A missing app is a type error. */
export const APP_COMPONENTS: Record<AppId, ComponentType<AppProps>> = {
  oread: memo(Oread),
  cirrus: memo(Cirrus),
};
