import type { MetadataRoute } from "next";

const baseUrl = "https://dtgcleaning.nl";

interface RouteConfig {
  route: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
}

const staticRoutes: RouteConfig[] = [
  { route: "/", priority: 1, changeFrequency: "weekly" },
  { route: "/schoonmaakdiensten/", priority: 0.9, changeFrequency: "monthly" },
  { route: "/werkgebied/", priority: 0.8, changeFrequency: "monthly" },
  { route: "/over-mij/", priority: 0.7, changeFrequency: "monthly" },
  { route: "/contact/", priority: 0.7, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-02");

  return staticRoutes.map(({ route, priority, changeFrequency }) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
