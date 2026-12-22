import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";

export default function ServicePageShell({
  badge,
  title,
  description,
  stepsTitle,
  steps = [],
  benefitsTitle,
  benefits = [],
  ctaTitle,
  ctaDescription,
  ctaLabel,
  formType,
  children,
}) {
  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Suspense
        fallback={
          <header className="h-16 bg-dark-surface border-b border-dark-border" />
        }
      >
        <Header />
      </Suspense>

      <main className="flex-1">
        {/* Tmavý úvod podstránky */}
        <section className="bg-dark-surface border-b border-dark-border py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
            <Link
              href="/#sluzby"
              className="inline-flex items-center gap-2 text-sm font-semibold text-dark-on-surface-muted hover:text-accent transition-colors w-fit"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Späť na služby</span>
            </Link>

            <div className="max-w-3xl flex flex-col gap-4">
              <span className="w-fit px-3 py-1 rounded-full bg-dark-surface-container border border-dark-border text-accent text-xs font-semibold">
                {badge}
              </span>
              <h1 className="font-display text-[32px] leading-[38px] md:text-[48px] md:leading-[54px] font-bold text-dark-on-surface text-balance">
                {title}
              </h1>
              <p className="font-body text-base md:text-lg text-dark-on-surface-muted text-pretty">
                {description}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="tel:+421905412890"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-accent hover:bg-accent-hover text-on-accent text-sm font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Zavolať do Michaloviec</span>
                </a>
                {formType && (
                  <a
                    href="#dopyt"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-dark-border bg-dark-surface-elevated hover:bg-dark-surface-container text-dark-on-surface text-sm font-semibold transition-colors"
                  >
                    Poslať dopyt
                  </a>
                )}
                <Link
                  href="/#ponuka"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-dark-border bg-dark-surface-elevated hover:bg-dark-surface-container text-dark-on-surface text-sm font-semibold transition-colors"
                >
                  Skladové vozidlá
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Postup + výhody */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-light-surface-muted border border-light-border rounded-2xl p-6 md:p-8 flex flex-col gap-5">
              <h2 className="font-headline text-2xl font-bold text-light-on-surface">
                {stepsTitle}
              </h2>
              <ol className="flex flex-col gap-4">
                {steps.map((step, index) => (
                  <li key={step.title} className="flex items-start gap-3.5">
                    <span className="w-7 h-7 rounded-full bg-accent text-on-accent font-headline text-sm font-bold inline-flex items-center justify-center shrink-0 tabular-nums">
                      {index + 1}
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <h3 className="font-headline text-base font-semibold text-light-on-surface">
                        {step.title}
                      </h3>
                      <p className="text-sm text-light-on-surface-muted">
                        {step.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="bg-light-surface border border-light-border rounded-2xl p-6 md:p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-5">
                <h2 className="font-headline text-2xl font-bold text-light-on-surface">
                  {benefitsTitle}
                </h2>
                <ul className="flex flex-col gap-3">
                  {benefits.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-5 h-5 text-accent shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-[15px] text-light-on-surface">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-dark-surface text-dark-on-surface rounded-xl p-6 border border-dark-border flex flex-col gap-3">
                <h3 className="font-headline text-xl font-bold">{ctaTitle}</h3>
                <p className="text-sm text-dark-on-surface-muted">
                  {ctaDescription}
                </p>
                <a
                  href={formType ? "#dopyt" : "tel:+421905412890"}
                  className="w-fit mt-1 inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-accent hover:bg-accent-hover text-on-accent text-sm font-semibold transition-colors"
                >
                  {ctaLabel}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Formulár služby */}
        {formType && (
          <section
            id="dopyt"
            className="scroll-mt-24 bg-light-surface-muted border-t border-light-border py-16 md:py-20"
          >
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <ContactForm type={formType} />
            </div>
          </section>
        )}

        {children}
      </main>

      <Footer />
    </div>
  );
}
