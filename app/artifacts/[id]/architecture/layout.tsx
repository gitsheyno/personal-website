import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { portfolioData } from "@/features/portfolio";
import { serializeJsonLd } from "@/lib/json-ld";

interface ArchitectureLayoutProps {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ArchitectureLayoutProps): Promise<Metadata> {
  const { id } = await params;
  const project = portfolioData.find((item) => item.id === id);
  const architecture = project?.caseStudy?.sections.find((section) => section.diagram);

  if (!project || !architecture) return {};

  const pageTitle = project.caseStudy?.architectureSeoTitle ?? `${project.description.name} Architecture`;
  const title = `${pageTitle} | ${siteConfig.name}`;
  const description = project.caseStudy?.architectureSeoDescription ?? architecture.paragraphs[0];
  const url = `/artifacts/${project.id}/architecture`;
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

export default async function ArchitectureLayout({ children, params }: ArchitectureLayoutProps) {
  const { id } = await params;
  const project = portfolioData.find((item) => item.id === id);
  const architecture = project?.caseStudy?.sections.find((section) => section.diagram);
  const articleSchema = project && architecture ? {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${siteConfig.url}/artifacts/${project.id}/architecture#article`,
    headline: project.caseStudy?.architectureSeoTitle ?? `${project.description.name} Architecture`,
    description: project.caseStudy?.architectureSeoDescription ?? architecture.paragraphs[0],
    url: `${siteConfig.url}/artifacts/${project.id}/architecture`,
    mainEntityOfPage: `${siteConfig.url}/artifacts/${project.id}/architecture`,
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
