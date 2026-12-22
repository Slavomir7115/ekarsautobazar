import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";

function extractSecret(request) {
  const { searchParams } = new URL(request.url);
  const querySecret = searchParams.get("secret");
  const headerSecret = request.headers.get("x-sanity-secret");
  const authHeader = request.headers.get("authorization");
  const bearerSecret =
    authHeader && authHeader.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : null;

  return querySecret || headerSecret || bearerSecret || "";
}

function normalizeSlug(body) {
  if (!body || typeof body !== "object") return "";
  if (typeof body.slug === "string") return body.slug.trim();
  if (body.slug && typeof body.slug.current === "string") {
    return body.slug.current.trim();
  }
  return "";
}

export async function POST(request) {
  const expectedSecret = process.env.SANITY_REVALIDATE_SECRET;

  if (!expectedSecret) {
    return NextResponse.json(
      { ok: false, error: "Chýba SANITY_REVALIDATE_SECRET na serveri." },
      { status: 500 },
    );
  }

  const providedSecret = extractSecret(request);
  if (!providedSecret || providedSecret !== expectedSecret) {
    return NextResponse.json(
      { ok: false, error: "Neplatný webhook secret." },
      { status: 401 },
    );
  }

  let body = null;
  try {
    body = await request.json();
  } catch {
    body = null;
  }

  const docType = typeof body?._type === "string" ? body._type.trim() : "";
  const slug = normalizeSlug(body);
  const tags = new Set();

  switch (docType) {
    case "review":
      tags.add("reviews");
      break;
    case "handover":
      tags.add("handovers");
      break;
    case "vehicle":
      tags.add("vehicles");
      if (slug) tags.add(`vehicle:${slug}`);
      break;
    default:
      // Fallback ak _type chýba alebo je neznáme: zneplatníme hlavné kolekcie
      tags.add("vehicles");
      tags.add("reviews");
      tags.add("handovers");
      if (slug) tags.add(`vehicle:${slug}`);
      break;
  }

  for (const tag of tags) {
    revalidateTag(tag, "max");
  }

  return NextResponse.json({
    ok: true,
    revalidated: true,
    type: docType || null,
    slug: slug || null,
    tags: Array.from(tags),
  });
}

export async function GET() {
  return NextResponse.json(
    { ok: false, error: "Použi POST webhook zo Sanity." },
    { status: 405 },
  );
}
