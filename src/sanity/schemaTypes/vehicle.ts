import { defineField, defineType } from "sanity";
import { BulkGalleryUpload } from "../components/BulkGalleryUpload";

const EQUIPMENT_PRESETS = {
  motor: [
    { title: "Start/Stop systém", value: "Start/Stop systém" },
    { title: "Adaptívny podvozok", value: "Adaptívny podvozok" },
    { title: "Vzduchový podvozok", value: "Vzduchový podvozok" },
    { title: "Uzávierka diferenciálu", value: "Uzávierka diferenciálu" },
    { title: "Ťažné zariadenie", value: "Ťažné zariadenie" },
  ],
  bezpecnost: [
    { title: "ABS / ESP / ASR", value: "ABS / ESP / ASR" },
    { title: "Adaptívny tempomat (ACC)", value: "Adaptívny tempomat (ACC)" },
    {
      title: "Udržiavanie v pruhu (Lane Assist)",
      value: "Udržiavanie v pruhu (Lane Assist)",
    },
    { title: "Sledovanie mŕtveho uhla", value: "Sledovanie mŕtveho uhla" },
    {
      title: "Parkovacie senzory vpredu/vzadu",
      value: "Parkovacie senzory vpredu/vzadu",
    },
    { title: "360° kamera", value: "360° kamera" },
    {
      title: "Full LED / Matrix svetlomety",
      value: "Full LED / Matrix svetlomety",
    },
    { title: "ISOFIX", value: "ISOFIX" },
  ],
  komfort: [
    { title: "Automatická klimatizácia", value: "Automatická klimatizácia" },
    { title: "Vyhrievané predné sedadlá", value: "Vyhrievané predné sedadlá" },
    { title: "Vyhrievaný volant", value: "Vyhrievaný volant" },
    {
      title: "Bezkľúčové štartovanie / vstup",
      value: "Bezkľúčové štartovanie / vstup",
    },
    {
      title: "Elektrické ovládanie kufra",
      value: "Elektrické ovládanie kufra",
    },
    { title: "Panoramatická strecha", value: "Panoramatická strecha" },
    {
      title: "Kožený / Alcantara interiér",
      value: "Kožený / Alcantara interiér",
    },
    { title: "Nezávislé kúrenie", value: "Nezávislé kúrenie" },
  ],
  multimedia: [
    {
      title: "Apple CarPlay / Android Auto",
      value: "Apple CarPlay / Android Auto",
    },
    { title: "Satelitná navigácia", value: "Satelitná navigácia" },
    { title: "Digitálny kokpit", value: "Digitálny kokpit" },
    { title: "Head-up displej", value: "Head-up displej" },
    { title: "Bezdrôtové nabíjanie", value: "Bezdrôtové nabíjanie" },
    { title: "Prémiové audio", value: "Prémiové audio" },
  ],
};

function checkboxArrayField(
  name: string,
  title: string,
  list: { title: string; value: string }[],
) {
  return defineField({
    name,
    title,
    type: "array",
    of: [{ type: "string" }],
    options: {
      list,
      layout: "grid",
    },
  });
}

export const vehicleType = defineType({
  name: "vehicle",
  title: "Vozidlá",
  type: "document",
  groups: [
    { name: "basic", title: "Základ", default: true },
    { name: "specs", title: "Technické údaje" },
    { name: "equipment", title: "Výbava (klikanie)" },
    { name: "checks", title: "Pôvod, fotky a video" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Názov vozidla",
      type: "string",
      group: "basic",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL slug",
      type: "slug",
      group: "basic",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "brand",
      title: "Značka",
      type: "string",
      group: "basic",
      options: {
        list: [
          "Škoda",
          "Volkswagen",
          "BMW",
          "Audi",
          "Mercedes-Benz",
          "Hyundai",
          "Kia",
          "Toyota",
          "Peugeot",
          "Citroën",
          "Renault",
          "Ford",
          "Opel",
          "Volvo",
          "Mazda",
          "Seat",
          "Cupra",
          "Iná",
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "subtitle",
      title: "Krátky popis / motorizácia",
      type: "string",
      group: "basic",
    }),
    defineField({
      name: "status",
      title: "Stav",
      type: "string",
      group: "basic",
      options: {
        list: [
          { title: "Na sklade", value: "Na sklade" },
          { title: "Rezervované", value: "Rezervované" },
          { title: "Predané", value: "Predané" },
        ],
      },
      initialValue: "Na sklade",
    }),
    defineField({
      name: "badges",
      title: "Ďalšie označenia",
      type: "array",
      group: "basic",
      of: [{ type: "string" }],
      options: {
        list: [
          { title: "NOVINKA", value: "NOVINKA" },
          { title: "ZNÍŽENÁ CENA", value: "ZNÍŽENÁ CENA" },
        ],
        layout: "grid",
      },
    }),
    defineField({
      name: "statusVariant",
      title: "Farba odznaku stavu",
      type: "string",
      group: "basic",
      options: {
        list: [
          { title: "Zelená (sklad)", value: "success" },
          { title: "Žltá (rezervácia)", value: "warning" },
          { title: "Neutrálna (predané)", value: "muted" },
        ],
      },
      initialValue: "success",
    }),
    defineField({
      name: "price",
      title: "Cena s DPH (€)",
      type: "number",
      group: "basic",
      validation: (Rule) => Rule.required().positive(),
    }),
    defineField({
      name: "vatDeductible",
      title: "Možný odpočet DPH",
      type: "boolean",
      group: "basic",
      initialValue: false,
    }),

    // Technické údaje
    defineField({
      name: "year",
      title: "Rok výroby",
      type: "number",
      group: "specs",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "yearLabel",
      title: "Mesiac / rok (voliteľné, napr. 06 / 2021)",
      type: "string",
      group: "specs",
    }),
    defineField({
      name: "mileage",
      title: "Nájazd (napr. 118 400 km)",
      type: "string",
      group: "specs",
    }),
    defineField({
      name: "power",
      title: "Výkon (napr. 150 kW)",
      type: "string",
      group: "specs",
    }),
    defineField({
      name: "fuel",
      title: "Palivo",
      type: "string",
      group: "specs",
      options: {
        list: ["Diesel", "Benzín", "Hybrid", "Plug-in Hybrid", "Elektro"],
      },
    }),
    defineField({
      name: "fuelLabel",
      title: "Palivo (vlastný text, voliteľné)",
      type: "string",
      group: "specs",
    }),
    defineField({
      name: "transmission",
      title: "Prevodovka",
      type: "string",
      group: "specs",
      options: { list: ["Automatická", "Manuálna"] },
    }),
    defineField({
      name: "transmissionLabel",
      title: "Prevodovka (vlastný text, voliteľné)",
      type: "string",
      group: "specs",
    }),
    defineField({
      name: "engine",
      title: "Motorizácia",
      type: "string",
      group: "specs",
    }),
    defineField({
      name: "drivetrain",
      title: "Pohon",
      type: "string",
      group: "specs",
      options: { list: ["Predný", "Zadný", "4x4"] },
    }),
    defineField({
      name: "consumption",
      title: "Kombinovaná spotreba",
      type: "string",
      group: "specs",
    }),
    defineField({
      name: "bodyType",
      title: "Karoséria",
      type: "string",
      group: "specs",
      options: {
        list: ["Kombi", "Sedan", "Hatchback", "SUV", "MPV", "Liftback"],
      },
    }),
    defineField({
      name: "color",
      title: "Farba",
      type: "string",
      group: "specs",
    }),
    defineField({
      name: "seatsDoors",
      title: "Počet miest / dverí",
      type: "string",
      group: "specs",
      initialValue: "5 / 5",
    }),
    defineField({
      name: "stkUntil",
      title: "STK / EK platná do",
      type: "string",
      group: "specs",
    }),

    // Výbava cez checkboxy + extra položky
    defineField({
      name: "equipment",
      title: "Výbava vozidla",
      type: "object",
      group: "equipment",
      fields: [
        checkboxArrayField(
          "motor",
          "Motor a podvozok",
          EQUIPMENT_PRESETS.motor,
        ),
        checkboxArrayField(
          "bezpecnost",
          "Bezpečnosť a asistenty",
          EQUIPMENT_PRESETS.bezpecnost,
        ),
        checkboxArrayField(
          "komfort",
          "Komfort a interiér",
          EQUIPMENT_PRESETS.komfort,
        ),
        checkboxArrayField(
          "multimedia",
          "Multimédiá a konektivita",
          EQUIPMENT_PRESETS.multimedia,
        ),
        defineField({
          name: "extra",
          title: "Ďalšia výbava (len ak treba dopísať niečo navyše)",
          type: "array",
          of: [{ type: "string" }],
        }),
      ],
    }),

    // Pôvod, kontrola, fotky a video
    defineField({ name: "vin", title: "VIN", type: "string", group: "checks" }),
    defineField({
      name: "vinNote",
      title: "Poznámka k VIN",
      type: "string",
      group: "checks",
      initialValue: "Overenie histórie a pôvodu pred predajom.",
    }),
    defineField({
      name: "origin",
      title: "Pôvod vozidla",
      type: "string",
      group: "checks",
    }),
    defineField({
      name: "serviceHistory",
      title: "Servisná história (stručne)",
      type: "string",
      group: "checks",
    }),
    defineField({
      name: "paintNote",
      title: "Meranie laku",
      type: "string",
      group: "checks",
      initialValue: "Možnosť premerania laku pri obhliadke.",
    }),
    defineField({
      name: "serviceNote",
      title: "Doklady a servis",
      type: "string",
      group: "checks",
      initialValue: "Doklady a záznamy o servise k nahliadnutiu.",
    }),
    defineField({
      name: "mainImage",
      title: "Hlavná fotografia (náhľad)",
      type: "image",
      group: "checks",
      options: { hotspot: true },
      fields: [
        { name: "alt", title: "Popis fotky (voliteľné)", type: "string" },
      ],
    }),
    defineField({
      name: "gallery",
      title: "Ďalšie fotografie (viac naraz)",
      type: "array",
      group: "checks",
      options: { layout: "grid" },
      components: { input: BulkGalleryUpload },
      of: [{ type: "image", options: { hotspot: true } }],
    }),
    defineField({
      name: "videoFile",
      title: "Video vozidla (MP4 / MOV)",
      type: "file",
      group: "checks",
      options: {
        accept: "video/*",
      },
    }),
    defineField({
      name: "videoUrl",
      title: "Odkaz na video (YouTube / Vimeo, voliteľné)",
      type: "url",
      group: "checks",
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "status",
      media: "mainImage",
    },
  },
});
