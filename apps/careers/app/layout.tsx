import type { Metadata } from "next";
import {
  PrefetchCrossZoneLinks,
  PrefetchCrossZoneLinksProvider
} from "@vercel/microfrontends/next/client";
import { SiteFooter, SiteHeader } from "@corporate/ui";
import "@corporate/ui/styles.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://corporate-poc-web.vercel.app"),
  title: {
    default: "Careers · Northstar",
    template: "%s · Northstar Careers"
  },
  description: "Dummy careers pages served by an independent microfrontend."
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="default">
      <body>
        <PrefetchCrossZoneLinksProvider>
          <a className="skip-link" href="#main-content">
            Skip to main content
          </a>
          <SiteHeader activeArea="careers" />
          <main id="main-content" data-mfe-owner="corporate-poc-careers">
            {children}
          </main>
          <SiteFooter />
        </PrefetchCrossZoneLinksProvider>
        <PrefetchCrossZoneLinks />
      </body>
    </html>
  );
}
