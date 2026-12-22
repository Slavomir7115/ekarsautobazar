import { cacheLife, cacheTag } from "next/cache";
import { client } from "@/sanity/lib/client";
import { VEHICLE_BY_SLUG_QUERY, VEHICLES_QUERY } from "@/sanity/lib/queries";

export async function getVehicleBySlug(slug) {
  "use cache";
  cacheTag("vehicles");
  cacheTag(`vehicle:${slug}`);
  cacheLife("hours");

  return client.fetch(VEHICLE_BY_SLUG_QUERY, { slug });
}

export async function getVehicles() {
  "use cache";
  cacheTag("vehicles");
  cacheLife("hours");

  return client.fetch(VEHICLES_QUERY);
}
