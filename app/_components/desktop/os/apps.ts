/** Every app on the desktop, in the order the icons are shown. */
export const APPS = [
  {
    id: "oread",
    label: "Oread",
    icon: "/desktop/icons/oread.png",
  },
  {
    id: "cirrus",
    label: "Cirrus",
    icon: "/desktop/icons/cirrus.png",
  },
] as const;

export type AppId = (typeof APPS)[number]["id"];

/** Icons that belong to the system instead of an app window. */
export const SYSTEM_ICONS = {
  ozora: "/desktop/icons/ozora.png",
  weather: "/desktop/icons/weather.png",
} as const;
