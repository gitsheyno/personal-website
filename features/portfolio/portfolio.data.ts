import type { PortfolioItem } from "./portfolio.types";

const knimeComponentUrl = (name: string) =>
  `https://knime.github.io/webapps-common/?q=${encodeURIComponent(name)}`;

export const portfolioData: PortfolioItem[] = [
  {
    id: "posterhaus",
    featured: true,
    description: {
      name: "Posterhaus",
      title: "Custom poster printing, from artwork upload to checkout",
    },
    img: "/posterhaus.webp",
    imageAlt: "Poster prints and artwork displayed beside a large-format printer",
    socialImage: {
      url: "/posterhaus.webp",
      width: 1200,
      height: 800,
      alt: "Poster prints and artwork displayed beside a large-format printer",
    },
    technologies: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "Vite",
      "i18next",
      "CI/CD",
    ],
    links: {
      demo: "https://www.posterhaus.de/",
    },
    relatedProjectIds: ["druckhaus-service-api", "druckhaus-management-panel"],
    category: "e-commerce",
    caseStudy: {
      introduction:
        "Posterhaus is an online poster-ordering app for designers and anyone turning their own artwork, photos, or illustrations into printed posters.",
      role: "Software Engineer",
      ownership: {
        summary:
          "I architected and built Posterhaus from the ground up, owning its API and state layers, upload and ordering flows, authentication, checkout and payments, and a 7-route SSG pipeline with centralized SEO configuration.",
        bullets: [
          "Designed the frontend architecture: a shared HTTP client, feature API modules, workflow services, presentation components, and four Redux slices for orders, files, checkout, and products.",
          "Built the upload workspace with drag-and-drop intake, file analysis, print options, pricing, and ordered upload and save operations. Serialized file mutations and guarded updates across session changes.",
          "Built upload recovery with per-file cancellation, progress and error handling, browser draft storage, and resumable transfer into an account.",
          "Built checkout with order summaries, addresses, shipping, notes, payment checks, and recovery from interrupted payments. Integrated Mollie through the backend payment API.",
          "Delivered self-service promotion codes in checkout. Customers can apply or remove a code and immediately see the backend-confirmed discount and total; I built the selection UI, API integration, Redux updates, and eligibility error feedback.",
          "Implemented registration, login, activation, password reset and update flows, protected routes, and session-aware API handling. Authentication uses a JWT in an HttpOnly cookie.",
          "Built account and order views with profile and address management, search and filters, pagination in 10-order batches, order details, and status mapping.",
          "Connected invoice payloads to browser PDF previews and audited downloads from order details.",
          "Added German and English language switching for the public and customer-facing experience.",
          "Built SSG for seven public routes with route-specific HTML generated at build time. Configured Nginx to serve prerendered pages and fall back to the app for private routes.",
          "Designed centralized SEO settings with route-specific titles, descriptions, canonical URLs, and indexing rules. Public metadata appears in generated HTML; private pages use noindex, nofollow.",
          "Contributed to the Posterhaus CI/CD pipeline and release process.",
        ],
      },
      seoTitle: "Posterhaus | Custom Poster Printing",
      seoDescription:
        "Case study of a React and TypeScript poster storefront: file analysis, guest drafts, promotion codes, checkout, SSG, SEO, and online or invoice payment.",
      architectureSeoTitle: "Posterhaus Frontend Architecture",
      architectureSeoDescription:
        "Posterhaus connects React pages, Redux feature slices, workflow services, API integration, and guest drafts in its frontend architecture.",
      sections: [
        {
          id: "context",
          title: "A design-led poster shop",
          paragraphs: [
            "Posterhaus is the customer-facing shop for artwork, photos, and illustrations printed as posters.",
          ],
        },
        {
          id: "architecture",
          title: "Frontend architecture",
          paragraphs: [
            "Posterhaus organizes its React app around product features and shared workflows.",
          ],
          bullets: [
            "Redux holds files, orders, products, and checkout state.",
            "Services coordinate uploads and orders through the API layer.",
            "Saved API responses refresh the configuration and price on screen.",
            "React Context tracks authentication; browser storage holds guest drafts.",
            "Public pages are prerendered for search visibility.",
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
          title: "Sessions and permission checks",
          paragraphs: [
            "Service API issues a shop-bound JWT in an HttpOnly cookie after login.",
          ],
          bullets: [
            "Posterhaus sends that cookie with API requests; React Context holds the current user and authentication status, rather than the token itself.",
            "On startup, the app asks the API for the current user and refreshes that state after login or logout.",
            "Route guards require authentication and account activation for profile, order, and checkout pages.",
            "The poster workspace remains available for anonymous guests.",
            "A permission-based guard limits the admin page.",
            "An unauthorized API response clears the current session in the UI, while a permission denial leaves the session intact; the backend enforces access to the data and actions.",
          ],
        },
        {
          id: "file-preparation",
          title: "Artwork analysis and upload",
          paragraphs: [
            "The upload workflow analyzes artwork in the browser and prepares the file information needed for poster configuration.",
          ],
          bullets: [
            "Customers can cancel an individual file while it is queued or being analyzed.",
            "Once that file enters saving, the operation moves to server persistence and cancellation is closed.",
            "The app loads product options and limitations from the API, then applies defaults and presents valid print choices in the workspace.",
            "Signed-in changes refresh the order and price from the API response.",
          ],
        },
        {
          id: "guest-to-account",
          title: "Guest drafts through sign-in",
          paragraphs: [
            "Guests can keep draft metadata in localStorage and artwork binaries in IndexedDB.",
          ],
          bullets: [
            "On sign-in, the transfer uses stable file identities and checks for conflicts with the existing account order rather than replacing files without a decision.",
            "The transfer verifies the saved files and their configurations against the backend order before removing local draft data.",
            "This keeps an interrupted or partly completed transfer recoverable.",
          ],
        },
        {
          id: "order-state",
          title: "Consistent workspace state",
          paragraphs: [
            "Posterhaus serializes authenticated file changes and refreshes its Redux order and file state from API responses.",
          ],
          bullets: [
            "Its services also track the active workspace session so a late response from an earlier session cannot overwrite the order currently on screen.",
          ],
        },
        {
          id: "checkout-flow",
          title: "Online and invoice payment",
          paragraphs: [
            "Posterhaus offers online payment through Mollie and pay by invoice for eligible accounts.",
          ],
          bullets: [
            "The API validates the order and records the selected payment path. For online payment, it creates the Mollie payment; after the customer returns, Posterhaus reads the current order from the backend to show the recorded result.",
            "For invoice payment, the API checks account approval and the invoice limit before accepting the order.",
          ],
        },
        {
          id: "invoice-viewing",
          title: "Invoice access and audit trail",
          paragraphs: [
            "When an invoice becomes available, Posterhaus retrieves the stored invoice payload and builds its PDF in the browser.",
          ],
          bullets: [
            "Preview reads the payload, while download first records an audited reprint through the API.",
          ],
        },
        {
          id: "result",
          title: "From artwork to placed order",
          paragraphs: [
            "Posterhaus connects artwork analysis, poster options, guest draft transfer, and online or invoice checkout to a saved backend order.",
          ],
          bullets: [
            "The order detail continues to show backend state and makes the invoice available when it has been issued.",
          ],
        },
      ],
    },
  },
  {
    id: "druckhaus-management-panel",
    featured: true,
    description: {
      name: "Druckhaus Management Panel (Internal)",
      title: "One operations app for orders, customers, production, invoices, and staff access",
    },
    img: "/druckhaus-management-panel.webp",
    imageAlt: "Abstract illustration of an operations console with order rows and production queues",
    socialImage: {
      url: "/druckhaus-management-panel.webp",
      width: 1200,
      height: 800,
      alt: "Druckhaus Management Panel operations illustration",
    },
    typeLabel: "Internal operations application",
    technologies: ["React", "TypeScript", "Vite", "TanStack Query", "i18next", "Tailwind CSS", "@druckhaus/ui", "CI/CD"],
    links: {},
    relatedProjectIds: ["plothaus", "posterhaus", "druckhaus-service-api"],
    category: "web-app",
    caseStudy: {
      introduction:
        "The Management Panel gives staff one place to manage orders from Plothaus and Posterhaus. It brings production, invoices, customer requests, and access controls together.",
      role: "Software Engineer",
      ownership: {
        summary:
          "I led the greenfield Druckhaus Management Panel, defining a domain-oriented architecture and central API layer for a permission-based app serving two shops. I built key-based data caching and core order and customer workflows, including pay-by-invoice decisions.",
        bullets: [
          "Established a domain-oriented architecture across nine features: orders, customers, invoices, files, staff, shipping, settings, dashboard, and products. Each keeps its pages, hooks, services, API code, mappers, and types together.",
          "Designed a central API layer with a factory-created HTTP client and one endpoint registry. Domain integrations map server responses; services hold business rules; hooks supply data to pages.",
          "Introduced TanStack Query cache keys for orders, customers, invoice previews, and products. Mutations refresh affected views, and logout clears staff data from the cache.",
          "Built cross-shop views and a shared shop selector for Plothaus and Posterhaus. Shop selection filters records; permissions and backend checks control access.",
          "Built order search, filters, 20-order pages, details, history, status updates, and production and fulfillment views. Status changes refresh cached order lists.",
          "Built customer search, profiles, linked orders, and pay-by-invoice decisions with approval limits, optional rejection notes, editing, validation, and update feedback. Account deletion requests are visible for review.",
          "Implemented a central permission policy for routes and actions. The shared API client handles expired sessions, and logout removes cached staff data.",
          "Contributed to the Management Panel CI/CD pipeline and release process.",
        ],
      },
      seoTitle: "Management Panel | Print Shop Operations",
      seoDescription:
        "Case study of a React operations app for two print shops, covering cross-shop orders, staff permissions, invoice requests, and production workflows.",
      architectureSeoTitle: "Management Panel Architecture and Staff Flow",
      architectureSeoDescription:
        "The Management Panel organizes React features by domain and connects permission-checked staff workflows to Service API through typed integration layers.",
      sections: [
        {
          id: "context",
          title: "One workspace for two shops",
          paragraphs: [
            "Plothaus and Posterhaus offer different customer journeys, but their orders enter the same production operation.",
          ],
          bullets: [
            "The Management Panel reads those orders through Service API and lets staff work across both shops from one interface.",
            "The selected shop narrows a view; it does not grant access to data.",
          ],
        },
        {
          id: "problem",
          title: "The operations challenge",
          paragraphs: [
            "Operational work spans two brands and several kinds of records.",
          ],
          bullets: [
            "Staff need to find the right order, understand its payment and production state, inspect print files, make permitted status changes, and answer customer requests without switching between storefront UIs.",
            "The interface also has to handle incomplete records, loading and permission states, and stale responses safely.",
          ],
        },
        {
          id: "platform",
          title: "From order review to production",
          paragraphs: [
            "Staff search, filter, sort, and page through orders across shops.",
          ],
          bullets: [
            "An order detail brings together status and payment history, files, production information, and invoice availability.",
            "Production and delivery queues group orders by status; the shop selector narrows the view.",
            "The panel also supports customer records and invoice requests, staff permission management, and settings.",
            "Orders is the current entry point; the metrics dashboard is disabled.",
            "Shipping and pickup screens are optional build-gated functionality rather than part of the normal production navigation.",
          ],
        },
        {
          id: "architecture",
          title: "Feature-based React architecture",
          diagram: "management-panel-architecture",
          paragraphs: [
            "The React app organizes code by operational feature.",
          ],
          bullets: [
            "Each feature keeps its pages, hooks, services, API code, and types together.",
            "TanStack Query manages server data and refreshes views after changes.",
            "Local and context state handle forms, dialogs, and the selected shop.",
            "Service API persists data and enforces access rules.",
          ],
          handoffs: [
            { system: "Service API", responsibility: "Authenticates staff, checks roles and permissions, serves cross-shop orders and customers, persists status changes, and supplies invoice payloads." },
            { system: "Plothaus and Posterhaus", responsibility: "Create customer orders and configured print files that staff later review in the panel." },
            { system: "File storage", responsibility: "Service API authorizes file access and returns download links; the panel can collect order files into a ZIP for production." },
            { system: "Invoice flow", responsibility: "Service API issues and audits invoices; the panel renders PDF previews and audited downloads from the returned payload." },
          ],
        },
        {
          id: "authentication",
          title: "Staff sessions and permissions",
          paragraphs: [
            "Staff sign in through Service API using an HttpOnly session cookie.",
          ],
          bullets: [
            "The browser sends same-origin /api requests with credentials; the proxy supplies the trusted shop key.",
            "Session bootstrap checks for an admin or superadmin role and ACCESS_ADMIN_PANEL before the panel loads protected routes.",
            "Route and action guards use the staff permission list to shape the UI.",
            "Service API authorizes every request.",
            "A 401 clears the frontend session and TanStack Query cache, preventing data from one staff session from carrying into the next.",
            "The shop selector remains a filter, not an authorization boundary.",
          ],
        },
        {
          id: "order-workflow",
          title: "Order and payment tracking",
          paragraphs: [
            "Order filters live in the URL, so staff can return to a specific view.",
          ],
          bullets: [
            "Query keys separate list filters from individual orders.",
            "The detail page shows status and payment history alongside production files and invoice availability.",
            "Authorized staff can update order or invoice payment status, add a note or tracking detail, set an invoice title when production begins, and control relevant email notifications.",
            "Service API validates and persists each transition.",
            "After a successful status update, the detail cache receives the returned order and the list is invalidated for a fresh read.",
            "The page also guards against late responses from an earlier edit session.",
            "The integration mapper reports missing order fields as issues instead of guessing values.",
            "The panel keeps such records visible for investigation, while blocking status changes on incomplete orders.",
          ],
        },
        {
          id: "print-files",
          title: "Print-ready file details",
          paragraphs: [
            "An order detail can show per-file production information, including selected pages, copies, paper and color choices, and finishing steps.",
          ],
          bullets: [
            "The panel builds production groups from the stored file configuration so staff can see the work required for each print path.",
            "When files are needed, the panel requests authorized download links from Service API and can assemble an order ZIP in the browser.",
          ],
        },
        {
          id: "invoices",
          title: "Invoice access and audit trail",
          paragraphs: [
            "The panel reads an issued invoice payload from Service API and builds its PDF preview in the browser.",
          ],
          bullets: [
            "Downloading an invoice first calls the audited reprint endpoint, then renders and delivers the returned PDF payload.",
            "The backend owns invoice issue and audit records.",
          ],
        },
        {
          id: "customer-requests",
          title: "Customer requests",
          paragraphs: [
            "Staff can search customers, open account details, and review linked order history.",
          ],
          bullets: [
            "In the customer detail screen, they can approve or reject a pay-by-invoice request with an approval limit and optional note; the API saves the decision and the customer view refreshes.",
            "Account deletion status is visible there but read-only.",
          ],
        },
        {
          id: "staff-access",
          title: "Staff access and data states",
          paragraphs: [
            "Authorized staff can inspect the permission catalog and update staff permissions when the backend supports those endpoints.",
          ],
          bullets: [
            "Route and control visibility improve navigation, while Service API checks access again before returning data or accepting changes.",
            "The UI presents loading, empty, access-denied, request-error, and partial-record states instead of substituting mock records.",
            "A 401 clears cached query data so another staff session cannot inherit the previous view.",
          ],
        },
        {
          id: "optional-shipping",
          title: "Optional shipping tools",
          paragraphs: [
            "Shipment and pickup screens are behind a build flag.",
          ],
          bullets: [
            "They are available in local development and can be enabled in staging, but are normally omitted from the production build.",
            "When enabled, authorized staff work through Service API and its carrier integration.",
          ],
        },
        {
          id: "result",
          title: "Shared operations with clear boundaries",
          paragraphs: [
            "One interface connects order review, payment and production status, customer invoice requests, file and invoice tools, and staff permissions across two storefronts.",
          ],
          bullets: [
            "Frontend filters and guards help staff navigate the work, while Service API retains authority over tenant data, status changes, and permissions.",
          ],
        },
      ],
    },
  },
  {
    id: "druckhaus-service-api",
    featured: true,
    description: {
      name: "Service API",
      title: "Multitenant commerce backend for two print shops",
    },
    img: "/druckhaus-service-api.svg",
    imageAlt: "Abstract illustration of connected shop, API, and data layers",
    typeLabel: "Backend / API platform",
    relatedProjectIds: ["plothaus", "posterhaus", "druckhaus-management-panel"],
    technologies: ["Node.js", "Express.js", "TypeScript", "MongoDB", "Mongoose", "S3-compatible object storage", "Mollie", "Nodemailer", "Docker", "Nginx", "CI/CD"],
    links: {},
    category: "backend",
    caseStudy: {
      introduction:
        "Service API powers Plothaus, Posterhaus, and the Management Panel. It shares commerce workflows across both shops while keeping their data and sessions separate.",
      role: "Software Engineer",
      ownership: {
        summary:
          "I led the evolution of the legacy JavaScript backend into a shared TypeScript Service API for Plothaus, Posterhaus, and internal management tools. My work focused on tenant isolation, payment integrity, customer workflows, and operational reliability.",
        bullets: [
          "Built the two-shop foundation: trusted shop-context middleware, shop-bound JWTs, tenant-scoped Mongoose queries and aggregations, and compound indexes with the shop key. Missing tenant context fails closed.",
          "Enabled authorized administrators to manage orders across both shops through explicit cross-shop access. Customer requests remain scoped to their shop.",
          "Made pay-by-invoice checkout atomic. A MongoDB transaction rechecks the order, addresses, shipment, company approval, invoice limit, promotion, and final price before committing payment and order state together.",
          "Built the invoice-payment lifecycle: company requests, decision history, staff approval or rejection with limits and notes, checkout enforcement up to €2,000, and customer decision emails.",
          "Unified transactional email across both shops with branded sender details, SMTP settings, links, and logos. The repository includes 20 HTML templates for account, order, invoice, deletion, and internal events.",
          "Built acquisition-source tracking across seven registration categories. An administrator-only aggregation reports registrations by source, and the recorded source informs welcome-promotion eligibility.",
          "Hardened operations with tenant-aware S3 paths, upload ownership checks, tenant-safe Mollie webhooks, and shop-specific product rules and pricing.",
          "Contributed to the Service API CI/CD pipeline and release process.",
        ],
      },
      seoTitle: "Service API | Multitenant Print Commerce",
      seoDescription:
        "Case study of a shared TypeScript API for two print shops, covering tenant isolation, atomic invoice checkout, payments, analytics, and email.",
      architectureSeoTitle: "Service API Backend Architecture",
      architectureSeoDescription:
        "Service API is an Express monolith that scopes data by shop and coordinates file storage, payments, invoice events, and staff actions.",
      sections: [
        {
          id: "context",
          title: "One backend for three products",
          paragraphs: [
            "Plothaus and Posterhaus serve different print needs, while the Management Panel oversees orders from both.",
          ],
          bullets: [
            "Service API connects these products to shared order and production data while preserving each shop’s identity.",
          ],
        },
        {
          id: "problem",
          title: "Shared rules, separate shops",
          paragraphs: [
            "The shops needed consistent print-order logic without duplicating business rules in each frontend.",
          ],
          bullets: [
            "The backend also had to handle a difficult handoff: customers can configure files as guests, then sign in and transfer that draft into a real order before checkout.",
            "Payment callbacks and staff actions must update the correct order even when they arrive later or are repeated.",
          ],
        },
        {
          id: "platform",
          title: "Commerce workflows",
          paragraphs: [
            "The API handles the order from file upload through fulfillment.",
          ],
          bullets: [
            "Validate the shop and session before reading shop-scoped data.",
            "Apply product rules and pricing when saving configured files and orders.",
            "Transfer guest files into an editable account order with conflict checks.",
            "Validate checkout, then start online payment, approved invoice payment, or manual review where supported.",
            "Reconcile payment events and staff updates with order, invoice, and notification state.",
          ],
        },
        {
          id: "architecture",
          title: "Multitenant monolith",
          diagram: "service-api-architecture",
          paragraphs: [
            "The Express and TypeScript monolith runs in Docker and groups routes around accounts, products, orders, files, payments, invoices, and management.",
          ],
          bullets: [
            "Nginx supplies the shop key; middleware validates it before authentication.",
            "MongoDB stores records; object storage holds uploaded files.",
            "Mollie handles payments; email transport sends notifications.",
            "Optional DHL shipping is disabled by default.",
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
          title: "Shop-scoped data access",
          paragraphs: [
            "Request-scoped context uses AsyncLocalStorage.",
          ],
          bullets: [
            "Tenant-owned Mongoose queries and aggregates add a shop filter, while shop-bound JWTs prevent a session from crossing brands.",
            "Cross-shop management work uses explicit permission checks and narrowly reasoned unscoped database access.",
          ],
        },
        {
          id: "authentication",
          title: "Shop-bound sessions and permissions",
          paragraphs: [
            "Nginx supplies the trusted shop key, which the API validates before authentication.",
          ],
          bullets: [
            "On login, the service checks credentials and issues a signed JWT containing the user identity, role, and shop key in an HttpOnly cookie.",
            "Protected requests verify the token and reject sessions from another shop before reaching the domain handler.",
            "Logout clears the cookie; public routes and payment webhooks follow their own entry rules.",
            "Authorization combines staff roles, granular permissions, and resource ownership.",
            "Management access requires an admin or superadmin role and the ACCESS_ADMIN_PANEL permission; staff order actions can require MANAGE_ORDERS.",
            "Customer actions verify ownership of the relevant order.",
            "Frontend permission guards shape navigation, while the API makes the final authorization decision for data and mutations.",
          ],
        },
        {
          id: "guest-transfer",
          title: "Guest file transfer",
          paragraphs: [
            "An authenticated ensure-open request reuses or creates an editable order.",
          ],
          bullets: [
            "Stable guest draft and file identities support guarded transfer into that order, with explicit conflict responses instead of silently replacing customer files.",
            "The API authorizes the target order before streaming an upload, then prepares metadata and attaches the stored file to the order.",
          ],
        },
        {
          id: "payment-reconciliation",
          title: "Reliable payment state",
          paragraphs: [
            "Checkout validates confirmed addresses and current order state before payment.",
          ],
          bullets: [
            "For online checkout, a webhook checks payment state with Mollie, resolves the shop from payment metadata and the stored order, and ignores stale or duplicate transitions.",
            "Invoice checkout checks account approval and limits.",
            "Plothaus exposes online, invoice, and special-order paths; Posterhaus exposes online and invoice checkout.",
          ],
        },
        {
          id: "invoice-checkout",
          title: "Atomic pay-by-invoice checkout",
          paragraphs: [
            "Pay-by-invoice checkout runs in a MongoDB transaction.",
          ],
          bullets: [
            "It reloads the OPEN order, checks customer ownership, confirmed addresses and shipment method, recalculates the total, and checks that the company account is still approved and within its invoice limit.",
            "A guarded write to the customer record requires the approval status to remain approved.",
            "If a staff decision changes that status during checkout, the operations conflict instead of accepting an order from an outdated approval check.",
            "When checkout succeeds, the invoice payment becomes INVOICE_OPEN, the order advances to IN_PROGRESS, and any promotion use is saved in the same transaction.",
            "A failure rolls those writes back together.",
          ],
        },
        {
          id: "invoice-request-flow",
          title: "Pay-by-invoice across the apps",
          paragraphs: [
            "The invoice-payment workflow connects Plothaus, Posterhaus, the Management Panel, and Service API.",
          ],
          bullets: [
            "Shop request: A Plothaus company customer requests invoice payment during registration or from My Services. The API records the request on that shop’s customer account.",
            "Management decision: Permitted staff approve or reject the request, set a limit, and may add a note. The API records the decision and emails the customer.",
            "Checkout enforcement: The API rechecks approval and the limit, recalculates the order, and commits invoice payment and order status in one transaction.",
          ],
        },
        {
          id: "invoice-lifecycle",
          title: "Invoice issue and reprint audit",
          paragraphs: [
            "After an order enters production, the API creates the original invoice issue and stores its payload and audit metadata.",
          ],
          bullets: [
            "Frontend utilities render the PDF from that payload.",
            "Preview reads the existing issue; downloading records an audited reprint.",
            "Staff status changes also trigger the relevant customer notifications.",
          ],
        },
        {
          id: "analytics",
          title: "Cross-shop analytics",
          paragraphs: [
            "An analytics endpoint summarizes how customers heard about the shops.",
          ],
          bullets: [
            "A MongoDB aggregation uses $facet to calculate the total user count, the count with a recorded source, and counts grouped by source in one query.",
            "The grouped results are sorted by count for reporting.",
            "This report spans both shops.",
            "The API checks for an admin or superadmin role and ACCESS_ADMIN_PANEL permission before running it through an explicitly unscoped database operation.",
          ],
        },
        {
          id: "result",
          title: "Shared operations across shops",
          paragraphs: [
            "The two customer storefronts and the operations interface share business rules and order state.",
          ],
          bullets: [
            "Guest checkout can preserve configured print files through sign-in, while browser drafts, API orders, object storage, payment events, and staff actions have clear ownership boundaries.",
            "Invoice preview and reprints remain auditable, with notifications tied to order events.",
          ],
        },
      ],
    },
  },
  {
    id: "plothaus",
    description: {
      name: "Plothaus",
      title: "Architectural plan printing, from file upload to checkout",
    },
    img: "/plothaus.webp",
    imageAlt: "Architectural plans beside a large-format plotter in a print studio",
    socialImage: {
      url: "/plothaus.webp",
      width: 1200,
      height: 800,
      alt: "Architectural plans beside a large-format plotter in a print studio",
    },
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
      "CI/CD",
    ],
    links: {
      demo: "https://www.plothaus.de/",
    },
    relatedProjectIds: ["druckhaus-service-api", "druckhaus-management-panel"],
    category: "e-commerce",
    caseStudy: {
      introduction:
        "Plothaus is designed for printing large architectural plans with precision. Upload your files, choose the print configuration, pay online or by invoice, and have the finished plans delivered.",
      role: "Software Engineer",
      ownership: {
        summary: "I contributed to the Plothaus storefront as a Software Engineer.",
        bullets: [
          "Contributed to the storefront's CI/CD pipeline and releases.",
        ],
      },
      seoTitle: "Plothaus | Architectural Plan Printing",
      seoDescription:
        "Case study of Plothaus, a React storefront for architectural plan printing, with file analysis, guest drafts, print configuration, and checkout.",
      architectureSeoTitle: "Plothaus Frontend Architecture",
      architectureSeoDescription:
        "Plothaus uses React views, Redux state, workflow services, browser drafts, and API integration in an MVC-like frontend architecture.",
      sections: [
        {
          id: "context",
          title: "A shop on a shared platform",
          paragraphs: [
            "Plothaus is the customer-facing shop for large architectural plans.",
          ],
          bullets: [
            "It guides customers through file preparation and print choices, while the shared Service API owns account orders, product rules, pricing, and checkout state.",
            "The same backend also serves Posterhaus and the Management Panel.",
          ],
        },
        {
          id: "architecture",
          title: "Frontend architecture",
          diagram: "plothaus-architecture",
          paragraphs: [
            "Plothaus separates the interface, shared state, and order workflows.",
          ],
          bullets: [
            "React components display the workspace; Redux holds orders and files.",
            "Services coordinate uploads, guest transfer, and print changes.",
            "The API layer sends requests; saved responses update Redux and the displayed price.",
            "Browser storage preserves guest drafts before sign-in.",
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
          title: "Sessions and permission checks",
          paragraphs: [
            "After login, Service API issues a shop-bound JWT in an HttpOnly cookie.",
          ],
          bullets: [
            "Plothaus sends the cookie with API requests and does not read the token in browser code.",
            "At startup and on protected navigation, the app requests the current user profile from the backend to establish session and activation state.",
            "Protected routes send unauthenticated visitors to login and unactivated accounts to activation before showing order, checkout, and account pages.",
            "Permission-based guards gate admin views, with a backend recheck for sensitive access.",
            "The API remains responsible for authorizing each request and verifying order ownership or staff permissions.",
          ],
        },
        {
          id: "print-configuration",
          title: "Guided print configuration",
          paragraphs: [
            "The workspace analyzes uploaded files and presents choices such as paper, size, color, folding, lamination, and copies.",
          ],
          bullets: [
            "Product configuration supplies the available options and defaults.",
            "A constraint engine evaluates combinations in the browser so customers can correct incompatible selections while configuring their plans.",
            "For signed-in customers, file and option changes go through the API.",
            "The returned order refreshes Redux state, including the current price, so the review and checkout screens reflect the saved configuration.",
          ],
        },
        {
          id: "guest-to-account",
          title: "Guest drafts through sign-in",
          paragraphs: [
            "Guests can prepare plans before creating an account: draft metadata is stored in localStorage and file binaries in IndexedDB.",
          ],
          bullets: [
            "After sign-in, the app creates or reuses an editable account order and transfers the guest files using stable identities.",
            "The transfer flow handles interrupted attempts and existing order files.",
            "When names or destinations conflict, it asks for a decision instead of silently replacing files.",
            "The browser draft is cleared only after the saved order can be reconciled.",
          ],
        },
        {
          id: "checkout-flow",
          title: "Three checkout paths",
          paragraphs: [
            "Checkout is a protected flow.",
          ],
          bullets: [
            "Plothaus confirms the order details with the API, then offers online payment, pay by invoice for eligible accounts, or a special order for manual review.",
            "The backend validates and records the chosen path; Mollie hosts online payment, while invoice checkout checks account approval and the invoice limit.",
            "After the customer returns from payment, the result page fetches the latest order from the API.",
            "It uses that persisted state rather than treating a return URL as proof that payment succeeded.",
          ],
        },
        {
          id: "invoice-viewing",
          title: "Invoice access and audit trail",
          paragraphs: [
            "When an invoice is available, Plothaus requests its payload from the API and renders the PDF in the browser.",
          ],
          bullets: [
            "Preview reads the existing issue; downloading first calls the API to record an audited reprint before generating the file.",
          ],
        },
        {
          id: "result",
          title: "From guest draft to placed order",
          paragraphs: [
            "Plothaus connects plan analysis, print configuration, a recoverable guest draft, and three checkout paths to the same saved order.",
          ],
          bullets: [
            "Customers can begin configuring before sign-in and continue with the order and price maintained by the shared backend.",
          ],
        },
      ],
    },
  },
  {
    id: "internal-ui-library",
    description: {
      name: "Internal UI Library",
      title: "Private React components with typed customization and reliable server rendering",
    },
    img: "/ui-library.svg",
    imageAlt: "Abstract interface components arranged on a dark design-system canvas",
    relatedProjectIds: ["plothaus", "posterhaus", "druckhaus-management-panel"],
    technologies: ["React", "TypeScript", "Storybook", "Design System", "npm"],
    links: {},
    category: "package",
    caseStudy: {
      introduction:
        "The UI library solves duplicated interface work across Plothaus, Posterhaus, and the Management Panel. It gives each app consistent interactions while leaving room for product-specific content and workflows.",
      role: "Software Engineer",
      ownership: {
        summary:
          "I led the architecture of a shared, type-safe React UI library for three Druckhaus applications. Styled components provide consistent behavior, render props allow customization, and Storybook and component tests support adoption. The library works with server and client components without hydration issues.",
        bullets: [
          "Designed composable components with accessible, styled defaults and render props for custom content, controls, translations, and layout. Applications retain their business logic.",
          "Built a type-safe public API with TypeScript generics, controlled state interfaces, and native HTML and ARIA props.",
          "Designed components to render without browser globals and defer browser-only UI until mount. Added a client boundary, server-rendering tests, and Vite and Next.js consumer build checks.",
          "Established a Storybook workflow with 13 story files covering component states and customization, plus documentation and accessibility addons.",
          "Colocated styles with components and added focused interaction tests. The library has 24 test files, including server-rendering coverage; CI checks types, Storybook, package output, and consumer builds.",
        ],
      },
      seoTitle: "Druckhaus UI Library | Shared React Components",
      seoDescription:
        "Case study of a private React UI library with typed components, render-prop customization, Storybook, and server-rendering support across three apps.",
      sections: [
        {
          id: "context",
          title: "One library for three apps",
          paragraphs: [
            "Plothaus, Posterhaus, and the Management Panel share interface patterns but have different product workflows.",
          ],
          bullets: [
            "The library provides consistent styling and interaction behavior.",
            "Each application supplies its own content, translations, and business rules.",
          ],
        },
        {
          id: "component-architecture",
          title: "Composable component architecture",
          paragraphs: [
            "Components combine accessible defaults with extension points for product-specific needs.",
          ],
          bullets: [
            "Styled defaults make common controls consistent across apps.",
            "Render props let consumers customize content, controls, and layout without duplicating interaction behavior.",
          ],
        },
        {
          id: "typed-api",
          title: "Type-safe public API",
          paragraphs: [
            "The package uses TypeScript to make customization practical for consuming applications.",
          ],
          bullets: [
            "Generics and controlled state interfaces type component data and behavior.",
            "Native HTML and ARIA props preserve standard browser and accessibility behavior.",
          ],
        },
        {
          id: "server-rendering",
          title: "Server rendering and hydration",
          paragraphs: [
            "Components render without relying on browser globals during server rendering.",
          ],
          bullets: [
            "Browser-only UI waits until mount to avoid hydration mismatches.",
            "A client boundary, server-rendering tests, and Vite and Next.js consumer builds check package compatibility.",
          ],
        },
        {
          id: "documentation-and-quality",
          title: "Documentation and quality",
          paragraphs: [
            "Storybook documents component states and customization across 13 story files.",
          ],
          bullets: [
            "Documentation and accessibility addons support adoption and review.",
            "The 24-file test suite covers interactions and server rendering.",
            "CI checks types, Storybook builds, package output, and consumer builds.",
          ],
        },
      ],
    },
  },
  {
    id: "internal-utility-package",
    description: {
      name: "Internal Utility Package",
      title: "Private TypeScript package for validation, checkout, file analysis, and invoicing",
    },
    img: "/utility-package.svg",
    imageAlt: "Abstract package cube and code utilities on a dark technical canvas",
    relatedProjectIds: ["posterhaus", "plothaus", "druckhaus-management-panel"],
    technologies: ["TypeScript", "Node.js", "GitHub Packages", "npm", "CI/CD"],
    links: {},
    category: "package",
    caseStudy: {
      introduction:
        "@druckhaus/utilities replaces duplicated application logic with one shared TypeScript package for Posterhaus, Plothaus, and the Management Panel.",
      role: "Software Engineer",
      ownership: {
        summary:
          "I led the design and development of a shared TypeScript utility package for validation, checkout, file analysis, and invoicing. Typed ESM and CommonJS builds let the three apps use the same functionality across different build setups.",
        bullets: [
          "Defined clear public APIs and one release process for shared logic used by Posterhaus, Plothaus, and the Management Panel.",
          "Built shared validation for addresses, email, passwords, phone numbers, text input, and EU VAT IDs.",
          "Created checkout transformations that turn file and print settings into page breakdowns and order summaries, including single- and double-sided printing.",
          "Introduced PDF and image analysis for PDF, PNG, and JPEG files, with bounded processing and explicit failure reporting.",
          "Consolidated invoice data into a shared payload contract and PDF generation API.",
          "Established GitHub Packages publishing, typed ESM and CommonJS exports, consumer build checks, and automated tests. The main branch contains 63 test files.",
        ],
      },
      seoTitle: "Druckhaus Utilities | Shared TypeScript Package",
      seoDescription:
        "Case study of @druckhaus/utilities, a private TypeScript package for validation, checkout, file analysis, invoicing, and typed ESM and CommonJS releases.",
      sections: [
        {
          id: "context",
          title: "Shared logic for three apps",
          paragraphs: [
            "Posterhaus, Plothaus, and the Management Panel needed the same application rules in different build setups.",
          ],
          bullets: [
            "The package replaces duplicated validation, checkout, file, and invoice logic.",
            "Clear public APIs and one release process keep shared behavior consistent.",
          ],
        },
        {
          id: "validation",
          title: "Consistent input validation",
          paragraphs: [
            "Shared validators apply the same input rules across applications.",
          ],
          bullets: [
            "They cover addresses, email, passwords, phone numbers, text input, and EU VAT IDs.",
          ],
        },
        {
          id: "checkout",
          title: "Reusable checkout summaries",
          paragraphs: [
            "Checkout transformations turn print settings into consistent order information.",
          ],
          bullets: [
            "File settings become page breakdowns and order summaries.",
            "The transformations handle single- and double-sided printing.",
          ],
        },
        {
          id: "file-analysis",
          title: "PDF and image analysis",
          paragraphs: [
            "The package exposes one analysis API for PDF, PNG, and JPEG files.",
          ],
          bullets: [
            "Processing is bounded and failures are reported explicitly.",
          ],
        },
        {
          id: "invoicing",
          title: "Shared invoice contract",
          paragraphs: [
            "A common payload contract and PDF generation API keep invoice data and rendering aligned.",
          ],
        },
        {
          id: "delivery",
          title: "Package delivery and verification",
          paragraphs: [
            "GitHub Packages distributes typed ESM and CommonJS builds for different consumer setups.",
          ],
          bullets: [
            "The package currently requires Node.js 24.",
            "Consumer build checks and automated tests verify integration; the current main branch contains 63 test files.",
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
    imageAlt: "Industrial printing presses with printed sheets laid out in front",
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
      title: "Internal booking, tour assignment, and delivery-performance tools",
    },
    img: "/pickshare.jpeg",
    imageAlt: "Pickshare logo",
    imageFit: "contain",
    typeLabel: "Internal work · Pickshare closed",
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "Recharts", "REST APIs"],
    links: {},
    category: "web-app",
    caseStudy: {
      introduction:
        "Pickshare was a Dortmund-based last-mile logistics company with two platforms: one for parcel recipients and one for business delivery operations. Mobile apps supported recipients and delivery drivers.",
      statusNote: "Pickshare entered insolvency and closed its operations in December 2025.",
      role: "Software Engineer",
      ownership: {
        bullets: [
          "Designed and built a multi-slot logistics booking system with React, TypeScript, and Node.js REST APIs, working with the CTO and designers to simplify scheduling.",
          "Owned the partner portal's tour assignment redesign, replacing individual assignments with group assignment and fixing a race condition; this improved operational productivity by 20%.",
          "Improved delivery success rates by 10% in three weeks by enabling customer-approved delivery to a neighbor and photo-based proof of delivery for drivers, with photos uploaded to object storage.",
          "Introduced delivery-trust KPIs and built interactive admin dashboards with React, Next.js, and Recharts to make delivery performance easier to monitor.",
          "Designed a reusable, testable React table component system for the internal admin platform, standardizing table behavior and improving performance.",
        ],
      },
      seoTitle: "Pickshare | Internal Logistics Tools",
      seoDescription:
        "Case study of internal booking, tour assignment, and delivery dashboards built at Pickshare, a last-mile logistics company that closed operations in 2025.",
      sections: [],
    },
  },
  {
    id: "knime",
    description: {
      name: "KNIME",
      title: "KNIME is a platform for building, sharing, and running visual data and AI workflows.",
    },
    img: "/knime.webp",
    imageAlt: "Analytics charts and dashboards displayed on a laptop screen",
    technologies: ["Vue.js", "Nuxt 3", "TypeScript", "SCSS", "Java", "Vitest", "Playwright", "Storybook"],
    links: {
      demo: "https://www.knime.com/downloads",
      demoLabel: "Explore KNIME",
    },
    category: "web-app",
    caseStudy: {
      introduction:
        "On KNIME's core team, I worked on the open-source analytics product and a shared Vue.js UI library that was open source at the time.",
      role: "Software Engineer, core team",
      ownership: {
        summary:
          "I owned work across the analytics interface and shared component library, from reusable UI and file workflows to monorepo migration, code quality, and testing.",
        bullets: [
          "Built and evolved Vue.js components in the shared UI library, which was open source at the time, with live examples, tests, and visual documentation.",
          "Developed the core UI for the analytics product with Vue.js and TypeScript, improving usability and design consistency.",
          "Built a reusable multi-file upload component and extended Java backend services to support dynamic configuration.",
          "Led the migration of KNIME packages into a monorepo and modernized Vue components from the Options API to the Composition API with TypeScript.",
          "Used SonarQube findings to remove duplicated code and bring reported code duplication below 1%.",
          "Integrated Vitest unit and component tests and Playwright end-to-end checks into CI pipelines.",
          "Reviewed code and participated in Scrum meetings with the team to plan, refine, and deliver product work.",
        ],
      },
      seoTitle: "KNIME | Vue.js UI Components and Analytics",
      seoDescription:
        "Case study of my KNIME work: Vue.js components with live demos, analytics UI, monorepo migration, and code quality improvements.",
      sections: [
        {
          id: "components-built",
          title: "Components I built",
          paragraphs: [
            "These live examples show the progress, feedback, form, and selection components I built for the shared UI library.",
            "The library codebase is now commercial and no longer open source, but its interactive component explorer remains available.",
          ],
          componentShowcase: {
            browseUrl: "https://knime.github.io/webapps-common/?tab=forms",
            groups: [
              {
                id: "progress-feedback",
                title: "Progress and feedback",
                items: [
                  { name: "ProgressBar", href: knimeComponentUrl("ProgressBar"), description: "Shows how far a task has progressed." },
                  { name: "ProgressItem", href: knimeComponentUrl("ProgressItem"), description: "Shows the status of one task in a progress list." },
                  { name: "InlineMessage", href: knimeComponentUrl("InlineMessage"), description: "Places contextual feedback beside related content." },
                  { name: "Pill", href: knimeComponentUrl("Pill"), description: "Displays a compact status or category label." },
                  { name: "DownloadProgressPanel", href: knimeComponentUrl("DownloadProgressPanel"), description: "Groups download tasks with their progress and status." },
                ],
              },
              {
                id: "search-forms",
                title: "Search and form choices",
                items: [
                  { name: "SearchInput", href: knimeComponentUrl("SearchInput"), description: "Lets users search or filter visible options." },
                  { name: "Checkbox", href: knimeComponentUrl("Checkbox"), description: "Toggles a single choice on or off." },
                  { name: "Checkboxes", href: knimeComponentUrl("Checkboxes"), description: "Presents several independent choices." },
                  { name: "SearchableCheckboxes", href: knimeComponentUrl("SearchableCheckboxes"), description: "Filters a checkbox group to find choices quickly." },
                ],
              },
              {
                id: "single-selection",
                title: "Single selection",
                items: [
                  { name: "ComboBox", href: knimeComponentUrl("ComboBox"), description: "Combines text entry with suggested choices." },
                  { name: "ListBox", href: knimeComponentUrl("ListBox"), description: "Shows selectable options in a visible list." },
                  { name: "Dropdown", href: knimeComponentUrl("Dropdown"), description: "Opens a menu for choosing one option." },
                ],
              },
              {
                id: "lists-multiselection",
                title: "Lists and multiple selection",
                items: [
                  { name: "Multiselect", href: knimeComponentUrl("Multiselect"), description: "Lets users choose more than one option." },
                  { name: "MultiselectListBox", href: knimeComponentUrl("MultiselectListBox"), description: "Selects several items from a list box." },
                  { name: "SearchableList", href: knimeComponentUrl("SearchableList"), description: "Filters a list of options as users type." },
                  { name: "Twinlist", href: knimeComponentUrl("Twinlist"), description: "Moves items between available and selected lists." },
                ],
              },
            ],
          },
        },
      ],
    },
  },
  {
    id: "low-carb",
    description: {
      name: "Low-Carb Recipes",
      title: "Light, guilt-free recipes",
    },
    img: "/low-carb.webp",
    imageAlt: "Low-carb meal with chicken, avocado, egg, and vegetables",
    technologies: ["React", "Node.js", "Tailwind CSS", "SQLite"],
    links: {
      demo: "https://low-carb-diet-tan.vercel.app/",
      source: "https://github.com/gitsheyno/low-carb-diet",
    },
    category: "web-app",
  },
  {
    id: "fitmentor-ai",
    description: {
      name: "FitMentor AI",
      title: "AI assistance as a Fitness Coach",
    },
    img: "/gym.webp",
    imageAlt: "Gym interior with weight racks, benches, and exercise equipment",
    technologies: ["Next.js", "PostgreSQL", "TypeScript", "Tailwind CSS"],
    links: {
      demo: "https://coach-ai-khaki.vercel.app/",
      source: "https://github.com/gitsheyno/coach-ai",
    },
    category: "web-app",
  },
];
