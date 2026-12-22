import { client } from "@/sanity/lib/client";
import { VEHICLE_BY_SLUG_QUERY, VEHICLES_QUERY } from "@/sanity/lib/queries";

export async function getVehicleBySlug(slug) {
  return client.fetch(VEHICLE_BY_SLUG_QUERY, { slug }, { cache: "no-store" });
}

export async function getVehicles() {
  return client.fetch(VEHICLES_QUERY, {}, { cache: "no-store" });
}
