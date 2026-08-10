import { Link } from "@vercel/microfrontends/next/client";

type SiteHeaderProps = {
  activeArea: "web" | "careers";
};

const navigation = [
  { href: "/", label: "Home", area: "web" },
  { href: "/about", label: "About", area: "web" },
  { href: "/careers", label: "Careers", area: "careers" },
  { href: "/contact", label: "Contact", area: "web" }
] as const;

export function SiteHeader({ activeArea }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div className="shell site-header__inner">
        <Link className="brand" href="/" aria-label="Northstar corporate home">
          <span className="brand__mark" aria-hidden="true">
            N
          </span>
          <span>Northstar</span>
        </Link>
        <nav aria-label="Primary navigation">
          <ul className="site-nav">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  className="site-nav__link"
                  data-active={item.area === activeArea || undefined}
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
