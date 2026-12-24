import type { PortfolioItem } from "./portfolio.types";

export const portfolioData: PortfolioItem[] = [
  {
    id: "plothaus",
    description: {
      name: "Plothaus",
      title: "An online ordering platform for large-format printing",
    },
    img: "/plothaus.webp",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Redux Toolkit",
      "React Router",
      "i18next",
      "SCSS Modules",
      "Docker",
      "Nginx",
    ],
    links: {
      demo: "https://www.plothaus.de/",
    },
    category: "e-commerce",
    caseStudy: {
      introduction:
        "Plothaus helps customers turn technical drawings, construction plans, presentation graphics, and posters into print orders. Customers can upload files, review detected print information, choose production options, and arrange delivery or collection. The product brings those steps into one online workflow.",
      role: "Software Engineer, working as part of the Druckhaus development team",
      sections: [
        {
          id: "problem",
          title: "The problem",
          paragraphs: [
            "A large-format print order involves more than uploading a document. Customers need to check each file’s format and print settings, select the right options, understand the order before paying, and choose how to receive it. Plothaus gives them a guided way to complete those decisions online.",
          ],
        },
        {
          id: "platform",
          title: "What the platform does",
          paragraphs: [
            "The customer workflow covers file upload and review, print option selection, checkout, and order tracking. Registered customers can also manage their profile, addresses, and previous orders. Plothaus’s public site describes the core journey as upload, check, choose options, and select delivery or collection.",
          ],
        },
        {
          id: "architecture",
          title: "Frontend architecture",
          paragraphs: [
            "Plothaus has a React and TypeScript frontend connected to separate backend services through an API. Pages and routes organize the customer journey; Redux Toolkit holds shared order, file, user, and interface state. A service layer handles operations such as file uploads, orders, payments, and account data.",
            "The ordering workspace brings file handling and print options together before checkout. The frontend also supports guest drafts stored in the browser. Public pages are prerendered during the Vite build, while the interactive ordering flow runs in the browser. The production frontend is served through Nginx.",
          ],
        },
        {
          id: "contributions",
          title: "What I built",
          paragraphs: [
            "I’m documenting my specific contributions, the decisions behind them, and the results here.",
          ],
        },
      ],
    },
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
