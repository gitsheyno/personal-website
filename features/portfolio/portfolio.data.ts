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
        "Plothaus is designed for printing large architectural plans with precision. Upload your files, choose the print configuration, pay online or by invoice, and have the finished plans delivered.",
      role: "Software Engineer, working as part of the Druckhaus development team",
      sections: [
        {
          id: "problem",
          title: "The problem",
          paragraphs: [
            "Printing large architectural plans should be as straightforward as preparing them. Plothaus gives architects and planning teams one clear path: upload the plan, choose the right print configuration, pay online or by invoice, and get the finished prints delivered.",
          ],
        },
        {
          id: "platform",
          title: "What the platform does",
          paragraphs: [
            "Customers upload and review their plans, choose print options, review the order, and select online or invoice payment. They can then track the order through delivery. Registered customers can also manage their profile, addresses, and previous orders.",
          ],
        },
        {
          id: "architecture",
          title: "Architecture",
          diagram: "plothaus-architecture",
          paragraphs: [
            "Plothaus follows an MVC-like architecture. React pages and components act as the views, Redux slices in src/store hold application state as the model, and services coordinate user actions, API requests, and state updates like controllers. The code is organized mainly by technical role in folders such as pages, components, services, api_calls, and store.",
            "React, TypeScript, Redux Toolkit, Vite, and i18next power the app. Guest files persist in browser storage; authenticated changes use API responses to refresh the order and pricing shown in Redux.",
          ],
          handoffs: [
            { system: "Backend API", responsibility: "Product data, account and order persistence, final checkout validation, invoice payment approval checks, order status, and invoice payloads." },
            { system: "Management Panel", responsibility: "Staff review invoice payment requests and advance orders through production, delivery, or pickup. Plothaus displays the resulting state." },
            { system: "Invoice flow", responsibility: "The backend makes an invoice payload available after the production transition. Plothaus renders its PDF for preview; a download first records an audited reprint through the API." },
            { system: "Email", responsibility: "The backend sends activation, invoice request and decision, payment status, invoice availability, delivery, and pickup messages at the relevant events. Plothaus does not send these emails itself." },
            { system: "Mollie", responsibility: "Hosts online payment; Plothaus returns to its result page and reads the latest state from the backend." },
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
      "Redux Toolkit",
      "Vite",
      "i18next",
    ],
    links: {
      demo: "https://www.posterhaus.de/",
    },
    category: "e-commerce",
    caseStudy: {
      introduction:
        "Posterhaus is an online poster-ordering app for designers and anyone turning their own artwork, photos, or illustrations into printed posters.",
      role: "Software Engineer, working as part of the Druckhaus development team",
      sections: [
        {
          id: "problem",
          title: "The problem",
          paragraphs: [
            "A poster design deserves a print that looks as considered as the artwork itself. Posterhaus gives designers and creators a simple path from idea to finished poster: upload the design, choose the print configuration, pay online or by invoice, and have the posters delivered.",
          ],
        },
        {
          id: "platform",
          title: "What the platform does",
          paragraphs: [
            "Customers upload their artwork, review the file, choose poster options, and check the price before choosing online or invoice payment. Guests can start with a browser draft and transfer their files after signing in. The order detail shows the latest status through delivery and, when available, an invoice preview or download.",
          ],
        },
        {
          id: "architecture",
          title: "Architecture",
          paragraphs: [
            "Posterhaus is a hybrid feature based React architecture. Redux Toolkit holds shared state in feature slices for files, orders, products, and checkout. Pages and reusable components handle the UI, while services coordinate business workflows and api_calls handles backend requests. Authentication uses React Context; local UI state stays in components. React Router connects the pages, and public pages are prerendered for SEO.",
            "React, TypeScript, Redux Toolkit, Vite, and i18next power the app. Guest draft metadata uses localStorage and file binaries use IndexedDB. Authenticated order changes use API responses to refresh the order and pricing in Redux. Checkout offers online or invoice payment; invoice PDF viewing is a later order-detail feature.",
          ],
          diagram: "posterhaus-architecture",
          handoffs: [
            { system: "Backend API", responsibility: "Product rules, account and order persistence, final checkout validation, payment creation, order status, and invoice payloads." },
            { system: "Management Panel", responsibility: "Staff manage production and fulfillment. Posterhaus shows the resulting status in the customer's order detail." },
            { system: "Mollie", responsibility: "Hosts online payment. After payment, the customer returns to the order detail page, which reads the current order from the backend." },
            { system: "Invoice flow", responsibility: "Once an invoice is available, Posterhaus builds a PDF in the browser from the backend payload. Downloading first records an audited reprint through the API." },
            { system: "Email", responsibility: "The backend handles account and order notifications. Posterhaus does not send customer emails itself." },
          ],
        },
      ],
    },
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
