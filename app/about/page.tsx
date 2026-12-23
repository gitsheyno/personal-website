import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { AboutPageView } from "@/features/about";
import { SiteHeader } from "@/features/header";

const title = `About | ${siteConfig.name}`;
const description = `Learn about ${siteConfig.name}, a software engineer in Bochum with experience in e-commerce, logistics, analytics, and open-source software.`;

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
