import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { portfolioData } from "@/features/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      images: [`${siteConfig.url}${siteConfig.socialImage.url}`],
    },
    {
      url: `${siteConfig.url}/about`,
    },
    {
      url: `${siteConfig.url}/artifacts`,
    },
    {
      url: `${siteConfig.url}/contact`,
    },
    ...portfolioData.map((project) => ({
      url: `${siteConfig.url}/artifacts/${project.id}`,
    })),
    ...portfolioData
      .filter((project) => project.caseStudy?.sections.some((section) => section.diagram))
      .map((project) => ({
        url: `${siteConfig.url}/artifacts/${project.id}/architecture`,
      })),
  ];
}
