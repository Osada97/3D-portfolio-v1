type AppConfig = {
  id: string;
  label: string;
  icon: string;
  /** Size and first position of the app's window, in desktop pixels. */
  window: { x: number; y: number; width: number; height: number };
};

/** Every app on the desktop, in the order the icons are shown. */
export const APPS = [
  {
    id: "oread",
    label: "Oread",
    icon: "/desktop/icons/oread.png",
    window: { x: 300, y: 60, width: 1320, height: 900 },
  },
  {
    id: "cirrus",
    label: "Cirrus",
    icon: "/desktop/icons/cirrus.png",
    window: { x: 180, y: 90, width: 1240, height: 800 },
  },
] as const satisfies readonly AppConfig[];

export type App = (typeof APPS)[number];
export type AppId = App["id"];

export function getApp(id: AppId): App {
  return APPS.find((app) => app.id === id)!;
}

/** Icons that belong to the system instead of an app window. */
export const SYSTEM_ICONS = {
  ozora: "/desktop/icons/ozora.png",
  weather: "/desktop/icons/weather.png",
} as const;
