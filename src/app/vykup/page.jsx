import ServicePageShell from "@/components/ServicePageShell";

export const metadata = {
  title: "Výkup vozidiel a protihodnota Michalovce | EKARS Autóbazár",
  description:
    "Férový výkup áut v Michalovciach a okolí. Rýchle ocenenie, okamžitá výplata alebo protihodnota pri kúpe iného vozidla.",
};

export default function VykupPage() {
  return (
    <ServicePageShell
      badge="Ocenenie do 24h"
      title="Výkup vozidiel a protihodnota — Michalovce"
      description="Predajte svoje auto bez zdĺhavého telefonovania s kupujúcimi alebo ho využite ako protihodnotu pri kúpe ďalšieho vozidla."
      stepsTitle="Ako prebieha výkup"
      steps={[
        {
          title: "Základné údaje a orientačný odhad",
          text: "Pošlete nám EČV/VIN, nájazd, servisnú históriu a pár fotiek exteriéru aj interiéru.",
        },
        {
          title: "Obhliadka a diagnostika v Michalovciach",
          text: "Auto skontrolujeme na mieste, zmeriame lak a potvrdíme konečnú výkupnú sumu.",
        },
        {
          title: "Zmluva, výplata a prepis",
          text: "Podpíšeme kúpnu zmluvu, vyplatíme dohodnutú sumu a postaráme sa o administratívu.",
        },
      ]}
      benefitsTitle="Výhody výkupu v EKARS"
      benefits={[
        "Úspora času oproti súkromnému predaju a testovacím jazdám",
        "Možnosť započítať hodnotu auta priamo na protiúčet",
        "Jasné zmluvné podmienky bez dodatočného zjednávania na poslednú chvíľu",
        "Lokálny prístup pre Michalovce a celý Zemplín",
      ]}
      ctaTitle="Chcete vedieť, koľko dnes stojí vaše auto?"
      ctaDescription="Zavolajte nám a dohodnite si termín obhliadky alebo rýchlu konzultáciu."
      ctaLabel="Dohodnúť výkup"
      formType="buyback"
    />
  );
}
