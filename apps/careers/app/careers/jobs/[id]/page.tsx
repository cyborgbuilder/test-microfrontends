import type { Metadata } from "next";
import { Link } from "@vercel/microfrontends/next/client";
import { PageHero } from "@corporate/ui";
import { notFound } from "next/navigation";

import { findJob, jobs } from "@/lib/jobs";

type JobPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return jobs.map((job) => ({ id: job.id }));
}

export async function generateMetadata({ params }: JobPageProps): Promise<Metadata> {
  const { id } = await params;
  const job = findJob(id);

  if (!job) {
    return { title: "Role not found" };
  }

  return {
    title: job.title,
    description: job.summary,
    alternates: { canonical: `/careers/jobs/${job.id}` }
  };
}

export default async function JobPage({ params }: JobPageProps) {
  const { id } = await params;
  const job = findJob(id);

  if (!job) {
    notFound();
  }

  return (
    <div className="shell">
      <PageHero
        eyebrow={`${job.location} · ${job.type}`}
        title={job.title}
        actions={
          <Link className="button" href="/careers">
            Back to all roles
          </Link>
        }
      >
        <p>{job.summary}</p>
      </PageHero>
      <section className="content-stack" aria-label="Role details">
        <article className="content-card">
          <p className="eyebrow">What you will test</p>
          <h2>A nested careers route</h2>
          <p>
            This page confirms that a deep link, metadata, static generation, and
            the shared layout remain inside the careers application.
          </p>
        </article>
      </section>
    </div>
  );
}
