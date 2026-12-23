import type {
  HeaderContact,
  HeaderIdentity,
  NavigationItem,
} from "./header.types";
import { profile } from "@/config/profile";

export const navigationItems: NavigationItem[] = [
  { label: "About", href: "/about" },
  { label: "Artifacts", href: "/artifacts" },
  { label: "Contact", href: "/contact" },
];

export const headerContact: HeaderContact = {
  phoneDisplay: profile.phoneDisplay,
  phoneHref: profile.phoneHref,
};

export const headerIdentity: HeaderIdentity = {
  name: profile.name,
  currentCompany: profile.currentCompany,
  currentCompanyUrl: profile.currentCompanyUrl,
  socialLinks: profile.socialLinks,
};
