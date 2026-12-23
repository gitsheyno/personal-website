import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { portfolioData } from "@/features/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date("2026-07-25"),
      changeFrequency: "monthly",
      priority: 1,
      images: [`${siteConfig.url}/og.jpg`],
    },
    {
      url: `${siteConfig.url}/artifacts`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...portfolioData.map((project) => ({
      url: `${siteConfig.url}/artifacts/${project.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
