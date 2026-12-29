import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { ContactIntro, ContactSection } from "@/features/contact";
import { SiteHeader } from "@/features/header";

const title = `Contact | ${siteConfig.name}`;
const description = `Contact ${siteConfig.name} about software engineering roles, React and TypeScript development, or full-stack projects.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: `${siteConfig.name} Portfolio`,
    title,
    description,
    url: "/contact",
    images: [siteConfig.socialImage],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: [siteConfig.socialImage.url],
  },
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-svh bg-site-navy">
        <ContactIntro />
        <ContactSection />
      </main>
    </>
  );
}
