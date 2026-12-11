export const APPS = [
  {
    id: "cirrus",
    label: "Cirrus",
    icon: "/desktop/icons/cirrus.png",
  },
  {
    id: "oread",
    label: "Oread",
    icon: "/desktop/icons/oread.png",
  },
] as const;

export type AppId = (typeof APPS)[number]["id"];
