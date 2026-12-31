"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Facebook, Menu, Phone, X } from "lucide-react";
import { siteConfig } from "@/data/site";

const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61559381408219";

const navLinks = [
  { href: siteConfig.routes.inventory, label: "Ponuka áut" },
  { href: siteConfig.routes.importService, label: "Dovoz" },
  { href: siteConfig.routes.buyback, label: "Výkup" },
  { href: siteConfig.routes.financing, label: "Financovanie" },
  { href: siteConfig.routes.contact, label: "Kontakt" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  function isActive(href) {
    if (!href || href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-50 bg-dark-surface-elevated/95 backdrop-blur border-b border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-4">
        <Link
          href={siteConfig.routes.home}
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
        >
          <img
            src={siteConfig.logo}
            alt={siteConfig.brandName}
            className="h-8 lg:h-9 w-auto object-contain"
          />
        </Link>

        {/* Desktop navigácia */}
        <nav
          aria-label="Hlavná navigácia"
          className="hidden lg:flex items-center gap-6"
        >
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`text-sm font-semibold transition-colors ${
                  active
                    ? "text-accent"
                    : "text-dark-on-surface-muted hover:text-dark-on-surface"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Akcie vpravo */}
        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook EKARS Autóbazár"
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded border border-dark-border text-dark-on-surface-muted hover:text-[#1877F2] hover:border-[#1877F2]/60 transition-colors"
          >
            <Facebook className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={siteConfig.phoneHref}
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-dark-on-surface hover:text-accent transition-colors tabular-nums"
          >
            <Phone className="w-4 h-4 text-accent" aria-hidden="true" />
            <span>{siteConfig.phoneDisplay}</span>
          </a>

          <Link
            href={siteConfig.routes.inventory}
            aria-current={
              isActive(siteConfig.routes.inventory) ? "page" : undefined
            }
            className="inline-flex items-center justify-center px-4 py-2.5 rounded bg-accent hover:bg-accent-hover text-on-accent text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Ponuka áut
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Zavrieť menu" : "Otvoriť menu"}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-dark-border text-dark-on-surface hover:bg-dark-surface-container transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobilné menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-dark-border bg-dark-surface-elevated px-4 sm:px-6 py-4">
          <nav aria-label="Mobilná navigácia" className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2.5 text-sm font-semibold transition-colors ${
                    active
                      ? "text-accent"
                      : "text-dark-on-surface hover:text-accent"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-2 pt-3 border-t border-dark-border flex flex-col gap-2.5">
              <a
                href={siteConfig.phoneHref}
                className="flex items-center gap-2 text-sm font-semibold text-accent tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{siteConfig.phoneDisplay}</span>
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-semibold text-dark-on-surface hover:text-[#1877F2] transition-colors"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
                <span>Sledovať na Facebooku</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
