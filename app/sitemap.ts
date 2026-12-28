import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { portfolioData } from "@/features/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date("2026-12-23"),
      changeFrequency: "monthly",
      priority: 1,
      images: [`${siteConfig.url}${siteConfig.socialImage.url}`],
    },
    {
      url: `${siteConfig.url}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/artifacts`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/contact`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...portfolioData.map((project) => ({
      url: `${siteConfig.url}/artifacts/${project.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...portfolioData
      .filter((project) => project.caseStudy?.sections.some((section) => section.diagram))
      .map((project) => ({
        url: `${siteConfig.url}/artifacts/${project.id}/architecture`,
        changeFrequency: "monthly" as const,
        priority: 0.5,
      })),
  ];
}
