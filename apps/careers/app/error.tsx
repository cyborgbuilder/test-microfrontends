"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="shell content-stack" role="alert">
      <section className="content-card">
        <p className="eyebrow">Careers application · Error</p>
        <h1>We could not load this careers page</h1>
        <p>The error boundary was rendered by corporate-poc-careers.</p>
        <button className="button" onClick={reset}>
          Try again
        </button>
      </section>
    </div>
  );
}
