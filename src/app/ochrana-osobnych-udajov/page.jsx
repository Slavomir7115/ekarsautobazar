import { Suspense } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Ochrana osobných údajov | EKARS Autóbazár Michalovce",
  description:
    "Informácie o spracúvaní osobných údajov v súlade s nariadením GDPR na webovej stránke EKARS Autóbazár Michalovce.",
};

export default function PrivacyPolicyPage() {
  const sections = [
    {
      title: "1. Prevádzkovateľ osobných údajov",
      content: (
        <>
          <p>
            Prevádzkovateľom, ktorý spracúva vaše osobné údaje na tejto webovej
            stránke, je:
          </p>
          <ul className="list-disc pl-5 flex flex-col gap-1">
            <li>
              <strong>Obchodné meno:</strong> [Názov firmy, napr. EKARS s. r.
              o.]
            </li>
            <li>
              <strong>Sídlo:</strong> Masarykova 1965/12, 071 01 Michalovce,
              Slovenská republika
            </li>
            <li>
              <strong>IČO:</strong> 55067158
            </li>
            <li>
              <strong>DIČ / IČ DPH:</strong> 2121853635
            </li>
            <li>
              <strong>E-mail:</strong>{" "}
              <a
                href="mailto:info@ekarsautobazar.sk"
                className="text-accent hover:underline"
              >
                info@ekarsautobazar.sk
              </a>
            </li>
            <li>
              <strong>Telefón:</strong>{" "}
              <a
                href="tel:+421944217617"
                className="text-accent hover:underline"
              >
                0944 217 617
              </a>
            </li>
          </ul>
        </>
      ),
    },
    {
      title: "2. Aké osobné údaje spracúvame",
      content: (
        <>
          <p>
            Pri odoslaní dopytu cez kontaktný formulár (záujem o vozidlo, dovoz
            na objednávku, výkup/protihodnota alebo financovanie) spracúvame len
            údaje, ktoré nám sami poskytnete:
          </p>
          <ul className="list-disc pl-5 flex flex-col gap-1">
            <li>meno a priezvisko,</li>
            <li>telefónne číslo a e-mailová adresa,</li>
            <li>
              údaje o vozidle, o ktoré máte záujem alebo ho ponúkate na výkup,
            </li>
            <li>obsah vašej správy alebo poznámky k dopytu.</li>
          </ul>
        </>
      ),
    },
    {
      title: "3. Účel a právny základ spracúvania",
      content: (
        <ul className="list-disc pl-5 flex flex-col gap-1.5">
          <li>
            <strong>Vybavenie dopytu a komunikácia:</strong> odpoveď na vašu
            otázku, rezervácia obhliadky, nacenenie vozidla alebo príprava
            ponuky financovania (predzmluvné vzťahy podľa čl. 6 ods. 1 písm. b)
            GDPR).
          </li>
          <li>
            <strong>Plnenie zákonných povinností:</strong> vedenie účtovnej a
            daňovej agendy v prípade uzatvorenia zmluvy (čl. 6 ods. 1 písm. c)
            GDPR).
          </li>
          <li>
            <strong>Oprávnený záujem:</strong> ochrana webovej stránky pred
            spamom a zneužitím formulárov (čl. 6 ods. 1 písm. f) GDPR).
          </li>
        </ul>
      ),
    },
    {
      title: "4. Doba uchovávania údajov",
      content: (
        <p>
          Osobné údaje z kontaktných formulárov uchovávame len po dobu
          nevyhnutnú na vybavenie vášho dopytu a následnú komunikáciu, najdlhšie
          však <strong>12 mesiacov</strong> od poslednej komunikácie, pokiaľ
          medzi nami nevznikne zmluvný vzťah. V prípade uzatvorenia kúpnej alebo
          inej zmluvy uchovávame doklady po dobu vyžadovanú príslušnými právnymi
          predpismi Slovenskej republiky (napr. zákon o účtovníctve).
        </p>
      ),
    },
    {
      title: "5. Príjemcovia a sprostredkovatelia",
      content: (
        <>
          <p>
            Vaše osobné údaje nepredávame tretím stranám. V nevyhnutnom rozsahu
            môžu byť sprístupnené len dôveryhodným partnerom, ktorí nám
            zabezpečujú prevádzku webu a služieb:
          </p>
          <ul className="list-disc pl-5 flex flex-col gap-1">
            <li>poskytovateľ webhostingu a e-mailových služieb,</li>
            <li>
              poskytovateľ redakčného systému a správy obsahu webovej stránky,
            </li>
            <li>
              finančné a lízingové spoločnosti (len v prípade, ak si u nás
              explicitne vyžiadate ponuku financovania),
            </li>
            <li>
              účtovník alebo daňový poradca v prípade uzatvorenia obchodu.
            </li>
          </ul>
        </>
      ),
    },
    {
      title: "6. Súbory cookies",
      content: (
        <p>
          Na zabezpečenie správneho fungovania webovej stránky používame
          technicky nevyhnutné súbory cookies. Ak na stránke využívame
          analytické alebo marketingové cookies, spracúvame ich výlučne na
          základe vášho súhlasu, ktorý môžete kedykoľvek udeliť alebo zmeniť v
          lište nastavení súhlasu (cookies).
        </p>
      ),
    },
    {
      title: "7. Vaše práva podľa GDPR",
      content: (
        <>
          <p>
            V súvislosti so spracúvaním osobných údajov máte nasledujúce práva:
          </p>
          <ul className="list-disc pl-5 flex flex-col gap-1">
            <li>právo na prístup k vašim osobným údajom,</li>
            <li>právo na opravu nesprávnych alebo neúplných údajov,</li>
            <li>právo na vymazanie (právo na zabudnutie),</li>
            <li>právo na obmedzenie spracúvania,</li>
            <li>právo na prenosnosť údajov,</li>
            <li>právo namietať proti spracúvaniu,</li>
            <li>
              právo podať sťažnosť dozornému orgánu —{" "}
              <strong>Úradu na ochranu osobných údajov SR</strong> (
              <a
                href="https://dataprotection.gov.sk"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                dataprotection.gov.sk
              </a>
              ).
            </li>
          </ul>
          <p className="mt-2">
            Svoje práva si môžete uplatniť e-mailom na adrese{" "}
            <a
              href="mailto:info@ekarsautobazar.sk"
              className="text-accent hover:underline"
            >
              info@ekarsautobazar.sk
            </a>
            .
          </p>
        </>
      ),
    },
  ];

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
        {/* Breadcrumb */}
        <div className="bg-dark-surface border-b border-dark-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <nav
              aria-label="Omrvinková navigácia"
              className="flex flex-wrap items-center gap-1.5 text-[13px] text-dark-on-surface-muted"
            >
              <Link
                href="/"
                className="hover:text-dark-on-surface transition-colors"
              >
                Domov
              </Link>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="text-dark-on-surface">
                Ochrana osobných údajov
              </span>
            </nav>
          </div>
        </div>

        {/* Hero */}
        <section className="bg-dark-surface py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-3">
            <h1 className="font-headline text-3xl sm:text-4xl font-bold text-dark-on-surface text-balance">
              Ochrana osobných údajov
            </h1>
            <p className="font-body text-[15px] text-dark-on-surface-muted text-pretty">
              Zásady spracúvania osobných údajov (GDPR) pre webovú stránku EKARS
              Autóbazár Michalovce.
            </p>
          </div>
        </section>

        {/* Obsah */}
        <section className="bg-light-surface py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
            {sections.map((section) => (
              <article
                key={section.title}
                className="flex flex-col gap-3 pb-8 border-b border-light-border last:border-b-0 last:pb-0"
              >
                <h2 className="font-headline text-xl font-bold text-light-on-surface">
                  {section.title}
                </h2>
                <div className="font-body text-[15px] leading-relaxed text-light-on-surface-muted flex flex-col gap-2">
                  {section.content}
                </div>
              </article>
            ))}

            <p className="text-xs text-light-on-surface-muted pt-4 border-t border-light-border">
              Posledná aktualizácia: 22. december 2026
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
