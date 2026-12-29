import { SiteHeader } from "@/features/header";
import { HeroSection } from "@/features";
import { PortfolioPreview } from "@/features/portfolio";
import { JsonLd } from "@/components/seo/StructuredData";
import { siteConfig } from "@/config/site";

const profilePageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${siteConfig.url}/#profile`,
  url: siteConfig.url,
  name: siteConfig.title,
  description: siteConfig.description,
  mainEntity: { "@id": `${siteConfig.url}/#person` },
  isPartOf: { "@id": `${siteConfig.url}/#website` },
};

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <PortfolioPreview />
      </main>
      <JsonLd data={profilePageSchema} />
    </>
  );
}
