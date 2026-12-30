import "./globals.css";
import { siteConfig } from "@/data/site";

const SITE_URL = siteConfig.domain.replace(/\/$/, "");
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${siteConfig.brandName} ${siteConfig.city} | Predaj, dovoz, financovanie a výkup áut`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "EKARS Autóbazár v Michalovciach — overené skladové vozidlá, individuálny dovoz zo zahraničia, financovanie vrátane 0 % akontácie, výkup a prepis áut.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: `${siteConfig.brandName} ${siteConfig.city}`,
    description:
      "Overené skladové vozidlá, individuálny dovoz zo zahraničia, financovanie vrátane 0 % akontácie, výkup a prepis áut v Michalovciach.",
    url: SITE_URL,
    siteName: siteConfig.legalName,
    locale: "sk_SK",
    type: "website",
    images: [
      {
        url: "/images/image_1.png",
        width: 1200,
        height: 630,
        alt: `${siteConfig.brandName} ${siteConfig.city}`,
      },
    ],
  },
};

const autoDealerSchema = {
  "@context": "https://schema.org",
  "@type": "AutoDealer",
  "@id": `${SITE_URL}/#autodealer`,
  name: siteConfig.brandName,
  legalName: siteConfig.legalName,
  taxID: siteConfig.dic,
  url: SITE_URL,
  logo: `${SITE_URL}${siteConfig.logo}`,
  image: `${SITE_URL}/images/image_1.png`,
  description:
    "Predaj preverených vozidiel, individuálny dovoz zo zahraničia, financovanie a výkup áut v Michalovciach a na východnom Slovensku.",
  telephone: "+421944217617",
  email: siteConfig.email,
  priceRange: "€€",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Masarykova 1965/12",
    addressLocality: siteConfig.city,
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
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "08:00",
      closes: "20:00",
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
        {GA_MEASUREMENT_ID && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });
                `,
              }}
            />
          </>
        )}
        {children}
      </body>
    </html>
  );
}
