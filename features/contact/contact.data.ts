import type { ContactDetailsContent } from "./contact.types";
import { profile } from "@/config/profile";

export const contactDetails: ContactDetailsContent = {
  intro: "For a role, referral, or project inquiry, email me directly or use the form. Including the team and work setup helps me respond quickly.",
  email: profile.email,
  phoneDisplay: profile.phoneDisplay,
  phoneHref: profile.phoneHref,
};

export const contactFormHeading = "Tell me about the role, team, or project.";

export const contactIntro = {
  name: profile.name,
  currentRole: profile.currentRole,
  location: profile.location,
  workModes: profile.workModes,
  roles: profile.openRoles,
  socialLinks: profile.socialLinks,
  linkedinDescription: "The best place to reach me about a role or referral. Include the role, team, and work setup.",
  githubDescription: "Explore my public code and projects.",
  xingDescription: "Connect with me on XING for professional opportunities.",
  recruiterDescription: "Prefer a direct note? Email me or use the contact form below.",
} as const;
