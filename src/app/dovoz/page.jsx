import ServicePageShell from "@/components/ServicePageShell";

export const metadata = {
  title: "Dovoz vozidiel na mieru Michalovce | EKARS Autóbazár",
  description:
    "Individuálny dovoz áut zo zahraničia pre Michalovce a okolie. Overenie VIN, meranie laku, KO, STK a prihlásenie na slovenské značky.",
};

export default function DovozPage() {
  return (
    <ServicePageShell
      badge="VIN & meranie laku"
      title="Dovoz vozidiel na mieru — Michalovce a zahraničie"
      description="Vyhľadáme, technicky preveríme a privezieme vozidlo presne podľa vašej špecifikácie z overených nemeckých a európskych zdrojov."
      stepsTitle="Ako prebieha dovoz auta"
      steps={[
        {
          title: "Zadanie požiadavky a rozpočtu",
          text: "Ujasníme si značku, motorizáciu, výbavu, maximálny nájazd aj cieľovú cenu vrátane poplatkov.",
        },
        {
          title: "Preverenie VIN a obhliadka vonku",
          text: "Skontrolujeme servisnú históriu, diagnostiku, podvozok a hrúbku laku pred zložením zálohy na prepravu.",
        },
        {
          title: "Dovoz, KO, STK a prihlásenie",
          text: "Zabezpečíme dopravu na východné Slovensko, úradné preklady, kontrolu originality a vybavenie EČV.",
        },
      ]}
      benefitsTitle="Čo máte v cene a starostlivosti"
      benefits={[
        "Jasná kalkulácia vopred bez dodatočných prekvapení",
        "Fotodokumentácia a protokol z merania laku pred odvozom",
        "Možnosť protiúčtu vášho súčasného vozidla v Michalovciach",
        "Asistencia pri dojednaní PZP aj havarijného poistenia",
      ]}
      ctaTitle="Chcete doviezť konkrétny model?"
      ctaDescription="Zavolajte nám alebo si pripravte odkaz na inzerát — prejdeme spolu reálny stav aj konečnú cenu."
      ctaLabel="Konzultovať dovoz"
      formType="import"
    />
  );
}
