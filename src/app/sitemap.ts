import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/data";
import { INSIGHTS } from "@/lib/data";
import { LOCATION_SLUGS, SERVICE_SLUGS } from "@/lib/constants";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://wensbridge.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${BASE}/`,               lastModified: now, changeFrequency: "weekly",  priority: 1.0 },
    { url: `${BASE}/about`,          lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/services`,       lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/projects`,       lastModified: now, changeFrequency: "weekly",  priority: 0.9 },
    { url: `${BASE}/locations`,      lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/insights`,       lastModified: now, changeFrequency: "weekly",  priority: 0.8 },
    { url: `${BASE}/contact`,        lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/careers`,        lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE}/privacy-policy`, lastModified: now, changeFrequency: "yearly",  priority: 0.3 },
    { url: `${BASE}/terms-of-use`,   lastModified: now, changeFrequency: "yearly",  priority: 0.3 },
    { url: `${BASE}/disclaimer`,     lastModified: now, changeFrequency: "yearly",  priority: 0.3 },
    { url: `${BASE}/cookie-policy`,  lastModified: now, changeFrequency: "yearly",  priority: 0.3 },
  ];

  const servicePages: MetadataRoute.Sitemap = SERVICE_SLUGS.map((slug) => ({
    url:             `${BASE}/services/${slug}`,
    lastModified:    now,
    changeFrequency: "monthly" as const,
    priority:        0.8,
  }));

  const locationPages: MetadataRoute.Sitemap = LOCATION_SLUGS.map((slug) => ({
    url:             `${BASE}/locations/${slug}`,
    lastModified:    now,
    changeFrequency: "monthly" as const,
    priority:        0.85,
  }));

  const projectPages: MetadataRoute.Sitemap = PROJECTS.map((p) => ({
    url:             `${BASE}/projects/${p.slug}`,
    lastModified:    p.updatedAt,
    changeFrequency: "weekly" as const,
    priority:        0.9,
  }));

  const insightPages: MetadataRoute.Sitemap = INSIGHTS.map((i) => ({
    url:             `${BASE}/insights/${i.slug}`,
    lastModified:    i.updatedAt,
    changeFrequency: "monthly" as const,
    priority:        0.7,
  }));

  return [
    ...staticPages,
    ...servicePages,
    ...locationPages,
    ...projectPages,
    ...insightPages,
  ];
}
