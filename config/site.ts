import { profile } from "@/config/profile";

const fallbackSiteUrl = "https://sheyno.vercel.app";

export const siteConfig = {
  name: profile.name,
  title: `${profile.name} | Software Engineer in Bochum`,
  description:
    `${profile.name} is a software engineer in Bochum building React storefronts, TypeScript APIs, and shared UI packages for digital commerce.`,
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
    "E-commerce Development",
    "API Development",
    "React Component Library",
    "TypeScript",
    "React",
    "Node.js",
    "Next.js",
  ],
  socialLinks: [
    profile.socialLinks.github,
    profile.socialLinks.linkedin,
    profile.socialLinks.xing,
  ],
} as const;
