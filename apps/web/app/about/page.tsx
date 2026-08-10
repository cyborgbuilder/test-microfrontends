import type { Metadata } from "next";
import { FeatureCard, PageHero } from "@corporate/ui";

export const metadata: Metadata = {
  title: "About the PoC",
  description: "How the Northstar microfrontends proof of concept is structured."
};

export default function AboutPage() {
  return (
    <div className="shell">
      <PageHero eyebrow="Default application" title="Small enough to understand. Real enough to test.">
        <p>
          The experiment deliberately uses two applications so every extra moving
          part has to prove its value.
        </p>
      </PageHero>
      <section className="grid" aria-label="Architecture overview">
        <FeatureCard eyebrow="Application 01" title="Corporate web">
          <p>Owns the home, about, contact, metadata, sitemap, and fallback routes.</p>
        </FeatureCard>
        <FeatureCard eyebrow="Application 02" title="Careers">
          <p>Owns job discovery and job detail pages under a dedicated route group.</p>
        </FeatureCard>
        <FeatureCard eyebrow="Workspace" title="Turborepo">
          <p>Coordinates tasks and understands which applications consume shared packages.</p>
        </FeatureCard>
      </section>
    </div>
  );
}
