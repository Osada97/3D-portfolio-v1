type AppConfig = { id: string; label: string; icon: string } & (
  | {
      /** Opens in a window on the desktop. */
      presentation: "window";
      /**
       * x, y, width and height are a share of the desktop (0.5 is half of it).
       * maxWidth and maxHeight are in desktop pixels.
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
    }
  | {
      /** Opens as a full-screen website with its own address. */
      presentation: "site";
      /** The address of its home page. Its other pages start with it too. */
      route: string;
    }
);

/** Every app on the desktop, in the order the icons are shown. */
export const APPS = [
  {
    id: "oread",
    label: "Oread",
    icon: "/desktop/icons/oread.png",
    presentation: "site",
    route: "/oread",
  },
  {
    id: "cirrus",
    label: "Cirrus",
    icon: "/desktop/icons/cirrus.png",
    presentation: "window",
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
export type WindowApp = Extract<App, { presentation: "window" }>;
export type WindowAppId = WindowApp["id"];
export type SiteApp = Extract<App, { presentation: "site" }>;
export type SiteAppId = SiteApp["id"];

export const WINDOW_APPS = APPS.filter((app) => app.presentation === "window");
export const SITE_APPS = APPS.filter((app) => app.presentation === "site");

export function getApp<Id extends AppId>(id: Id) {
  return APPS.find((app) => app.id === id) as Extract<App, { id: Id }>;
}

/** The site app that an address belongs to, such as "/oread/my-post". */
export function findSiteApp(pathname: string): SiteApp | undefined {
  return SITE_APPS.find(
    ({ route }) => pathname === route || pathname.startsWith(`${route}/`),
  );
}

/** Icons that belong to the system instead of an app window. */
export const SYSTEM_ICONS = {
  ozora: "/desktop/icons/ozora.png",
  weather: "/desktop/icons/weather.png",
} as const;
