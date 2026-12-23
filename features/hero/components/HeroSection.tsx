import { heroContent } from "../hero.data";
import { HeroView } from "./HeroView";

export function HeroSection() {
  return <HeroView content={heroContent} />;
}
