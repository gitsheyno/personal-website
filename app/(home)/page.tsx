import { HeroSection } from "@/features/hero";
import { PortfolioPreview } from "@/features/portfolio";
import { RecommendationsPreview } from "@/features/recommendations";
import { getRecommendations } from "@/features/recommendations/recommendations.api";

export default async function HomePage() {
  const recommendations = await getRecommendations();
  console.log("LinkedIn Recommendations Data in root:", recommendations);
  return (
    <>
      <HeroSection />
      <PortfolioPreview />
      <RecommendationsPreview recommendations={recommendations} />
    </>
  );
}
