import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { portfolioData } from "@/features/portfolio";
import { serializeJsonLd } from "@/lib/json-ld";

interface ArtifactLayoutProps {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ArtifactLayoutProps): Promise<Metadata> {
  const { id } = await params;
  const project = portfolioData.find((item) => item.id === id);

  if (!project) return {};

  const title = project.caseStudy
    ? `${project.caseStudy.seoTitle} | ${siteConfig.name}`
    : `${project.description.name} | ${siteConfig.name}`;
  const description = project.caseStudy?.seoDescription
    ?? `Explore ${project.description.name}, ${project.description.title.toLowerCase()}, in ${siteConfig.name}'s software engineering portfolio.`;
  const url = `/artifacts/${project.id}`;
  const image = project.socialImage ?? siteConfig.socialImage;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: `${siteConfig.name} Portfolio`,
      title,
      description,
      url,
      images: [image],
    },
    twitter: {
      card: project.socialImage ? "summary_large_image" : "summary",
      title,
      description,
      images: [image.url],
    },
  };
}

export default async function ArtifactLayout({ children, params }: ArtifactLayoutProps) {
  const { id } = await params;
  const project = portfolioData.find((item) => item.id === id);
  const articleSchema = project?.caseStudy ? {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${siteConfig.url}/artifacts/${project.id}#article`,
    headline: project.caseStudy.seoTitle,
    description: project.caseStudy.seoDescription,
    url: `${siteConfig.url}/artifacts/${project.id}`,
    mainEntityOfPage: `${siteConfig.url}/artifacts/${project.id}`,
    image: `${siteConfig.url}${project.img}`,
    author: { "@id": `${siteConfig.url}/#person` },
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    inLanguage: "en",
  } : null;

  return (
    <>
      {children}
      {articleSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleSchema) }} />
      )}
    </>
  );
}
