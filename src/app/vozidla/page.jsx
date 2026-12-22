import { Suspense } from "react";
import { client } from "@/sanity/lib/client";
import { VEHICLES_QUERY } from "@/sanity/lib/queries";
import VehiclesArchiveClient from "@/components/VehiclesArchiveClient";

export const metadata = {
  title: "Ponuka vozidiel | EKARS Autóbazár Michalovce",
  description:
    "Kompletný archív skladových vozidiel EKARS Autóbazár v Michalovciach. Filtrovanie podľa značky, paliva, prevodovky a ceny.",
};

async function VehiclesArchiveLoader() {
  const vehicles = await client.fetch(
    VEHICLES_QUERY,
    {},
    { cache: "no-store" },
  );

  return (
    <VehiclesArchiveClient vehicles={Array.isArray(vehicles) ? vehicles : []} />
  );
}

export default function VehiclesArchivePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-dark-surface text-dark-on-surface flex items-center justify-center">
          Načítavam archív vozidiel...
        </div>
      }
    >
      <VehiclesArchiveLoader />
    </Suspense>
  );
}
