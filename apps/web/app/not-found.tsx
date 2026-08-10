import { Link } from "@vercel/microfrontends/next/client";
import { PageHero } from "@corporate/ui";

export default function NotFound() {
  return (
    <div className="shell">
      <PageHero
        eyebrow="Default application · 404"
        title="That corporate page does not exist"
        actions={
          <Link className="button" href="/">
            Return home
          </Link>
        }
      >
        <p>The unmatched route correctly stayed with the default application.</p>
      </PageHero>
    </div>
  );
}
