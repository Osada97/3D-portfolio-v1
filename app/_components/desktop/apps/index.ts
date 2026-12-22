import { memo, type ComponentType } from "react";
import type { WindowAppId } from "../os/apps";
import { Cirrus } from "./cirrus/Cirrus";

/** What to draw in the window of each app. A missing app is a type error. */
export const APP_COMPONENTS: Record<WindowAppId, ComponentType> = {
  cirrus: memo(Cirrus),
};
