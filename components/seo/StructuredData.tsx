import { siteConfig } from "@/config/site";
import { profile } from "@/config/profile";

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
  author: {
    "@id": `${siteConfig.url}/#person`,
  },
};

export function StructuredData() {
  return <JsonLd data={[personSchema, websiteSchema]} />;
}

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(
          /</g,
          "\\u003c"
        ),
      }}
    />
  );
}
