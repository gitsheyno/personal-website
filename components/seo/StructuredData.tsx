import { siteConfig } from "@/config/site";
import { profile } from "@/config/profile";

const profilePageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${siteConfig.url}/#profile`,
  url: siteConfig.url,
  name: siteConfig.title,
  description: siteConfig.description,
  mainEntity: {
    "@type": "Person",
    "@id": `${siteConfig.url}/#person`,
    name: siteConfig.name,
    url: siteConfig.url,
    jobTitle: "Software Engineer",
    worksFor: {
      "@type": "Organization",
      name: profile.currentCompany,
    },
    sameAs: siteConfig.socialLinks,
    knowsAbout: [
      "Software Engineering",
      "Full-Stack Development",
      "Frontend Engineering",
      "E-commerce",
      "Logistics Software",
      "Data-Intensive Applications",
      "TypeScript",
      "Next.js",
      "React",
      "Web Performance",
    ],
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  url: siteConfig.url,
  name: `${siteConfig.name} Portfolio`,
  description: siteConfig.description,
  inLanguage: "en",
  author: {
    "@id": `${siteConfig.url}/#person`,
  },
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify([profilePageSchema, websiteSchema]).replace(
          /</g,
          "\\u003c"
        ),
      }}
    />
  );
}
