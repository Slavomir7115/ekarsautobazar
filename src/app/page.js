import { Suspense } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import InventoryWithFilters from "@/components/InventoryWithFilters";
import ServicesSection from "@/components/ServicesSection";
import ReviewsSection from "@/components/ReviewsSection";
import FaqAndCta from "@/components/FaqAndCta";
import Footer from "@/components/Footer";
import { client } from "@/sanity/lib/client";
import { VEHICLES_QUERY } from "@/sanity/lib/queries";
import { getReviewsData } from "@/sanity/lib/reviews";

async function VehiclesLoader() {
  const vehicles = await client.fetch(
    VEHICLES_QUERY,
    {},
    { cache: "no-store" },
  );

  return (
    <InventoryWithFilters vehicles={Array.isArray(vehicles) ? vehicles : []} />
  );
}

async function ReviewsLoader() {
  const { reviews, handovers } = await getReviewsData();
  return <ReviewsSection reviews={reviews} handovers={handovers} />;
}

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <Hero />

        <Suspense
          fallback={
            <div className="min-h-[320px] bg-dark-surface text-dark-on-surface flex items-center justify-center">
              Načítavam ponuku vozidiel...
            </div>
          }
        >
          <VehiclesLoader />
        </Suspense>

        <ServicesSection />

        <Suspense fallback={null}>
          <ReviewsLoader />
        </Suspense>

        <FaqAndCta />
      </main>

      <Footer />
    </div>
  );
}
