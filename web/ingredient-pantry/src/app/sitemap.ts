import { dishGuides, ingredientCombos } from "@/lib/seo-pages";
import { siteUrl } from "@/lib/site-url";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const now = new Date();

  const core: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/recipes-with`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/ingredients-for`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/unlock`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];

  const combos: MetadataRoute.Sitemap = ingredientCombos.map((c) => ({
    url: `${base}/recipes-with/${c.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const dishes: MetadataRoute.Sitemap = dishGuides.map((d) => ({
    url: `${base}/ingredients-for/${d.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...core, ...combos, ...dishes];
}
