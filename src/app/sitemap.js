import { siteConfig } from "@/data/site";
import { getVehicles } from "@/sanity/lib/vehicles";

export default async function sitemap() {
  const baseUrl = siteConfig.domain.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes = [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/vozidla`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/dovoz`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/financovanie`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/vykup`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/kontakt`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/ochrana-osobnych-udajov`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  let vehicleRoutes = [];
  try {
    const vehicles = await getVehicles();
    if (Array.isArray(vehicles)) {
      vehicleRoutes = vehicles
        .filter((v) => v?.slug)
        .map((v) => ({
          url: `${baseUrl}/vozidla/${v.slug}`,
          lastModified: v._updatedAt ? new Date(v._updatedAt) : now,
          changeFrequency: "weekly",
          priority: 0.8,
        }));
    }
  } catch (err) {
    console.error("Sitemap: nepodarilo sa načítať vozidlá zo Sanity:", err);
  }

  return [...staticRoutes, ...vehicleRoutes];
}
