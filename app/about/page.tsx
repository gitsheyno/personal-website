import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { profile } from "@/config/profile";
import { AboutPageView } from "@/features/about";
import { SiteHeader } from "@/features/header";

const title = `About | ${siteConfig.name}`;
const description = `Meet ${siteConfig.name}, a software engineer in Bochum with a ${profile.education.degree} from Berlin. Explore work in commerce, analytics, and English- and German-speaking teams.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: `${siteConfig.name} Portfolio`,
    title,
    description,
    url: "/about",
    images: [siteConfig.socialImage],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: [siteConfig.socialImage.url],
  },
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-svh bg-site-navy">
        <AboutPageView />
      </main>
    </>
  );
}
