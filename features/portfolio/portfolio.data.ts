import type { PortfolioItem } from "./portfolio.types";

export const portfolioData: PortfolioItem[] = [
  {
    id: "plothaus",
    description: {
      name: "Plothaus",
      title: "Online shop for CAD plans and large-format plots",
    },
    img: "/plothaus.webp",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "CI/CD",
      "Nginx",
      "Docker",
      "MongoDB",
    ],
    links: {
      demo: "https://www.plothaus.de/",
    },
    category: "e-commerce",
  },
  {
    id: "posterhaus",
    description: {
      name: "Posterhaus",
      title: "Online shop for custom poster printing",
    },
    img: "/posterhaus.webp",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "CI/CD",
      "Nginx",
      "Docker",
      "MongoDB",
    ],
    links: {
      demo: "https://www.posterhaus.de/",
    },
    category: "e-commerce",
  },
  {
    id: "druckhaus",
    description: {
      name: "Druckhaus",
      title: "Digital platform for sustainable print services",
    },
    img: "/druckhaus.webp",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    links: {
      demo: "https://www.druckhaus.co/",
    },
    category: "web-app",
  },
  {
    id: "pickshare-logistics-tools",
    description: {
      name: "Pickshare Logistics Tools (Internal)",
      title: "Booking workflows and delivery-performance dashboards",
    },
    img: "/pickshare.jpeg",
    imageAlt: "Pickshare logo",
    imageFit: "contain",
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "Recharts", "REST APIs"],
    links: {},
    category: "web-app",
  },
  {
    id: "druckhaus-management-panel",
    description: {
      name: "Druckhaus Management Panel (Internal)",
      title: "Internal operations dashboard for orders, fulfillment, and staff",
    },
    img: "/druckhaus-management-panel.webp",
    imageAlt: "Anonymized illustration of the Druckhaus management dashboard with navigation, metrics, and an orders table",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "TanStack Query"],
    links: {},
    category: "web-app",
  },
  {
    id: "knime",
    description: {
      name: "KNIME",
      title: "Open-source analytics platform",
    },
    img: "/knime.webp",
    technologies: ["Vue.js", "Nuxt 3", "TypeScript", "SCSS"],
    links: {
      demo: "https://www.knime.com/downloads",
      source: "https://github.com/orgs/knime/repositories",
    },
    category: "web-app",
  },
  {
    id: "low-carb",
    description: {
      name: "Low-Carb Recipes",
      title: "Light, guilt-free recipes",
    },
    img: "/low-carb.webp",
    technologies: ["React", "Node.js", "Tailwind CSS", "SQLite"],
    links: {
      demo: "https://low-carb-diet-tan.vercel.app/",
      source: "https://github.com/gitsheyno/low-carb-diet",
    },
    category: "web-app",
  },
  {
    id: "internal-ui-library",
    description: {
      name: "Internal UI Library",
      title: "Private reusable React component system",
    },
    img: "/ui-library.svg",
    technologies: ["React", "TypeScript", "Design System", "npm"],
    links: {},
    category: "package",
  },
  {
    id: "internal-utility-package",
    description: {
      name: "Internal Utility Package",
      title: "Private npm toolkit for shared application logic",
    },
    img: "/utility-package.svg",
    technologies: ["TypeScript", "Node.js", "npm", "CI/CD"],
    links: {},
    category: "package",
  },
  {
    id: "fitmentor-ai",
    description: {
      name: "FitMentor AI",
      title: "AI assistance as a Fitness Coach",
    },
    img: "/gym.webp",
    technologies: ["Next.js", "PostgreSQL", "TypeScript", "Tailwind CSS"],
    links: {
      demo: "https://coach-ai-khaki.vercel.app/",
      source: "https://github.com/gitsheyno/coach-ai",
    },
    category: "web-app",
  },
];
