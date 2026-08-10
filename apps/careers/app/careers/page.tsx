import type { Metadata } from "next";
import { Link } from "@vercel/microfrontends/next/client";
import { PageHero, StateControls } from "@corporate/ui";

import { jobs } from "@/lib/jobs";

export const metadata: Metadata = {
  title: "Open roles",
  description: "Explore dummy roles in the independent Northstar careers application.",
  alternates: { canonical: "/careers" }
};

export default function CareersPage() {
  return (
    <div className="shell">
      <PageHero
        eyebrow="Independent application · corporate-poc-careers"
        title="Do work that moves good ideas forward."
        actions={
          <a className="button" href="#open-roles">
            View open roles
          </a>
        }
      >
        <p>
          This route is rendered and deployed by the careers microfrontend while
          sharing the same domain and design foundation as the corporate site.
        </p>
      </PageHero>

      <section id="open-roles" className="job-list" aria-labelledby="roles-title">
        <div>
          <p className="eyebrow">Dummy opportunities</p>
          <h2 id="roles-title">Open roles</h2>
        </div>
        {jobs.map((job) => (
          <article className="job-card" key={job.id}>
            <div>
              <p className="job-card__meta">
                {job.location} · {job.type}
              </p>
              <h2>{job.title}</h2>
              <p>{job.summary}</p>
            </div>
            <Link className="button button--secondary" href={`/careers/jobs/${job.id}`}>
              View role
            </Link>
          </article>
        ))}
      </section>

      <StateControls />
    </div>
  );
}
