import { portfolioData } from "../portfolio.data";
import { PortfolioView } from "./PortfolioView";

export function PortfolioSection() {
  return <PortfolioView projects={portfolioData} />;
}
