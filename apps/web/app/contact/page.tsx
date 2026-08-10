import type { Metadata } from "next";
import { PageHero } from "@corporate/ui";

export const metadata: Metadata = {
  title: "Contact",
  description: "A dummy contact page owned by the default application."
};

export default function ContactPage() {
  return (
    <div className="shell">
      <PageHero eyebrow="Default application" title="Talk to the Northstar team">
        <p>
          This page confirms that non-careers routes stay with the default
          application. No form submission or external service is connected.
        </p>
      </PageHero>
      <section className="content-stack" aria-label="Contact details">
        <article className="content-card">
          <p className="eyebrow">Dummy contact</p>
          <h2>Corporate enquiries</h2>
          <p>hello@example.invalid · +00 000 000 0000</p>
        </article>
      </section>
    </div>
  );
}
