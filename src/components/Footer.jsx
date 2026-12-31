import Link from "next/link";
import { siteConfig } from "@/data/site";

const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61559381408219";

const footerLinks = [
  { href: siteConfig.routes.inventory, label: "Ponuka vozidiel" },
  { href: siteConfig.routes.importService, label: "Dovoz na mieru" },
  { href: siteConfig.routes.financing, label: "Financovanie" },
  { href: siteConfig.routes.buyback, label: "Výkup vozidiel" },
  { href: siteConfig.routes.contact, label: "Kontakt" },
  { href: siteConfig.routes.privacy, label: "Ochrana údajov" },
];

function FacebookIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M22 12a10 10 0 1 0-11.563 9.875v-6.988H7.898V12h2.539V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.887h-2.33v6.988A10.003 10.003 0 0 0 22 12Z" />
    </svg>
  );
}

export default function Footer() {
  const openingHours =
    siteConfig.openingHours || "Pondelok – Nedeľa: 08:00 – 20:00";

  return (
    <footer
      id="kontakt"
      className="bg-dark-surface border-t border-dark-border py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Stĺpec 1: Značka, adresa a fakturačné údaje */}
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
          <div className="flex flex-col gap-1 font-body text-[13px] text-dark-on-surface">
            <span>{siteConfig.address}</span>
            <span className="text-dark-on-surface-muted tabular-nums">
              IČO: {siteConfig.ico} · DIČ: {siteConfig.dic}
            </span>
          </div>
        </div>

        {/* Stĺpec 2: Otváracie hodiny a kontakt */}
        <div className="flex flex-col gap-2">
          <h3 className="font-headline text-base font-semibold text-dark-on-surface">
            Otváracie hodiny &amp; Kontakt
          </h3>
          <div className="flex flex-col gap-1 font-body text-[13px] text-dark-on-surface-muted">
            <span>{openingHours}</span>
          </div>
          <div className="flex flex-col gap-1 pt-2">
            <a
              href={siteConfig.phoneHref}
              className="font-body text-sm font-semibold text-accent hover:text-accent-hover tabular-nums transition-colors w-fit"
            >
              {siteConfig.phoneDisplay}
            </a>
            <a
              href={siteConfig.emailHref}
              className="font-body text-[13px] text-dark-on-surface hover:text-accent transition-colors w-fit"
            >
              {siteConfig.email}
            </a>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 pt-1 font-body text-[13px] text-dark-on-surface-muted hover:text-[#1877F2] transition-colors w-fit"
            >
              <FacebookIcon className="w-4 h-4" />
              <span>Facebook</span>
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
        </div>
      </div>

      {/* Spodná lišta */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-dark-border flex flex-col sm:flex-row items-center justify-between gap-3 font-body text-xs text-dark-on-surface-muted">
        <p>© 2026 {siteConfig.legalName} Všetky práva vyhradené.</p>
        <p>
          Vytvoril{" "}
          <a
            href="https://slavomirjoni.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-dark-on-surface hover:text-accent transition-colors"
          >
            slavomirjoni.dev
          </a>
        </p>
      </div>
    </footer>
  );
}
