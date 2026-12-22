import { cacheLife, cacheTag } from "next/cache";
import { client } from "@/sanity/lib/client";

export type ReviewSource = "google" | "facebook";

export interface ReviewItem {
  _id: string;
  author: string;
  source: ReviewSource;
  rating: number | null;
  vehicleLabel?: string | null;
  city?: string | null;
  quote: string;
}

export interface HandoverItem {
  _id: string;
  description: string;
  imageUrl?: string | null;
}

const REVIEWS_QUERY = `*[_type == "review" && featured == true] | order(_createdAt desc) {
  _id,
  author,
  source,
  rating,
  vehicleLabel,
  city,
  quote
}`;

const HANDOVERS_QUERY = `*[_type == "handover"] | order(_createdAt desc) {
  _id,
  description,
  "imageUrl": photo.asset->url
}`;

export async function getReviews(): Promise<ReviewItem[]> {
  "use cache";
  cacheTag("reviews");
  cacheLife("hours");

  const reviews = await client.fetch<ReviewItem[]>(REVIEWS_QUERY);
  return reviews ?? [];
}

export async function getHandovers(): Promise<HandoverItem[]> {
  "use cache";
  cacheTag("handovers");
  cacheLife("hours");

  const handovers = await client.fetch<HandoverItem[]>(HANDOVERS_QUERY);
  return handovers ?? [];
}

export async function getReviewsData(): Promise<{
  reviews: ReviewItem[];
  handovers: HandoverItem[];
}> {
  const [reviews, handovers] = await Promise.all([
    getReviews(),
    getHandovers(),
  ]);

  return { reviews, handovers };
}
