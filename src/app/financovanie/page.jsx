import ServicePageShell from "@/components/ServicePageShell";

export const metadata = {
  title: "Financovanie a poistenie áut Michalovce | EKARS Autóbazár",
  description:
    "Autoúver, leasing a poistenie vozidiel v EKARS Autóbazár Michalovce. Rýchle schválenie pre fyzické osoby aj firmy.",
};

export default function FinancovaniePage() {
  return (
    <ServicePageShell
      badge="Úver · Leasing · PZP/HAV"
      title="Financovanie a poistenie vozidiel v Michalovciach"
      description="Nastavíme financovanie skladového aj dovážaného auta tak, aby sedelo vášmu mesačnému rozpočtu — pre súkromné osoby aj firmy."
      stepsTitle="Priebeh vybavenia"
      steps={[
        {
          title: "Výber vozidla a nastavenie parametrov",
          text: "Zvolíte si výšku akontácie, dobu splácania a prípadný odpočet DPH pri firemnom nákupe.",
        },
        {
          title: "Rýchle posúdenie žiadosti",
          text: "Pripravíme podklady pre partnerské finančné spoločnosti bez zbytočného obiehania pobočiek.",
        },
        {
          title: "Poistenie a odovzdanie kľúčov",
          text: "Súčasne porovnáme PZP a havarijné poistenie, aby ste mohli odísť plne krytí.",
        },
      ]}
      benefitsTitle="Prečo financovať cez nás"
      benefits={[
        "Riešenia pre fyzické osoby, živnostníkov aj s. r. o.",
        "Flexibilná akontácia a možnosť mimoriadneho splatenia podľa zmluvy",
        "Všetky doklady a poistenie vybavíte na jednom mieste",
        "Transparentné podmienky vysvetlené po lopate pred podpisom",
      ]}
      ctaTitle="Potrebujete preveriť možnosti splácania?"
      ctaDescription="Ozvite sa nám telefonicky a prejdeme spolu aktuálne podmienky pre vybrané vozidlo."
      ctaLabel="Overiť financovanie"
      formType="financing"
    />
  );
}
