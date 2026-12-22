import type { Metadata } from "next";
import { FilterProvider } from "../../_components/desktop/apps/oread/FilterContext";
import { OreadHeader } from "../../_components/desktop/apps/oread/OreadHeader";
import { PROFILE } from "../../_components/desktop/profile";
import { SiteShell } from "../../_components/desktop/site/SiteShell";

const title = `Oread: stories by ${PROFILE.name}`;

export const metadata: Metadata = {
  title: { default: title, template: "%s · Oread" },
  description: PROFILE.bio,
  openGraph: {
    type: "website",
    siteName: "Oread",
    title,
    description: PROFILE.bio,
  },
};

export default function OreadLayout({ children }: LayoutProps<"/oread">) {
  return (
    <FilterProvider>
      <SiteShell id="oread" header={<OreadHeader />}>
        {children}
      </SiteShell>
    </FilterProvider>
  );
}
