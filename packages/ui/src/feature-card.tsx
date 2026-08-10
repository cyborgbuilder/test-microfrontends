import type { ReactNode } from "react";

type FeatureCardProps = {
  eyebrow: string;
  title: string;
  children: ReactNode;
};

export function FeatureCard({ eyebrow, title, children }: FeatureCardProps) {
  return (
    <article className="feature-card">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <div className="feature-card__copy">{children}</div>
    </article>
  );
}
