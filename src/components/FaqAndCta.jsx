"use client";

import { useState } from "react";
import { ChevronDown, Phone } from "lucide-react";

const faqs = [
  {
    id: "michalovce-lokalita",
    question: "Kde sa nachádza EKARS Autóbazár a pre koho sú služby určené?",
    answer:
      "EKARS Autóbazár pôsobí v Michalovciach a obsluhuje zákazníkov z celého Zemplína a východného Slovenska — od Trebišova, Humenného a Vranova nad Topľou až po Košice či Prešov.",
  },
  {
    id: "kontrola-vozidla",
    question: "Ako preverujete vozidlá pred zaradením do ponuky?",
    answer:
      "Pri každom aute riešime overenie VIN a servisnej histórie, diagnostiku, meranie hrúbky laku a technický stav pred predajom. Podľa konkrétneho kusu si viete obhliadku dohodnúť aj s vlastným mechanikom.",
  },
  {
    id: "financovanie-0-akontacia",
    question: "Dá sa vybaviť financovanie auta aj s 0 % akontáciou?",
    answer:
      "Áno, pri vybraných vozidlách a podľa bonity žiadateľa vieme nastaviť úver alebo leasing aj s 0 % akontáciou, prípadne s vyšším vkladom a odpočtom DPH pre firmy.",
  },
  {
    id: "doklady-financovanie",
    question: "Aké doklady potrebujem na schválenie autoúveru alebo leasingu?",
    answer:
      "Fyzické osoby spravidla potrebujú občiansky preukaz a druhý doklad (podľa podmienok veriteľa prípadne potvrdenie o príjme). Živnostníci a firmy si pripravia IČO a základné účtovné podklady.",
  },
  {
    id: "vykup-protihodnota",
    question: "Vykupujete autá v Michalovciach aj na protihodnotu?",
    answer:
      "Áno, robíme výkup jazdených vozidiel aj započítanie staršieho auta ako protihodnoty pri kúpe iného kusu zo skladu alebo z dovozu.",
  },
  {
    id: "dovoz-zo-zahranicia",
    question: "Ako funguje individuálny dovoz auta zo zahraničia?",
    answer:
      "Na základe požiadavky vyhľadáme konkrétny model v zahraničí, preveríme jeho históriu a stav, zabezpečíme prepravu do Michaloviec, kontrolu originality, STK/EK aj prihlásenie.",
  },
  {
    id: "prepis-a-poistenie",
    question: "Pomôžete aj s prepisom, EČV a poistením vozidla?",
    answer:
      "Áno, vieme zastrešiť prípravu podkladov na prepis, odhlásenie a prihlásenie vozidla aj porovnanie PZP a havarijného poistenia ešte pred odchodom z areálu.",
  },
  {
    id: "rezervacia-skusobna-jazda",
    question:
      "Môžem si vozidlo v Michalovciach rezervovať alebo prísť na skúšobnú jazdu?",
    answer:
      "Odporúčame zavolať vopred a overiť dostupnosť auta, aby bolo pripravené na obhliadku aj skúšobnú jazdu v dohodnutom čase.",
  },
];

export default function FaqAndCta() {
  const [openId, setOpenId] = useState(faqs[0].id);

  function toggleItem(id) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <>
      {/* FAQ */}
      <section id="faq" className="bg-light-surface py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col gap-1 text-center">
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-bold text-light-on-surface text-balance">
              Časté otázky
            </h2>
            <p className="font-body text-[15px] text-light-on-surface-muted">
              Odpovede k predaju, dovozu, financovaniu a výkupu v Michalovciach.
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            {faqs.map((item) => {
              const isOpen = openId === item.id;

              return (
                <div
                  key={item.id}
                  className="bg-light-surface border border-light-border rounded-xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left font-headline text-base font-semibold text-light-on-surface hover:bg-light-surface-muted/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-light-on-surface-muted shrink-0 transition-transform duration-150 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-3 border-t border-light-border">
                      <p className="font-body text-[15px] leading-relaxed text-light-on-surface-muted">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Záverečný CTA banner */}
      <section className="bg-dark-surface py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-dark-surface-elevated border border-accent rounded-2xl p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex flex-col gap-1 max-w-2xl">
              <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-bold text-dark-on-surface text-balance">
                Pripravení vybrať si svoje ďalšie vozidlo?
              </h2>
              <p className="font-body text-[15px] text-dark-on-surface-muted text-pretty">
                Dohodnite si obhliadku v Michalovciach alebo nám pošlite
                požiadavku na výkup, financovanie či dovoz auta.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a
                href="#ponuka"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-accent hover:bg-accent-hover text-on-accent text-sm font-semibold transition-colors"
              >
                Pozrieť ponuku
              </a>
              <a
                href="tel:+421905412890"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-dark-border hover:bg-dark-surface-container text-dark-on-surface text-sm font-semibold transition-colors"
              >
                <Phone className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>Zavolať poradcu</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
