import type { MetadataRoute } from "next";
import { getAllSchoolSlugs, getFilterOptions } from "@/lib/data";
import { absoluteUrl } from "@/lib/site";
import { boardRoutes, stateToSlug } from "@/lib/seo-routes";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticUrls: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: absoluteUrl("/schools"), lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: absoluteUrl("/counselling"), lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/privacy-policy"), lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: absoluteUrl("/terms"), lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    ...boardRoutes.map((b) => ({
      url: absoluteUrl(`/boarding-schools/${b.slug}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
  ];

  let schoolUrls: MetadataRoute.Sitemap = [];
  let stateUrls: MetadataRoute.Sitemap = [];
  try {
    const [slugs, filterOptions] = await Promise.all([getAllSchoolSlugs(), getFilterOptions()]);
    schoolUrls = slugs.map((s) => ({
      url: absoluteUrl(`/schools/${s.slug}`),
      lastModified: s.updated_at ? new Date(s.updated_at) : now,
      changeFrequency: "weekly",
      priority: 0.8,
    }));
    stateUrls = filterOptions.states.map((s) => ({
      url: absoluteUrl(`/states/${stateToSlug(s.state)}`),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    }));
  } catch {
    schoolUrls = [];
  }

  return [...staticUrls, ...stateUrls, ...schoolUrls];
}
