import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { SiteHeader } from "@/features/header";
import { PortfolioSection } from "@/features/portfolio";

const title = `Artifacts | ${siteConfig.name}`;
const description = `Explore ${siteConfig.name}'s software engineering case studies, including Plothaus, Posterhaus, Service API, and their architecture and ordering workflows.`;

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
    </>
  );
}
