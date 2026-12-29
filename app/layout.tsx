import type { Metadata } from "next";
import localFont from "next/font/local";
import "@/app/globals.css";
import { SiteBackground } from "@/components/layout/SiteBackground";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { siteConfig } from "@/config/site";
import { profile } from "@/config/profile";
import { serializeJsonLd } from "@/lib/json-ld";

const isPreview = process.env.VERCEL_ENV === "preview";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  display: "swap",
});

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteConfig.url}/#person`,
  url: siteConfig.url,
  name: siteConfig.name,
  description: siteConfig.description,
  image: `${siteConfig.url}${siteConfig.socialImage.url}`,
  jobTitle: profile.currentRole,
  worksFor: {
    "@type": "Organization",
    name: profile.currentCompany,
  },
  alumniOf: {
    "@type": "Organization",
    name: profile.education.institution,
  },
  knowsLanguage: profile.languages.map((language) => language.name),
  sameAs: siteConfig.socialLinks,
  knowsAbout: [
    "Software Engineering",
    "Full-Stack Development",
    "Frontend Engineering",
    "E-commerce",
    "API Development",
    "UI Component Libraries",
    "Analytics Interfaces",
    "TypeScript",
    "React",
    "Vue.js",
    "Node.js",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  url: siteConfig.url,
  name: `${siteConfig.name} Portfolio`,
  description: siteConfig.description,
  inLanguage: "en",
  author: { "@id": `${siteConfig.url}/#person` },
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "technology",
  icons: {
    icon: "/icon.ico",
  },
  robots: {
    index: !isPreview,
    follow: !isPreview,
    googleBot: {
      index: !isPreview,
      follow: !isPreview,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={inter.className}>
      <body className="min-h-screen bg-site-background text-site-text antialiased">
        <SiteBackground />
        {children}
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd([personSchema, websiteSchema]) }}
        />
      </body>
    </html>
  );
}
