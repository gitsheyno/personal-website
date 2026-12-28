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
          id: "authentication",
          title: "Authentication and protected routes",
          paragraphs: [
            "After login, Service API issues a shop-bound JWT in an HttpOnly cookie. Plothaus sends the cookie with API requests and does not read the token in browser code. At startup and on protected navigation, the app requests the current user profile from the backend to establish session and activation state.",
            "Protected routes send unauthenticated visitors to login and unactivated accounts to activation before showing order, checkout, and account pages. Permission checks also gate admin views, with a backend recheck for sensitive access. The API remains responsible for authorizing each request and verifying order ownership or staff permissions.",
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
            "A poster design deserves a print that looks as considered as the artwork itself. Posterhaus gives designers and creators a simple path from idea to finished poster: upload the design, choose the print configuration, pay online, and have the posters delivered.",
          ],
        },
        {
          id: "platform",
          title: "What the platform does",
          paragraphs: [
            "Customers upload their artwork, review the file, choose poster options, and check the price before paying online. Guests can start with a browser draft and transfer their files after signing in. The order detail shows the latest status through delivery and, when available, an invoice preview or download.",
          ],
        },
        {
          id: "architecture",
          title: "Architecture",
          paragraphs: [
            "Posterhaus is a hybrid feature based React architecture. Redux Toolkit holds shared state in feature slices for files, orders, products, and checkout. Pages and reusable components handle the UI, while services coordinate business workflows and api_calls handles backend requests. Authentication uses React Context; local UI state stays in components. React Router connects the pages, and public pages are prerendered for SEO.",
            "React, TypeScript, Redux Toolkit, Vite, and i18next power the app. Guest draft metadata uses localStorage and file binaries use IndexedDB. Authenticated order changes use API responses to refresh the order and pricing in Redux. Checkout currently offers online payment; invoice PDF viewing is a later order-detail feature.",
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
        {
          id: "authentication",
          title: "Authentication and protected routes",
          paragraphs: [
            "Service API issues a shop-bound JWT in an HttpOnly cookie after login. Posterhaus sends that cookie with API requests; React Context holds the current user and authentication status, rather than the token itself. On startup, the app asks the API for the current user and refreshes that state after login or logout.",
            "Route guards require authentication and account activation for profile, order, and checkout pages. The poster workspace remains available for anonymous guests. A separate permission guard limits the admin page. An unauthorized API response clears the current session in the UI, while a permission denial leaves the session intact; the backend enforces access to the data and actions.",
          ],
        },
      ],
    },
  },
  {
    id: "druckhaus-service-api",
    description: {
      name: "Service API",
      title: "A shared TypeScript commerce backend for Plothaus and Posterhaus, connecting print configuration, orders, payments, invoicing, and fulfillment.",
    },
    img: "/druckhaus-service-api.svg",
    imageAlt: "Abstract illustration of connected shop, API, and data layers",
    typeLabel: "Backend / API platform",
    relatedProjectIds: ["plothaus", "posterhaus"],
    technologies: ["Node.js", "Express.js", "TypeScript", "MongoDB", "Mongoose", "S3-compatible object storage", "Mollie", "Nodemailer", "Docker", "Nginx"],
    links: {},
    category: "backend",
    caseStudy: {
      introduction:
        "Service API is a multitenant commerce monolith running in Docker. It currently serves two ecommerce storefronts, Plothaus and Posterhaus, plus the Management Panel. The shops have different customer experiences but share product rules, accounts, files, pricing, checkout, invoices, and order status. Customer and staff requests carry a shop identity so data and sessions remain scoped to the correct brand.",
      role: "Software Engineer, working as part of the Druckhaus development team",
      sections: [
        {
          id: "context",
          title: "Context",
          paragraphs: [
            "Plothaus and Posterhaus serve different print needs, while the internal Management Panel oversees orders from both. Service API connects these products to shared order and production data while preserving each shop’s identity.",
          ],
        },
        {
          id: "problem",
          title: "The problem",
          paragraphs: [
            "The shops needed consistent print-order logic without duplicating business rules in each frontend. The backend also had to handle a difficult handoff: customers can configure files as guests, then sign in and transfer that draft into a real order before checkout. Payment callbacks and staff actions must update the correct order even when they arrive later or are repeated.",
          ],
        },
        {
          id: "platform",
          title: "What the backend does",
          paragraphs: [
            "Nginx forwards requests with a trusted shop key. The API validates shop context first, then authenticates the user session. Tenant-owned database queries stay scoped to that shop. Both storefronts load product rules from the API; server-side file preparation and pricing use that configuration when saving orders.",
            "The API can reuse or create an editable account order without discarding an existing cart. Guest files transfer with stable identities, and duplicate attempts or filename conflicts receive explicit handling. Uploaded binaries go to S3-compatible storage, while MongoDB holds file and order records. Pricing combines file totals, shipping, and promotions into an order snapshot in cents.",
            "At checkout, the API validates address snapshots and order state. It creates a Mollie payment, accepts an approved pay-by-invoice order, or records a special order for manual review where the storefront supports it. Later webhooks and staff actions update order status, invoice data, and customer notifications.",
          ],
        },
        {
          id: "architecture",
          title: "Architecture",
          diagram: "service-api-architecture",
          paragraphs: [
            "The Express and TypeScript monolith runs in Docker and groups routes around accounts, products, orders, files, payments, invoices, and management. Nginx supplies the shop key; middleware validates shop context before authentication and domain handlers run. Mongoose models store application state in MongoDB; object storage holds file binaries. Mollie and email transport handle payment and notifications outside the API.",
            "The diagrams show the system boundaries and the order lifecycle from authenticated order creation through payment, production, and invoice delivery. DHL shipping support is available behind configuration and is disabled by default.",
          ],
          handoffs: [
            { system: "Plothaus and Posterhaus", responsibility: "Load product rules, transfer configured files, and display the order and payment state returned by the API." },
            { system: "Management Panel", responsibility: "Uses permission-checked staff routes to operate orders across shops and update production or fulfillment status." },
            { system: "MongoDB", responsibility: "Stores shop-scoped customer, file, order, invoice, and shipping records through Mongoose models." },
            { system: "Object storage", responsibility: "Stores uploaded print files; the API controls access and file attachment to orders." },
            { system: "Mollie", responsibility: "Hosts online payment and sends webhooks that the API reconciles with the stored order." },
            { system: "Email transport", responsibility: "Sends customer notifications triggered by account, payment, and order events." },
          ],
        },
        {
          id: "tenant-isolation",
          title: "Tenant isolation",
          paragraphs: [
            "Request-scoped context uses AsyncLocalStorage. Tenant-owned Mongoose queries and aggregates add a shop filter, while shop-bound JWTs prevent a session from crossing brands. Cross-shop management work uses explicit permission checks and narrowly reasoned unscoped database access.",
          ],
        },
        {
          id: "authentication",
          title: "Authentication and access control",
          paragraphs: [
            "Nginx supplies the trusted shop key, which the API validates before authentication. On login, the service checks credentials and issues a signed JWT containing the user identity, role, and shop key in an HttpOnly cookie. Protected requests verify the token and reject sessions from another shop before reaching the domain handler. Logout clears the cookie; public routes and payment webhooks follow their own entry rules.",
            "Role-based access control combines roles, granular permissions, and resource ownership. Management access requires an admin or superadmin role and the ACCESS_ADMIN_PANEL permission; staff order actions can require MANAGE_ORDERS. Customer actions verify ownership of the relevant order. Frontend route guards shape navigation, while the API makes the final authorization decision for data and mutations.",
          ],
        },
        {
          id: "guest-transfer",
          title: "Guest transfer and files",
          paragraphs: [
            "An authenticated ensure-open request reuses or creates an editable order. Stable guest draft and file identities support guarded transfer into that order, with explicit conflict responses instead of silently replacing customer files. The API authorizes the target order before streaming an upload, then prepares metadata and attaches the stored file to the order.",
          ],
        },
        {
          id: "payment-reconciliation",
          title: "Payment reconciliation",
          paragraphs: [
            "Checkout validates confirmed addresses and current order state before payment. For online checkout, a webhook checks payment state with Mollie, resolves the shop from payment metadata and the stored order, and ignores stale or duplicate transitions. Invoice checkout checks account approval and limits. Plothaus exposes online, invoice, and special-order paths; Posterhaus currently exposes online checkout.",
          ],
        },
        {
          id: "invoice-checkout",
          title: "Atomic invoice checkout",
          paragraphs: [
            "Pay-by-invoice checkout runs in a MongoDB transaction. It reloads the OPEN order, checks customer ownership, confirmed addresses and shipment method, recalculates the total, and checks that the company account is still approved and within its invoice limit.",
            "A guarded write to the customer record requires the approval status to remain approved. If a staff decision changes that status during checkout, the operations conflict instead of accepting an order from an outdated approval check. When checkout succeeds, the invoice payment becomes INVOICE_OPEN, the order advances to IN_PROGRESS, and any promotion use is saved in the same transaction. A failure rolls those writes back together.",
          ],
        },
        {
          id: "invoice-lifecycle",
          title: "Invoice lifecycle",
          paragraphs: [
            "After an order enters production, the API creates the original invoice issue and stores its payload and audit metadata. Frontend utilities render the PDF from that payload. Preview reads the existing issue; downloading records an audited reprint. Staff status changes also trigger the relevant customer notifications.",
          ],
        },
        {
          id: "result",
          title: "Result",
          paragraphs: [
            "The two customer storefronts and the operations interface share business rules and order state. Guest checkout can preserve configured print files through sign-in, while browser drafts, API orders, object storage, payment events, and staff actions have clear ownership boundaries. Invoice preview and reprints remain auditable, with notifications tied to order events.",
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
