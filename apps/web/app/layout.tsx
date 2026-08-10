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
    default: "Northstar Corporate",
    template: "%s · Northstar"
  },
  description:
    "A corporate website proof of concept for independently deployed microfrontends."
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
          <SiteHeader activeArea="web" />
          <main id="main-content" data-mfe-owner="corporate-poc-web">
            {children}
          </main>
          <SiteFooter />
        </PrefetchCrossZoneLinksProvider>
        <PrefetchCrossZoneLinks />
      </body>
    </html>
  );
}
