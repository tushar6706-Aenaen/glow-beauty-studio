import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { serviceGroups } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    { path: "/", priority: 1, changeFrequency: "weekly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/gallery", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/reviews", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/contact", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/booking", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" as const },
    { path: "/terms", priority: 0.2, changeFrequency: "yearly" as const },
  ];

  const servicePaths = serviceGroups.map((group) => ({
    path: `/services/${group.slug}`,
    priority: 0.8,
    changeFrequency: "weekly" as const,
  }));

  const now = new Date();

  return [...staticPaths, ...servicePaths].map((entry) => ({
    url: new URL(entry.path, siteConfig.url).toString(),
    lastModified: now,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
