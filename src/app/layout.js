import "./globals.css";

const SITE_URL = "https://ekarsautobazar.sk";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "EKARS Autóbazár Michalovce | Predaj, dovoz, financovanie a výkup áut",
  description:
    "EKARS Autóbazár v Michalovciach — overené skladové vozidlá, individuálny dovoz zo zahraničia, financovanie vrátane 0 % akontácie, výkup a prepis áut.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "EKARS Autóbazár Michalovce",
    description:
      "Overené skladové vozidlá, individuálny dovoz zo zahraničia, financovanie vrátane 0 % akontácie, výkup a prepis áut v Michalovciach.",
    url: SITE_URL,
    siteName: "EKARS Autóbazár s.r.o.",
    locale: "sk_SK",
    type: "website",
    images: [
      {
        url: "/images/image_1.png",
        alt: "EKARS Autóbazár Michalovce",
      },
    ],
  },
};

const autoDealerSchema = {
  "@context": "https://schema.org",
  "@type": "AutoDealer",
  "@id": `${SITE_URL}/#autodealer`,
  name: "EKARS Autóbazár s.r.o.",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/images/image_1.png`,
  description:
    "Predaj preverených vozidiel, individuálny dovoz zo zahraničia, financovanie a výkup áut v Michalovciach a na východnom Slovensku.",
  telephone: "+421905412890",
  email: "info@ekarsautobazar.sk",
  priceRange: "€€",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Doplň ulicu a súpisné číslo",
    addressLocality: "Michalovce",
    postalCode: "071 01",
    addressCountry: "SK",
  },
  areaServed: [
    { "@type": "City", name: "Michalovce" },
    { "@type": "City", name: "Trebišov" },
    { "@type": "City", name: "Humenné" },
    { "@type": "City", name: "Vranov nad Topľou" },
    { "@type": "City", name: "Košice" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "13:00",
    },
  ],
  makesOffer: [
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Predaj preverených skladových vozidiel",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Individuálny dovoz vozidiel zo zahraničia",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Financovanie a poistenie vozidiel",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Výkup vozidiel a protihodnota",
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="sk">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(autoDealerSchema),
          }}
        />
        {children}
      </body>
    </html>
  );
}
