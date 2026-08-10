import { Link } from "@vercel/microfrontends/next/client";
import { PageHero } from "@corporate/ui";

export default function NotFound() {
  return (
    <div className="shell">
      <PageHero
        eyebrow="Careers application · 404"
        title="That role is no longer available"
        actions={
          <Link className="button" href="/careers">
            Browse current roles
          </Link>
        }
      >
        <p>The careers application correctly owns this route and its error state.</p>
      </PageHero>
    </div>
  );
}
