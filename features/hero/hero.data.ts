import type { HeroContent } from "./hero.types";
import { profile } from "@/config/profile";

export const heroContent: HeroContent = {
  name: profile.name,
  headline: "I build production systems.",
  currentRole: "Software Engineer",
  currentCompany: profile.currentCompany,
  currentCompanyUrl: profile.currentCompanyUrl,
  roles: ["Software Engineer", "Full-Stack Engineer", "Frontend Engineer", "AI Engineer"],
  location: "Bochum, North Rhine-Westphalia, Germany",
  workModes: "On-site and remote",
  socialLinks: profile.socialLinks,
};
