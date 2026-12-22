import Link from "next/link";
import { siteConfig } from "@/data/site";

export default function Hero() {
  return (
    <section className="relative bg-dark-surface overflow-hidden">
      <img
        src={siteConfig.heroImage.src}
        alt={siteConfig.heroImage.alt}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-dark-surface via-dark-surface/85 to-dark-surface/25"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 md:pt-24 md:pb-32">
        <div className="max-w-xl flex flex-col gap-6">
          <h1 className="font-display text-[32px] leading-[38px] tracking-[-0.5px] md:text-[56px] md:leading-[62px] md:tracking-[-1.2px] font-bold text-dark-on-surface text-balance">
            Autobazár Michalovce
          </h1>
          <p className="font-body text-base md:text-lg leading-relaxed text-dark-on-surface-muted text-pretty">
            Predaj preverených skladových vozidiel v Michalovciach, individuálny
            dovoz zo zahraničia, férový výkup a financovanie s jasnou históriou.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href={siteConfig.routes.inventory}
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-accent hover:bg-accent-hover text-on-accent text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Pozrieť ponuku
            </Link>
            <Link
              href={siteConfig.routes.buyback}
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg border border-dark-border bg-dark-surface/60 hover:bg-dark-surface-container text-dark-on-surface text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Naceniť výkup
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
