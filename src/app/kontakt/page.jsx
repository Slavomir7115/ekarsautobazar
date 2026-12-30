import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "Kontakt",
  description: `Kontaktujte ${siteConfig.brandName} v Michalovciach. Adresa, telefón, otváracie hodiny a nezáväzný kontaktný formulár.`,
};

const mapsQuery = encodeURIComponent(siteConfig.address);
const googleMapsHref = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
const wazeHref = `https://waze.com/ul?q=${mapsQuery}&navigate=yes`;

export default function ContactPage() {
  const openingHoursText =
    siteConfig.openingHours || "Pondelok – Nedeľa: 08:00 – 20:00";

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header />

      <main className="flex-1">
        {/* Tmavá hlavička podstránky */}
        <section className="bg-dark-surface border-b border-dark-border py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-4">
            <nav
              aria-label="Omrvinková navigácia"
              className="flex items-center gap-2 text-[13px] text-dark-on-surface-muted"
            >
              <Link
                href={siteConfig.routes.home}
                className="hover:text-dark-on-surface transition-colors"
              >
                Domov
              </Link>
              <span>/</span>
              <span className="text-dark-on-surface">Kontakt</span>
            </nav>

            <div className="flex flex-col gap-2 max-w-2xl">
              <h1 className="font-headline text-3xl sm:text-4xl font-bold text-dark-on-surface text-balance">
                Kontaktujte nás
              </h1>
              <p className="text-[15px] text-dark-on-surface-muted text-pretty">
                Máte otázku k vozidlu v ponuke, chcete si dohodnúť obhliadku,
                výkup alebo dovoz auta na objednávku? Zavolajte nám alebo
                napíšte.
              </p>
            </div>
          </div>
        </section>

        {/* Kontaktné údaje + formulár */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Ľavý stĺpec: údaje */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="bg-light-surface-muted border border-light-border rounded-xl p-6 flex flex-col gap-5">
                <h2 className="font-headline text-xl font-bold text-light-on-surface">
                  Kontaktné údaje
                </h2>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-light-surface border border-light-border flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-accent" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold uppercase tracking-wide text-light-on-surface-muted">
                      Telefón
                    </span>
                    <a
                      href={siteConfig.phoneHref}
                      className="text-base font-bold text-light-on-surface hover:text-accent transition-colors tabular-nums"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-light-surface border border-light-border flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-accent" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold uppercase tracking-wide text-light-on-surface-muted">
                      E-mail
                    </span>
                    <a
                      href={siteConfig.emailHref}
                      className="text-base font-bold text-light-on-surface hover:text-accent transition-colors break-all"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-light-surface border border-light-border flex items-center justify-center shrink-0">
                    <MapPin
                      className="w-4 h-4 text-accent"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-semibold uppercase tracking-wide text-light-on-surface-muted">
                      Adresa autobazára
                    </span>
                    <span className="text-base font-bold text-light-on-surface">
                      {siteConfig.address}
                    </span>
                    <span className="text-sm text-light-on-surface-muted">
                      {siteConfig.legalName}
                    </span>
                    <span className="text-xs text-light-on-surface-muted tabular-nums">
                      IČO: {siteConfig.ico} · DIČ: {siteConfig.dic}
                    </span>
                    <div className="flex flex-wrap gap-3 pt-1 text-xs font-semibold">
                      <a
                        href={googleMapsHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:text-accent-hover transition-colors"
                      >
                        Google Maps
                      </a>
                      <a
                        href={wazeHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:text-accent-hover transition-colors"
                      >
                        Navigovať cez Waze
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-light-surface-muted border border-light-border rounded-xl p-6 flex flex-col gap-4">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-5 h-5 text-accent" aria-hidden="true" />
                  <h2 className="font-headline text-xl font-bold text-light-on-surface">
                    Otváracie hodiny
                  </h2>
                </div>

                <dl className="flex flex-col divide-y divide-light-border">
                  <div className="py-2.5 flex items-center justify-between gap-4 text-sm">
                    <dt className="text-light-on-surface-muted">
                      Pondelok – Nedeľa
                    </dt>
                    <dd className="font-semibold text-light-on-surface tabular-nums">
                      {openingHoursText.replace(
                        /^Pondelok\s*[–-]\s*Nedeľa:\s*/i,
                        "",
                      )}
                    </dd>
                  </div>
                </dl>

                <p className="text-xs text-light-on-surface-muted">
                  Obhliadku si odporúčame vopred dohodnúť telefonicky, aby bolo
                  vozidlo pripravené.
                </p>
              </div>
            </div>

            {/* Pravý stĺpec: formulár */}
            <div className="lg:col-span-7">
              <ContactForm type="general" />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
