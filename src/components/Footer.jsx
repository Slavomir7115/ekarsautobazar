import Link from "next/link";
import { siteConfig } from "@/data/site";

const footerLinks = [
  { href: siteConfig.routes.inventory, label: "Ponuka vozidiel" },
  { href: siteConfig.routes.importService, label: "Dovoz na mieru" },
  { href: siteConfig.routes.financing, label: "Financovanie" },
  { href: siteConfig.routes.buyback, label: "Výkup vozidiel" },
  { href: siteConfig.routes.contact, label: "Kontakt" },
  { href: siteConfig.routes.privacy, label: "Ochrana údajov" },
];

export default function Footer() {
  return (
    <footer
      id="kontakt"
      className="bg-dark-surface border-t border-dark-border py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Stĺpec 1: Značka a adresa */}
        <div className="flex flex-col gap-4">
          <Link
            href={siteConfig.routes.home}
            className="flex items-center gap-3 w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
          >
            <img
              src={siteConfig.logo}
              alt={siteConfig.brandName}
              className="h-8 w-auto object-contain"
            />
            <span className="font-headline text-base font-bold text-dark-on-surface tracking-wider">
              {siteConfig.legalName}
            </span>
          </Link>
          <p className="font-body text-[13px] text-dark-on-surface-muted max-w-xs">
            Overený predaj zánovných vozidiel, individuálny dovoz, financovanie
            a výkup v {siteConfig.city} a okolí.
          </p>
          <p className="font-body text-[13px] text-dark-on-surface">
            {siteConfig.address}
          </p>
        </div>

        {/* Stĺpec 2: Otváracie hodiny a kontakt */}
        <div className="flex flex-col gap-2">
          <h3 className="font-headline text-base font-semibold text-dark-on-surface">
            Otváracie hodiny &amp; Kontakt
          </h3>
          <div className="flex flex-col gap-1 font-body text-[13px] text-dark-on-surface-muted">
            <span>Pondelok – Piatok: 09:00 – 18:00</span>
            <span>Sobota: 09:00 – 13:00</span>
            <span>Nedeľa: Zatvorené</span>
          </div>
          <div className="flex flex-col gap-1 pt-2">
            <a
              href={siteConfig.phoneHref}
              className="font-body text-sm font-semibold text-accent hover:text-accent-hover tabular-nums transition-colors"
            >
              {siteConfig.phoneDisplay}
            </a>
            <a
              href={siteConfig.emailHref}
              className="font-body text-[13px] text-dark-on-surface hover:text-accent transition-colors"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>

        {/* Stĺpec 3: Navigácia a právne info */}
        <div className="flex flex-col gap-2">
          <h3 className="font-headline text-base font-semibold text-dark-on-surface">
            Informácie
          </h3>
          <nav
            aria-label="Pätičková navigácia"
            className="grid grid-cols-2 gap-1 font-body text-[13px] text-dark-on-surface-muted"
          >
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="hover:text-dark-on-surface py-1 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <p className="font-body text-xs text-dark-on-surface-muted pt-4">
            © 2026 {siteConfig.legalName} Všetky práva vyhradené.
          </p>
        </div>
      </div>
    </footer>
  );
}
