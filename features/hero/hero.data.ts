import type { HeroContent } from "./hero.types";
import { profile } from "@/config/profile";

export const heroContent: HeroContent = {
  name: profile.name,
  headline: "I BUILD SOFTWARE PEOPLE USE.",
  summary:
    "Since 2020, I’ve built and shipped software across e-commerce, logistics, open-source tooling, and data-intensive applications. I’ve owned projects end to end, from customer-facing websites to interactive dashboards for operations teams.",
  portrait: "/shayan-portrait-library.jpeg",
  portraitAlt: "Shayan Heidary standing in a library with bookshelves and arched windows behind him",
  currentRole: profile.currentRole,
  currentCompany: profile.currentCompany,
  currentCompanyUrl: profile.currentCompanyUrl,
  roles: profile.openRoles,
  location: profile.location,
  workModes: profile.workModes,
  socialLinks: profile.socialLinks,
};
