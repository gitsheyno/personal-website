import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { JsonLd } from "@/components/seo/StructuredData";
import { SiteHeader } from "@/features/header";
import { PortfolioSection, portfolioData } from "@/features/portfolio";

const title = `Artifacts | ${siteConfig.name}`;
const description = `Explore ${siteConfig.name}'s case studies across print storefronts, a shared commerce API, KNIME analytics and UI components, and internal logistics tools.`;
const url = `${siteConfig.url}/artifacts`;

const artifactsSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${url}#collection`,
  url,
  name: title,
  description,
  isPartOf: { "@id": `${siteConfig.url}/#website` },
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: portfolioData.length,
    itemListElement: portfolioData.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.description.name,
      url: `${url}/${project.id}`,
    })),
  },
};

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/artifacts" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: `${siteConfig.name} Portfolio`,
    title,
    description,
    url: "/artifacts",
    images: [siteConfig.socialImage],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: [siteConfig.socialImage.url],
  },
};

export default function ArtifactsPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-svh bg-site-white">
        <PortfolioSection />
      </main>
      <JsonLd data={artifactsSchema} />
    </>
  );
}
