import { Link } from "@vercel/microfrontends/next/client";
import { FeatureCard, PageHero, StateControls } from "@corporate/ui";

export default function HomePage() {
  return (
    <div className="shell">
      <PageHero
        eyebrow="Default application · corporate-poc-web"
        title="One company. Independently delivered experiences."
        actions={
          <>
            <Link className="button" href="/careers">
              Explore careers
            </Link>
            <Link className="button button--secondary" href="/about">
              How this PoC works
            </Link>
          </>
        }
      >
        <p>
          This dummy corporate site lets us test route ownership, shared design,
          independent deployment, and cross-application navigation before using
          the architecture in a real website.
        </p>
      </PageHero>

      <section className="grid" aria-label="Proof of concept goals">
        <FeatureCard eyebrow="Route ownership" title="Clear boundaries">
          <p>
            The default app owns corporate pages while the careers app owns every
            path below <code>/careers</code>.
          </p>
        </FeatureCard>
        <FeatureCard eyebrow="Delivery" title="Independent releases">
          <p>
            A careers-only change should deploy without rebuilding this default
            application.
          </p>
        </FeatureCard>
        <FeatureCard eyebrow="Consistency" title="Shared foundations">
          <p>
            Both apps compile the same header, footer, tokens, and accessibility
            patterns from <code>@corporate/ui</code>.
          </p>
        </FeatureCard>
      </section>

      <StateControls />
    </div>
  );
}
