type AppConfig = {
  id: string;
  label: string;
  icon: string;
  /**
   * The app's window. x, y, width and height are a share of the desktop (0.5
   * is half of it). maxWidth and maxHeight are in desktop pixels.
   */
  window: {
    /** True: opens filling the desktop. False: opens at the size below. */
    startMaximised: boolean;
    x: number;
    y: number;
    width: number;
    height: number;
    maxWidth: number;
    maxHeight: number;
  };
};

/** Every app on the desktop, in the order the icons are shown. */
export const APPS = [
  {
    id: "oread",
    label: "Oread",
    icon: "/desktop/icons/oread.png",
    window: {
      startMaximised: true,
      x: 0.156,
      y: 0.056,
      width: 0.8,
      height: 0.84,
      maxWidth: 1320,
      maxHeight: 900,
    },
  },
  {
    id: "cirrus",
    label: "Cirrus",
    icon: "/desktop/icons/cirrus.png",
    window: {
      startMaximised: false,
      x: 0.094,
      y: 0.083,
      width: 0.7,
      height: 0.76,
      maxWidth: 1240,
      maxHeight: 800,
    },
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
