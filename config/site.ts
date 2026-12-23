import { profile } from "@/config/profile";

const fallbackSiteUrl = "https://sheyno.vercel.app";

export const siteConfig = {
  name: profile.name,
  title: `Software Engineer | Full-Stack Engineer | Frontend Engineer — ${profile.name}`,
  description:
    `${profile.name} is a Software Engineer in Bochum, Germany, building full-stack and frontend software for e-commerce, logistics, and data-intensive applications.`,
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? fallbackSiteUrl).replace(/\/$/, ""),
  locale: "en_US",
  socialImage: {
    url: "/shayan-portrait-library.jpeg",
    width: 719,
    height: 1280,
    alt: `Portrait of ${profile.name}, Software Engineer`,
  },
  keywords: [
    profile.name,
    "Software Engineer",
    "Full-Stack Engineer",
    "Frontend Engineer",
    "Software Engineer Bochum",
    "E-commerce Software",
    "Logistics Software",
    "Data-Intensive Applications",
    "TypeScript",
    "Next.js",
    "React",
  ],
  socialLinks: [
    profile.socialLinks.github,
    profile.socialLinks.linkedin,
  ],
} as const;
