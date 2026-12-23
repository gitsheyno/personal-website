import { SiteHeader } from "@/features/header";
import { HeroSection } from "@/features";
import { PortfolioPreview } from "@/features/portfolio";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <PortfolioPreview />
      </main>
    </>
  );
}
