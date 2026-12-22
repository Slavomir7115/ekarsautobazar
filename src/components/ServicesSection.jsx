import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Landmark,
  Wallet,
} from "lucide-react";
import { siteConfig } from "@/data/site";

export default function ServicesSection() {
  return (
    <section
      id="sluzby"
      className="bg-dark-surface py-16 md:py-24 border-y border-dark-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
        <div className="flex flex-col gap-1 max-w-2xl">
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-bold text-dark-on-surface text-balance">
            Služby v {siteConfig.city} a okolí
          </h2>
          <p className="font-body text-[15px] text-dark-on-surface-muted text-pretty">
            Individuálny dovoz zo zahraničia, financovanie s možnosťou 0 %
            akontácie na vybrané kusy a výkup súčasného auta na jednom mieste.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* 1. Dovoz vozidiel na mieru */}
          <article
            id="dovoz"
            className="bg-dark-surface-elevated border border-dark-border rounded-xl p-6 flex flex-col justify-between gap-6 h-full"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-4">
                <span className="w-11 h-11 rounded-lg bg-accent-subtle text-accent inline-flex items-center justify-center">
                  <Globe className="w-6 h-6" aria-hidden="true" />
                </span>
                <span className="px-3 py-1 rounded-full bg-dark-surface-container text-accent text-xs font-semibold">
                  VIN &amp; meranie laku
                </span>
              </div>

              <h3 className="font-headline text-2xl font-bold text-dark-on-surface">
                Dovoz vozidiel na mieru
              </h3>
              <p className="text-[15px] text-dark-on-surface-muted">
                Vyhľadáme a preveríme konkrétny model v zahraničí podľa vašich
                požiadaviek na výbavu, nájazd aj rozpočet.
              </p>

              <ol className="flex flex-col gap-2.5 pt-3 border-t border-dark-border">
                <li className="flex items-start gap-2.5">
                  <span className="font-headline text-sm font-bold text-accent tabular-nums">
                    1.
                  </span>
                  <span className="text-[13px] text-dark-on-surface">
                    Výber a overenie VIN histórie pred záväznou objednávkou
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-headline text-sm font-bold text-accent tabular-nums">
                    2.
                  </span>
                  <span className="text-[13px] text-dark-on-surface">
                    Diagnostika, kontrola laku a technického stavu
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-headline text-sm font-bold text-accent tabular-nums">
                    3.
                  </span>
                  <span className="text-[13px] text-dark-on-surface">
                    Preprava do {siteConfig.city}, KO, STK/EK a prihlásenie
                  </span>
                </li>
              </ol>
            </div>

            <Link
              href={siteConfig.routes.importService}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover transition-colors"
            >
              <span>Viac o dovoze na mieru</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </article>

          {/* 2. Financovanie a poistenie */}
          <article
            id="financovanie"
            className="bg-dark-surface-elevated border border-dark-border rounded-xl p-6 flex flex-col justify-between gap-6 h-full"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-4">
                <span className="w-11 h-11 rounded-lg bg-accent-subtle text-accent inline-flex items-center justify-center">
                  <Landmark className="w-6 h-6" aria-hidden="true" />
                </span>
                <span className="px-3 py-1 rounded-full bg-dark-surface-container text-accent text-xs font-semibold">
                  Úver · Leasing · PZP/HAV
                </span>
              </div>

              <h3 className="font-headline text-2xl font-bold text-dark-on-surface">
                Financovanie a poistenie
              </h3>
              <p className="text-[15px] text-dark-on-surface-muted">
                Nastavíme splátky pre súkromné osoby aj firmy — pri vybraných
                vozidlách po preverení aj s 0 % akontáciou.
              </p>

              <ul className="flex flex-col gap-2.5 pt-3 border-t border-dark-border">
                <li className="flex items-center gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-accent shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-[13px] text-dark-on-surface">
                    Rýchle preverenie žiadosti pre FO, SZČO aj s.r.o.
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-accent shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-[13px] text-dark-on-surface">
                    Akontácia od 0 % (na vybrané kusy) až po vyšší vklad
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-accent shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-[13px] text-dark-on-surface">
                    PZP a havarijné poistenie pred odchodom z areálu
                  </span>
                </li>
              </ul>
            </div>

            <Link
              href={siteConfig.routes.financing}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover transition-colors"
            >
              <span>Viac o financovaní</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </article>

          {/* 3. Výkup a protihodnota */}
          <article
            id="vykup"
            className="bg-dark-surface-elevated border border-dark-border rounded-xl p-6 flex flex-col justify-between gap-6 h-full"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-4">
                <span className="w-11 h-11 rounded-lg bg-accent-subtle text-accent inline-flex items-center justify-center">
                  <Wallet className="w-6 h-6" aria-hidden="true" />
                </span>
                <span className="px-3 py-1 rounded-full bg-dark-surface-container text-accent text-xs font-semibold">
                  Protihodnota
                </span>
              </div>

              <h3 className="font-headline text-2xl font-bold text-dark-on-surface">
                Výkup a protihodnota
              </h3>
              <p className="text-[15px] text-dark-on-surface-muted">
                Vykúpime vaše súčasné auto alebo jeho hodnotu započítame ako
                protihodnotu pri kúpe iného vozidla.
              </p>

              <ul className="flex flex-col gap-2.5 pt-3 border-t border-dark-border">
                <li className="flex items-center gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-accent shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-[13px] text-dark-on-surface">
                    Reálne ocenenie podľa stavu a trhu
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-accent shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-[13px] text-dark-on-surface">
                    Možnosť započítania priamo do financovania
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-accent shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-[13px] text-dark-on-surface">
                    Pomoc s odhlásením a podkladmi na prepis
                  </span>
                </li>
              </ul>
            </div>

            <Link
              href={siteConfig.routes.buyback}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover transition-colors"
            >
              <span>Viac o výkupe vozidiel</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
