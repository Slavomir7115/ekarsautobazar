import { client } from "@/sanity/lib/client";
import { VEHICLE_BY_SLUG_QUERY, VEHICLES_QUERY } from "@/sanity/lib/queries";

export async function getVehicleBySlug(slug) {
  return client.fetch(
    VEHICLE_BY_SLUG_QUERY,
    { slug },
    { next: { revalidate: 3600 } },
  );
}

export async function getVehicles() {
  return client.fetch(VEHICLES_QUERY, {}, { next: { revalidate: 3600 } });
}
