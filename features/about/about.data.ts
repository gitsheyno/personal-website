import { profile } from "@/config/profile";
import { experiences } from "@/features/experience";

const experienceSummaries: Record<string, string> = {
  druckhaus:
    "I architected and shipped a multi-tenant e-commerce system across multiple shops. I also built the internal management dashboard from design through delivery, bringing orders, shipments, production status, payment workflows, and permissions into one place.",
  pickshare:
    "I owned the tour assignment workflows for drivers and stakeholders, improving how deliveries were coordinated. I also shaped the frontend design system with reusable components and built booking workflows and delivery-performance dashboards for operations teams.",
  knime:
    "I evolved an open-source Vue.js component library published on npm, taking components through implementation, documentation, and testing. I also developed the core interface for a SaaS analytics product and added automated tests to its release pipeline.",
  "programmers-house":
    "I delivered React and Node.js applications from customer requirements through release, designing accessible frontends and REST APIs. I built reusable UI patterns, added automated tests, and developed real-time features that kept availability and status updates in sync.",
};

export const aboutContent = {
  name: profile.name,
  currentRole: profile.currentRole,
  currentCompany: profile.currentCompany,
  currentCompanyUrl: profile.currentCompanyUrl,
  location: profile.location,
  workModes: profile.workModes,
  openRoles: profile.openRoles,
  intro: [
    `I’m ${profile.name}, a software engineer based in ${profile.location}. I currently work at ${profile.currentCompany}, building software for digital print services.`,
    "Since 2020, I’ve worked across e-commerce, logistics, analytics, and open-source tooling. My work spans customer-facing products, internal operations tools, and reusable components that help teams ship consistently.",
    "I use AI agents to handle repetitive work and improve delivery. I make the architecture and implementation decisions, review every change, and write or refine code myself when needed. I take responsibility for everything I ship and keep learning how to work with agents more effectively.",
  ],
  experience: experiences.map((experience) => ({
    ...experience,
    summary: experienceSummaries[experience.id] ?? experience.achievements[0],
  })),
  education: {
    degree: "Master’s in IT Management",
    institution: "Berlin School of Business and Innovation",
    location: "Berlin, Germany",
    period: "2023–2025",
  },
  languages: [
    { name: "English", proficiency: "Full professional proficiency" },
    { name: "German", proficiency: "Professional working proficiency" },
  ],
  languagesSummary: "I’ve worked in both English and German.",
  technologies: Array.from(
    new Set(experiences.flatMap((experience) => experience.technologies)),
  ),
  openSource:
    "At KNIME, I owned and evolved an open-source Vue.js component library published on npm, building accessible components with Storybook documentation and visual testing.",
  socialLinks: profile.socialLinks,
} as const;
