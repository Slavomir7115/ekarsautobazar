import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronRight,
  History,
  Landmark,
  Phone,
  Repeat,
  Ruler,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VehicleGallery from "@/components/VehicleGallery";
import VehicleEquipmentTabs from "@/components/VehicleEquipmentTabs";
import ContactForm from "@/components/ContactForm";
import { getVehicleBySlug } from "@/sanity/lib/vehicles";
import { getReviewsData } from "@/sanity/lib/reviews";
import ReviewsSection from "@/components/ReviewsSection";
import ShareVehicleButtons from "@/components/ShareVehicleButtons";

const EKARS_PHONE_RAW = "+421944217617";
const EKARS_PHONE_DISPLAY = "+421 944 217 617";

function getEmbedUrl(url) {
  if (!url) return null;
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/,
  );
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`;

  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}`;

  return null;
}

function normalizeEquipment(equipment) {
  const eq = equipment || {};
  const extra = Array.isArray(eq.extra) ? eq.extra : [];
  return {
    motor: Array.isArray(eq.motor) ? eq.motor : [],
    bezpecnost: Array.isArray(eq.bezpecnost) ? eq.bezpecnost : [],
    komfort: [...(Array.isArray(eq.komfort) ? eq.komfort : []), ...extra],
    multimedia: Array.isArray(eq.multimedia) ? eq.multimedia : [],
  };
}

function normalizeGallery(images, title) {
  if (Array.isArray(images) && images.length > 0) {
    return images
      .filter((img) => img?.src)
      .map((img, i) => ({
        src: img.src,
        alt: img.alt || `${title} — foto ${i + 1}`,
      }));
  }
  return [{ src: "/images/image_2.png", alt: title || "Vozidlo" }];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const vehicle = await getVehicleBySlug(slug);

  if (!vehicle) {
    return { title: "Vozidlo nenájdené | EKARS Autóbazár Michalovce" };
  }

  return {
    title: `${vehicle.title} — EKARS Autóbazár Michalovce`,
    description: `${vehicle.title} (${vehicle.year || ""}, ${vehicle.mileage || ""}) skladom v Michalovciach. Financovanie vrátane 0 % akontácie na vybrané kusy.`,
  };
}

async function VehicleDetailContent({ params }) {
  const { slug } = await params;
  const vehicle = await getVehicleBySlug(slug);

  if (!vehicle) {
    notFound();
  }

  const related = Array.isArray(vehicle.related)
    ? vehicle.related.slice(0, 3)
    : [];
  const price = Number(vehicle.price || 0);
  const priceWithoutVat = Math.round(price / 1.23);
  const approxMonthly = Math.round((price * 0.8) / 96);
  const galleryImages = normalizeGallery(vehicle.images, vehicle.title);
  const equipment = normalizeEquipment(vehicle.equipment);
  const badges = Array.isArray(vehicle.badges) ? vehicle.badges : [];
  const embedUrl = getEmbedUrl(vehicle.videoUrl);
  const isReserved =
    vehicle.status === "reserved" ||
    vehicle.statusVariant === "warning" ||
    String(vehicle.status || "")
      .toLowerCase()
      .includes("rezerv");

  const specTiles = [
    {
      label: "Rok výroby",
      value: vehicle.yearLabel || String(vehicle.year || "—"),
    },
    { label: "Najazdené", value: vehicle.mileage || "—" },
    { label: "Palivo", value: vehicle.fuelLabel || vehicle.fuel || "—" },
    {
      label: "Prevodovka",
      value: vehicle.transmissionLabel || vehicle.transmission || "—",
    },
  ];

  const techLeft = [
    { label: "Motorizácia", value: vehicle.engine || vehicle.subtitle || "—" },
    { label: "Výkon", value: vehicle.power || "—" },
    { label: "Pohon", value: vehicle.drivetrain || "Podľa špecifikácie" },
    {
      label: "Kombinovaná spotreba",
      value: vehicle.consumption || "Na vyžiadanie",
    },
  ];

  const techRight = [
    { label: "Karoséria", value: vehicle.bodyType || "Osobné vozidlo" },
    { label: "Farba", value: vehicle.color || "Na vyžiadanie" },
    { label: "Počet miest / dverí", value: vehicle.seatsDoors || "5 / 5" },
    { label: "STK / EK platná do", value: vehicle.stkUntil || "Na vyžiadanie" },
  ];

  const checks = [
    {
      icon: ShieldCheck,
      title: "Overené VIN",
      text: vehicle.vinNote || "Overenie histórie a pôvodu pred predajom.",
    },
    {
      icon: Ruler,
      title: "Meranie hrúbky laku",
      text: vehicle.paintNote || "Možnosť premerania laku pri obhliadke.",
    },
    {
      icon: History,
      title: "Servisná história",
      text:
        vehicle.serviceHistory ||
        vehicle.serviceNote ||
        "Doklady a záznamy o servise k nahliadnutiu.",
    },
    {
      icon: Wrench,
      title: vehicle.origin
        ? `Pôvod: ${vehicle.origin}`
        : "Vlastný mechanik vítaný",
      text: "Vozidlo si môžete preveriť aj s vlastným technikom alebo v servise.",
    },
  ];

  return (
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
            <Link
              href="/vozidla"
              className="hover:text-dark-on-surface transition-colors"
            >
              Ponuka vozidiel
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-dark-on-surface">{vehicle.title}</span>
          </nav>
        </div>
      </div>

      {/* Hero split: galéria + karta */}
      <section className="bg-dark-surface py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <VehicleGallery
              images={galleryImages}
              title={vehicle.title}
              status={
                isReserved ? "Rezervované" : vehicle.status || "Na sklade"
              }
              statusVariant={
                vehicle.statusVariant || (isReserved ? "warning" : "success")
              }
              vatDeductible={Boolean(vehicle.vatDeductible)}
            />
          </div>

          <aside className="lg:col-span-5 bg-dark-surface-elevated border border-dark-border rounded-xl p-6 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              {badges.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {badges.map((badge) => (
                    <span
                      key={badge}
                      className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wide uppercase ${
                        badge === "ZNÍŽENÁ CENA"
                          ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                          : "bg-accent/20 text-accent border border-accent/30"
                      }`}
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              )}
              <h1 className="font-headline text-2xl sm:text-3xl font-bold text-dark-on-surface text-balance">
                {vehicle.title}
              </h1>
              {vehicle.subtitle && (
                <p className="text-[15px] text-dark-on-surface-muted">
                  {vehicle.subtitle}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1 py-4 border-y border-dark-border">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-display text-3xl font-bold text-accent tabular-nums">
                  {price > 0
                    ? `${price.toLocaleString("sk-SK")} €`
                    : "Cena na vyžiadanie"}
                </span>
                {vehicle.vatDeductible && price > 0 && (
                  <span className="text-[13px] text-dark-on-surface-muted tabular-nums">
                    {priceWithoutVat.toLocaleString("sk-SK")} € bez DPH
                  </span>
                )}
              </div>
              {price > 0 && (
                <p className="text-[13px] text-dark-on-surface">
                  Orientačná splátka od{" "}
                  <span className="text-accent font-semibold tabular-nums">
                    {approxMonthly} € / mes.
                  </span>{" "}
                  — informujte sa aj o možnosti 0 % akontácie.
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              {specTiles.map((tile) => (
                <div
                  key={tile.label}
                  className="bg-dark-surface-container border border-dark-border rounded-lg p-3.5 flex flex-col gap-1"
                >
                  <span className="text-xs text-dark-on-surface-muted">
                    {tile.label}
                  </span>
                  <span className="font-headline text-base font-semibold text-dark-on-surface tabular-nums">
                    {tile.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <a
                href="#dopyt"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-accent hover:bg-accent-hover text-on-accent text-sm font-semibold transition-colors"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Rezervovať obhliadku v Michalovciach</span>
              </a>
              <a
                href={`tel:${EKARS_PHONE_RAW}`}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-dark-border bg-dark-surface hover:bg-dark-surface-container text-dark-on-surface text-sm font-semibold transition-colors"
              >
                <Phone className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>Zavolať poradcu ({EKARS_PHONE_DISPLAY})</span>
              </a>
              <ShareVehicleButtons title={vehicle.title} slug={vehicle.slug} />
            </div>
          </aside>
        </div>
      </section>

      {/* Video vozidla */}
      {(vehicle.videoFileUrl || embedUrl) && (
        <section className="bg-dark-surface pb-12 md:pb-16 border-b border-dark-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-4">
            <h2 className="font-headline text-2xl font-bold text-dark-on-surface">
              Video vozidla
            </h2>
            <div className="aspect-video w-full max-w-4xl rounded-xl overflow-hidden border border-dark-border bg-black">
              {vehicle.videoFileUrl ? (
                <video
                  src={vehicle.videoFileUrl}
                  poster={galleryImages[0]?.src}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-contain"
                />
              ) : (
                <iframe
                  src={embedUrl}
                  title={`Video — ${vehicle.title}`}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
          </div>
        </section>
      )}

      {/* Technické údaje a výbava */}
      <section className="bg-light-surface py-16 border-b border-light-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-2xl sm:text-3xl font-bold text-light-on-surface">
              Technické údaje a výbava
            </h2>
            <p className="text-[15px] text-light-on-surface-muted">
              Kompletný prehľad technických parametrov a prvkovej výbavy
              vozidla.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[techLeft, techRight].map((column, colIdx) => (
              <div
                key={colIdx}
                className="bg-light-surface-muted border border-light-border rounded-xl p-6 flex flex-col gap-2"
              >
                {column.map((row, idx) => (
                  <div
                    key={row.label}
                    className={`flex items-center justify-between gap-4 py-2 ${
                      idx < column.length - 1
                        ? "border-b border-light-border"
                        : ""
                    }`}
                  >
                    <span className="text-[13px] text-light-on-surface-muted">
                      {row.label}
                    </span>
                    <span className="text-[15px] text-light-on-surface font-semibold tabular-nums text-right">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <VehicleEquipmentTabs equipment={equipment} />
        </div>
      </section>

      {/* Pôvod a kontrola */}
      <section className="bg-light-surface-muted py-16 border-b border-light-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-light-surface border border-light-border rounded-xl p-6 flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
              <h2 className="font-headline text-2xl font-bold text-light-on-surface">
                Pôvod a kontrola vozidla
              </h2>
              {vehicle.vin && (
                <span className="text-[13px] text-light-on-surface-muted tabular-nums">
                  VIN:{" "}
                  <strong className="text-light-on-surface">
                    {vehicle.vin}
                  </strong>
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {checks.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="flex flex-col gap-2 p-4 bg-light-surface-muted rounded-lg"
                >
                  <Icon className="w-5 h-5 text-accent" aria-hidden="true" />
                  <h3 className="font-headline text-base font-semibold text-light-on-surface">
                    {title}
                  </h3>
                  <p className="text-[13px] text-light-on-surface-muted">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Protihodnota a financovanie */}
      <section className="bg-light-surface py-16 border-b border-light-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <article className="bg-dark-surface border border-dark-border rounded-xl p-6 flex flex-col justify-between gap-4 h-full">
            <div className="flex flex-col gap-2">
              <Repeat className="w-6 h-6 text-accent" aria-hidden="true" />
              <h2 className="font-headline text-2xl font-bold text-dark-on-surface">
                Protihodnota vášho auta
              </h2>
              <p className="text-[15px] text-dark-on-surface-muted">
                Vaše súčasné vozidlo naceníme v Michalovciach a jeho hodnotu
                vieme zohľadniť pri kúpe tohto auta.
              </p>
            </div>
            <Link
              href="/vykup"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover transition-colors w-fit"
            >
              <span>Naceniť protihodnotu</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </article>

          <article className="bg-dark-surface border border-dark-border rounded-xl p-6 flex flex-col justify-between gap-4 h-full">
            <div className="flex flex-col gap-2">
              <Landmark className="w-6 h-6 text-accent" aria-hidden="true" />
              <h2 className="font-headline text-2xl font-bold text-dark-on-surface">
                Financovanie (vrátane 0 % akontácie na vybrané kusy)
              </h2>
              <p className="text-[15px] text-dark-on-surface-muted">
                Pripravíme ponuku autoúveru alebo leasingu na mieru vrátane PZP
                a havarijného poistenia.
              </p>
            </div>
            <Link
              href="/financovanie"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover transition-colors w-fit"
            >
              <span>Požiadať o kalkuláciu</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </article>
        </div>
      </section>

      {/* Dopyt k vozidlu */}
      <section
        id="dopyt"
        className="scroll-mt-24 bg-light-surface-muted py-16 border-b border-light-border"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactForm
            type="vehicle"
            vehicleTitle={vehicle.title}
            vehiclePrice={
              price > 0
                ? `${price.toLocaleString("sk-SK")} €`
                : "Cena na vyžiadanie"
            }
            vehicleUrl={`/vozidla/${vehicle.slug}`}
            compact
          />
        </div>
      </section>

      {/* Podobné vozidlá */}
      {related.length > 0 && (
        <section className="bg-light-surface-muted py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-headline text-2xl sm:text-3xl font-bold text-light-on-surface">
                Podobné vozidlá v ponuke
              </h2>
              <Link
                href="/vozidla"
                className="inline-flex items-center gap-1 text-sm font-semibold text-light-on-surface hover:text-accent transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Celá ponuka</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {related.map((item) => (
                <article
                  key={item._id || item.slug}
                  className="bg-light-surface border border-light-border rounded-xl overflow-hidden flex flex-col justify-between h-full hover:border-accent transition-colors"
                >
                  <Link
                    href={`/vozidla/${item.slug}`}
                    className="aspect-[16/10] bg-light-surface-muted overflow-hidden block"
                  >
                    <img
                      src={item.coverSrc || "/images/image_2.png"}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <div className="p-6 flex flex-col gap-4 flex-1 justify-between">
                    <div className="flex flex-col gap-1">
                      <h3 className="font-headline text-lg font-bold text-light-on-surface">
                        <Link
                          href={`/vozidla/${item.slug}`}
                          className="hover:text-accent transition-colors"
                        >
                          {item.title}
                        </Link>
                      </h3>
                      <p className="text-[13px] text-light-on-surface-muted tabular-nums">
                        {item.year} · {item.mileage} · {item.power} ·{" "}
                        {item.fuel}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-light-border flex items-center justify-between">
                      <span className="font-headline text-xl font-bold text-light-on-surface tabular-nums">
                        {Number(item.price || 0).toLocaleString("sk-SK")} €
                      </span>
                      <Link
                        href={`/vozidla/${item.slug}`}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-light-on-surface hover:text-accent"
                      >
                        <span>Detail</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

async function ReviewsLoader() {
  const { reviews, handovers } = await getReviewsData();
  return <ReviewsSection reviews={reviews} handovers={handovers} />;
}

function HeaderFallback() {
  return (
    <header className="h-16 bg-dark-surface border-b border-dark-border">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="h-5 w-36 rounded bg-dark-surface-elevated animate-pulse" />
        <div className="hidden md:flex items-center gap-4">
          <div className="h-4 w-20 rounded bg-dark-surface-elevated animate-pulse" />
          <div className="h-4 w-24 rounded bg-dark-surface-elevated animate-pulse" />
        </div>
      </div>
    </header>
  );
}

function VehicleDetailFallback() {
  return (
    <main className="flex-1 bg-dark-surface py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 aspect-[16/10] rounded-xl bg-dark-surface-elevated border border-dark-border animate-pulse" />
        <div className="lg:col-span-5 rounded-xl bg-dark-surface-elevated border border-dark-border p-6 space-y-4">
          <div className="h-7 w-3/4 rounded bg-dark-surface-container animate-pulse" />
          <div className="h-9 w-1/2 rounded bg-dark-surface-container animate-pulse" />
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="h-16 rounded-lg bg-dark-surface-container animate-pulse" />
            <div className="h-16 rounded-lg bg-dark-surface-container animate-pulse" />
            <div className="h-16 rounded-lg bg-dark-surface-container animate-pulse" />
            <div className="h-16 rounded-lg bg-dark-surface-container animate-pulse" />
          </div>
        </div>
      </div>
    </main>
  );
}

function ReviewsFallback() {
  return (
    <section className="bg-light-surface py-16 border-t border-light-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="h-7 w-56 rounded bg-light-surface-muted animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="h-36 rounded-xl bg-light-surface-muted animate-pulse" />
          <div className="h-36 rounded-xl bg-light-surface-muted animate-pulse" />
          <div className="h-36 rounded-xl bg-light-surface-muted animate-pulse" />
        </div>
      </div>
    </section>
  );
}

export default function VehicleDetailPage({ params }) {
  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Suspense fallback={<HeaderFallback />}>
        <Header />
      </Suspense>

      <Suspense fallback={<VehicleDetailFallback />}>
        <VehicleDetailContent params={params} />
      </Suspense>

      <Suspense fallback={<ReviewsFallback />}>
        <ReviewsLoader />
      </Suspense>

      <Footer />
    </div>
  );
}
