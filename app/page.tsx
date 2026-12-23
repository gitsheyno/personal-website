import { SiteHeader } from "@/features/header";
import {
  ContactSection,
  ExperienceSection,
  HeroSection,
  SkillsSection,
} from "@/features";
import { PortfolioPreview } from "@/features/portfolio";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <ExperienceSection />
        <SkillsSection />
        <PortfolioPreview />
        <ContactSection />
      </main>
    </>
  );
}
