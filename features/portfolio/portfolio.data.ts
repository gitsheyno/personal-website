import type { PortfolioItem } from "./portfolio.types";

export const portfolioData: PortfolioItem[] = [
  {
    id: "plothaus",
    description: {
      name: "Plothaus",
      title: "Architectural plan printing, from file upload to checkout",
    },
    img: "/plothaus.webp",
    socialImage: {
      url: "/plothaus.webp",
      width: 1200,
      height: 800,
      alt: "Plothaus print ordering platform preview",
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
    ],
    links: {
      demo: "https://www.plothaus.de/",
    },
    relatedProjectIds: ["druckhaus-service-api", "druckhaus-management-panel"],
    category: "e-commerce",
    caseStudy: {
      introduction:
        "Plothaus is designed for printing large architectural plans with precision. Upload your files, choose the print configuration, pay online or by invoice, and have the finished plans delivered.",
      role: "Software Engineer, working as part of the Druckhaus development team",
      seoTitle: "Plothaus | Architectural Plan Printing",
      seoDescription:
        "Plothaus is a React storefront for ordering architectural plans, with file analysis, guided print configuration, guest drafts, and online or invoice checkout.",
      architectureSeoTitle: "Plothaus Frontend Architecture",
      architectureSeoDescription:
        "Plothaus uses React views, Redux state, workflow services, browser drafts, and API integration in an MVC-like frontend architecture.",
      sections: [
        {
          id: "context",
          title: "A shop on a shared platform",
          paragraphs: [
            "Plothaus is the customer-facing shop for large architectural plans. It guides customers through file preparation and print choices, while the shared Service API owns account orders, product rules, pricing, and checkout state. The same backend also serves Posterhaus and the Management Panel.",
          ],
        },
        {
          id: "problem",
          title: "The plan ordering challenge",
          paragraphs: [
            "Printing large architectural plans should be as straightforward as preparing them. Plothaus gives architects and planning teams one clear path: upload the plan, choose the right print configuration, pay online or by invoice, and get the finished prints delivered.",
          ],
        },
        {
          id: "platform",
          title: "From plan upload to checkout",
          paragraphs: [
            "Customers upload and review their plans, choose print options, review the order, and select online or invoice payment. They can then track the order through delivery. Registered customers can also manage their profile, addresses, and previous orders.",
          ],
        },
        {
          id: "architecture",
          title: "Frontend architecture",
          diagram: "plothaus-architecture",
          paragraphs: [
            "Plothaus follows an MVC-like architecture. React pages and components act as the views, Redux slices in src/store hold application state as the model, and services coordinate user actions, API requests, and state updates like controllers. The code is organized mainly by technical role in folders such as pages, components, services, api_calls, and store.",
            "The service layer runs workflows such as opening an order, transferring guest files, and saving print changes. For backend operations it calls the integration layer in api_calls, which makes the HTTP requests. Services then dispatch the returned order and files into Redux; components read that shared state to render the latest configuration and price. Guest workflows also use browser storage through the services.",
            "React, TypeScript, Redux Toolkit, Vite, and i18next power the app.",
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
            "After login, Service API issues a shop-bound JWT in an HttpOnly cookie. Plothaus sends the cookie with API requests and does not read the token in browser code. At startup and on protected navigation, the app requests the current user profile from the backend to establish session and activation state.",
            "Protected routes send unauthenticated visitors to login and unactivated accounts to activation before showing order, checkout, and account pages. Permission-based guards gate admin views, with a backend recheck for sensitive access. The API remains responsible for authorizing each request and verifying order ownership or staff permissions.",
          ],
        },
        {
          id: "print-configuration",
          title: "Guided print configuration",
          paragraphs: [
            "The workspace analyzes uploaded files and presents choices such as paper, size, color, folding, lamination, and copies. Product configuration supplies the available options and defaults. A constraint engine evaluates combinations in the browser so customers can correct incompatible selections while configuring their plans.",
            "For signed-in customers, file and option changes go through the API. The returned order refreshes Redux state, including the current price, so the review and checkout screens reflect the saved configuration.",
          ],
        },
        {
          id: "guest-to-account",
          title: "Guest drafts through sign-in",
          paragraphs: [
            "Guests can prepare plans before creating an account: draft metadata is stored in localStorage and file binaries in IndexedDB. After sign-in, the app creates or reuses an editable account order and transfers the guest files using stable identities.",
            "The transfer flow handles interrupted attempts and existing order files. When names or destinations conflict, it asks for a decision instead of silently replacing files. The browser draft is cleared only after the saved order can be reconciled.",
          ],
        },
        {
          id: "checkout-flow",
          title: "Three checkout paths",
          paragraphs: [
            "Checkout is a protected flow. Plothaus confirms the order details with the API, then offers online payment, pay by invoice for eligible accounts, or a special order for manual review. The backend validates and records the chosen path; Mollie hosts online payment.",
            "After the customer returns from payment, the result page fetches the latest order from the API. It uses that persisted state rather than treating a return URL as proof that payment succeeded.",
          ],
        },
        {
          id: "invoice-viewing",
          title: "Invoice access and audit trail",
          paragraphs: [
            "When an invoice is available, Plothaus requests its payload from the API and renders the PDF in the browser. Preview reads the existing issue; downloading first calls the API to record an audited reprint before generating the file.",
          ],
        },
        {
          id: "result",
          title: "From guest draft to placed order",
          paragraphs: [
            "Plothaus connects plan analysis, print configuration, a recoverable guest draft, and three checkout paths to the same saved order. Customers can begin configuring before sign-in and continue with the order and price maintained by the shared backend.",
          ],
        },
      ],
    },
  },
  {
    id: "posterhaus",
    description: {
      name: "Posterhaus",
      title: "Custom poster printing, from artwork upload to checkout",
    },
    img: "/posterhaus.webp",
    socialImage: {
      url: "/posterhaus.webp",
      width: 1200,
      height: 800,
      alt: "Posterhaus poster ordering platform preview",
    },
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
    relatedProjectIds: ["druckhaus-service-api", "druckhaus-management-panel"],
    category: "e-commerce",
    caseStudy: {
      introduction:
        "Posterhaus is an online poster-ordering app for designers and anyone turning their own artwork, photos, or illustrations into printed posters.",
      role: "Software Engineer, working as part of the Druckhaus development team",
      seoTitle: "Posterhaus | Custom Poster Printing",
      seoDescription:
        "Posterhaus is a React storefront for custom posters, with artwork analysis, guided print options, guest draft transfer, and online checkout.",
      architectureSeoTitle: "Posterhaus Frontend Architecture",
      architectureSeoDescription:
        "Posterhaus connects React pages, Redux feature slices, workflow services, API integration, and guest drafts in its frontend architecture.",
      sections: [
        {
          id: "context",
          title: "A design-led poster shop",
          paragraphs: [
            "Posterhaus is the customer-facing shop for artwork, photos, and illustrations printed as posters. Its interface is designed around the visual design workflow, while the shared Service API supplies product rules, saved orders, pricing, and payment state. The backend also supports Plothaus and the Management Panel.",
          ],
        },
        {
          id: "problem",
          title: "The artwork ordering challenge",
          paragraphs: [
            "A poster design deserves a print that looks as considered as the artwork itself. Posterhaus gives designers and creators a simple path from idea to finished poster: upload the design, choose the print configuration, pay online, and have the posters delivered.",
          ],
        },
        {
          id: "platform",
          title: "From artwork to checkout",
          paragraphs: [
            "Customers upload their artwork, review the file, choose poster options, and check the price before paying online. Guests can start with a browser draft and transfer their files after signing in. The order detail shows the latest status through delivery and, when available, an invoice preview or download.",
          ],
        },
        {
          id: "architecture",
          title: "Frontend architecture",
          paragraphs: [
            "Posterhaus is a hybrid feature based React architecture. Redux Toolkit holds shared state in feature slices for files, orders, products, and checkout. Pages and reusable components handle the UI, while services coordinate business workflows and api_calls handles backend requests. Authentication uses React Context; local UI state stays in components. React Router connects the pages, and public pages are prerendered for SEO.",
            "Components start actions through the service layer, which coordinates upload, guest transfer, and order workflows. The integration layer in api_calls sends backend requests and returns their results to those services. Services update the relevant Redux slices with the saved order and files, and components read that state to show the current configuration and price. Guest drafts take the browser storage path through the same workflow layer.",
            "React, TypeScript, Redux Toolkit, Vite, and i18next power the app. Guest draft metadata uses localStorage and file binaries use IndexedDB. Checkout currently offers online payment; invoice PDF viewing is a later order-detail feature.",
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
            "Service API issues a shop-bound JWT in an HttpOnly cookie after login. Posterhaus sends that cookie with API requests; React Context holds the current user and authentication status, rather than the token itself. On startup, the app asks the API for the current user and refreshes that state after login or logout.",
            "Route guards require authentication and account activation for profile, order, and checkout pages. The poster workspace remains available for anonymous guests. A permission-based guard limits the admin page. An unauthorized API response clears the current session in the UI, while a permission denial leaves the session intact; the backend enforces access to the data and actions.",
          ],
        },
        {
          id: "file-preparation",
          title: "Artwork analysis and upload",
          paragraphs: [
            "The upload workflow analyzes artwork in the browser and prepares the file information needed for poster configuration. Customers can cancel an individual file while it is queued or being analyzed. Once that file enters saving, the operation moves to server persistence and cancellation is closed.",
            "The app loads product options and limitations from the API, then applies defaults and presents valid print choices in the workspace. Signed-in changes refresh the order and price from the API response.",
          ],
        },
        {
          id: "guest-to-account",
          title: "Guest drafts through sign-in",
          paragraphs: [
            "Guests can keep draft metadata in localStorage and artwork binaries in IndexedDB. On sign-in, the transfer uses stable file identities and checks for conflicts with the existing account order rather than replacing files without a decision.",
            "The transfer verifies the saved files and their configurations against the backend order before removing local draft data. This keeps an interrupted or partly completed transfer recoverable.",
          ],
        },
        {
          id: "order-state",
          title: "Consistent workspace state",
          paragraphs: [
            "Posterhaus serializes authenticated file changes and refreshes its Redux order and file state from API responses. Its services also track the active workspace session so a late response from an earlier session cannot overwrite the order currently on screen.",
          ],
        },
        {
          id: "checkout-flow",
          title: "Online payment and order result",
          paragraphs: [
            "The current Posterhaus checkout offers online payment through Mollie. The API validates the order and creates the payment; after the customer returns, Posterhaus reads the current order from the backend to show the recorded result.",
          ],
        },
        {
          id: "invoice-viewing",
          title: "Invoice access and audit trail",
          paragraphs: [
            "When an invoice becomes available, Posterhaus retrieves the stored invoice payload and builds its PDF in the browser. Preview reads the payload, while download first records an audited reprint through the API.",
          ],
        },
        {
          id: "result",
          title: "From artwork to placed order",
          paragraphs: [
            "Posterhaus connects artwork analysis, poster options, guest draft transfer, and online checkout to a saved backend order. The order detail continues to show backend state and makes the invoice available when it has been issued.",
          ],
        },
      ],
    },
  },
  {
    id: "druckhaus-service-api",
    description: {
      name: "Service API",
      title: "Multitenant commerce backend for two print shops",
    },
    img: "/druckhaus-service-api.svg",
    imageAlt: "Abstract illustration of connected shop, API, and data layers",
    typeLabel: "Backend / API platform",
    relatedProjectIds: ["plothaus", "posterhaus", "druckhaus-management-panel"],
    technologies: ["Node.js", "Express.js", "TypeScript", "MongoDB", "Mongoose", "S3-compatible object storage", "Mollie", "Nodemailer", "Docker", "Nginx"],
    links: {},
    category: "backend",
    caseStudy: {
      introduction:
        "Service API is a multitenant commerce monolith running in Docker. It currently serves two ecommerce storefronts, Plothaus and Posterhaus, plus the Management Panel. The shops have different customer experiences but share product rules, accounts, files, pricing, checkout, invoices, and order status. Customer and staff requests carry a shop identity so data and sessions remain scoped to the correct brand.",
      role: "Software Engineer, working as part of the Druckhaus development team",
      seoTitle: "Service API | Multitenant Print Commerce",
      seoDescription:
        "Service API is a multitenant TypeScript backend connecting Plothaus, Posterhaus, and the Management Panel through orders, payments, and invoicing.",
      architectureSeoTitle: "Service API Backend Architecture",
      architectureSeoDescription:
        "Service API is an Express monolith that scopes data by shop and coordinates file storage, payments, invoice events, and staff actions.",
      sections: [
        {
          id: "context",
          title: "One backend for three products",
          paragraphs: [
            "Plothaus and Posterhaus serve different print needs, while the Management Panel oversees orders from both. Service API connects these products to shared order and production data while preserving each shop’s identity.",
          ],
        },
        {
          id: "problem",
          title: "Shared rules, separate shops",
          paragraphs: [
            "The shops needed consistent print-order logic without duplicating business rules in each frontend. The backend also had to handle a difficult handoff: customers can configure files as guests, then sign in and transfer that draft into a real order before checkout. Payment callbacks and staff actions must update the correct order even when they arrive later or are repeated.",
          ],
        },
        {
          id: "platform",
          title: "Commerce workflows",
          paragraphs: [
            "Nginx forwards requests with a trusted shop key. The API validates shop context first, then authenticates the user session. Tenant-owned database queries stay scoped to that shop. Both storefronts load product rules from the API; server-side file preparation and pricing use that configuration when saving orders.",
            "The API can reuse or create an editable account order without discarding an existing cart. Guest files transfer with stable identities, and duplicate attempts or filename conflicts receive explicit handling. Uploaded binaries go to S3-compatible storage, while MongoDB holds file and order records. Pricing combines file totals, shipping, and promotions into an order snapshot in cents.",
            "At checkout, the API validates address snapshots and order state. It creates a Mollie payment, accepts an approved pay-by-invoice order, or records a special order for manual review where the storefront supports it. Later webhooks and staff actions update order status, invoice data, and customer notifications.",
          ],
        },
        {
          id: "architecture",
          title: "Multitenant monolith",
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
          title: "Shop-scoped data access",
          paragraphs: [
            "Request-scoped context uses AsyncLocalStorage. Tenant-owned Mongoose queries and aggregates add a shop filter, while shop-bound JWTs prevent a session from crossing brands. Cross-shop management work uses explicit permission checks and narrowly reasoned unscoped database access.",
          ],
        },
        {
          id: "authentication",
          title: "Shop-bound sessions and permissions",
          paragraphs: [
            "Nginx supplies the trusted shop key, which the API validates before authentication. On login, the service checks credentials and issues a signed JWT containing the user identity, role, and shop key in an HttpOnly cookie. Protected requests verify the token and reject sessions from another shop before reaching the domain handler. Logout clears the cookie; public routes and payment webhooks follow their own entry rules.",
            "Authorization combines staff roles, granular permissions, and resource ownership. Management access requires an admin or superadmin role and the ACCESS_ADMIN_PANEL permission; staff order actions can require MANAGE_ORDERS. Customer actions verify ownership of the relevant order. Frontend permission guards shape navigation, while the API makes the final authorization decision for data and mutations.",
          ],
        },
        {
          id: "guest-transfer",
          title: "Guest file transfer",
          paragraphs: [
            "An authenticated ensure-open request reuses or creates an editable order. Stable guest draft and file identities support guarded transfer into that order, with explicit conflict responses instead of silently replacing customer files. The API authorizes the target order before streaming an upload, then prepares metadata and attaches the stored file to the order.",
          ],
        },
        {
          id: "payment-reconciliation",
          title: "Reliable payment state",
          paragraphs: [
            "Checkout validates confirmed addresses and current order state before payment. For online checkout, a webhook checks payment state with Mollie, resolves the shop from payment metadata and the stored order, and ignores stale or duplicate transitions. Invoice checkout checks account approval and limits. Plothaus exposes online, invoice, and special-order paths; Posterhaus currently exposes online checkout.",
          ],
        },
        {
          id: "invoice-checkout",
          title: "Atomic pay-by-invoice checkout",
          paragraphs: [
            "Pay-by-invoice checkout runs in a MongoDB transaction. It reloads the OPEN order, checks customer ownership, confirmed addresses and shipment method, recalculates the total, and checks that the company account is still approved and within its invoice limit.",
            "A guarded write to the customer record requires the approval status to remain approved. If a staff decision changes that status during checkout, the operations conflict instead of accepting an order from an outdated approval check. When checkout succeeds, the invoice payment becomes INVOICE_OPEN, the order advances to IN_PROGRESS, and any promotion use is saved in the same transaction. A failure rolls those writes back together.",
          ],
        },
        {
          id: "invoice-lifecycle",
          title: "Invoice issue and reprint audit",
          paragraphs: [
            "After an order enters production, the API creates the original invoice issue and stores its payload and audit metadata. Frontend utilities render the PDF from that payload. Preview reads the existing issue; downloading records an audited reprint. Staff status changes also trigger the relevant customer notifications.",
          ],
        },
        {
          id: "analytics",
          title: "Cross-shop analytics",
          paragraphs: [
            "An analytics endpoint summarizes how customers heard about the shops. A MongoDB aggregation uses $facet to calculate the total user count, the count with a recorded source, and counts grouped by source in one query. The grouped results are sorted by count for reporting.",
            "This report spans both shops. The API checks for an admin or superadmin role and ACCESS_ADMIN_PANEL permission before running it through an explicitly unscoped database operation.",
          ],
        },
        {
          id: "result",
          title: "Shared operations across shops",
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
    technologies: ["React", "TypeScript", "Vite", "TanStack Query", "i18next", "Tailwind CSS", "@druckhaus/ui"],
    links: {},
    relatedProjectIds: ["plothaus", "posterhaus", "druckhaus-service-api"],
    category: "web-app",
    caseStudy: {
      introduction:
        "Plothaus and Posterhaus have separate customer storefronts, but staff need a shared view of the work behind each order. The Management Panel brings orders, customer requests, production details, invoices, and staff permissions into one interface. It helps staff move an order from payment through production and fulfillment while Service API remains the source of truth for data and access decisions.",
      role: "Software Engineer, working as part of the Druckhaus development team",
      seoTitle: "Management Panel | Print Shop Operations",
      seoDescription:
        "The Druckhaus Management Panel is a React operations app for orders, customer requests, production, invoices, and staff access across Plothaus and Posterhaus.",
      architectureSeoTitle: "Management Panel Architecture and Staff Flow",
      architectureSeoDescription:
        "The Management Panel organizes React features by domain and connects permission-checked staff workflows to Service API through typed integration layers.",
      sections: [
        {
          id: "context",
          title: "One workspace for two shops",
          paragraphs: [
            "Plothaus and Posterhaus offer different customer journeys, but their orders enter the same production operation. The Management Panel reads those orders through Service API and lets staff work across both shops from one interface. The selected shop narrows a view; it does not grant access to data.",
          ],
        },
        {
          id: "problem",
          title: "The operations challenge",
          paragraphs: [
            "Operational work spans two brands and several kinds of records. Staff need to find the right order, understand its payment and production state, inspect print files, make permitted status changes, and answer customer requests without switching between storefront UIs. The interface also has to handle incomplete records, loading and permission states, and stale responses safely.",
          ],
        },
        {
          id: "platform",
          title: "From order review to production",
          paragraphs: [
            "Staff search, filter, sort, and page through orders across shops. An order detail brings together status and payment history, files, production information, and invoice availability. Production and delivery queues group orders by status; the shop selector narrows the view.",
            "The panel also supports customer records and invoice requests, staff permission management, and settings. Orders is the current entry point; the metrics dashboard is disabled. Shipping and pickup screens are optional build-gated functionality rather than part of the normal production navigation.",
          ],
        },
        {
          id: "architecture",
          title: "Feature-based React architecture",
          diagram: "management-panel-architecture",
          paragraphs: [
            "The React and TypeScript app uses domain-driven feature organization so new operational domains can be added without spreading their pages, rules, and data contracts across global folders. Orders, customers, files, invoices, staff, and optional shipping each keep their pages or components beside hooks, services, integration code, mappers, and types. Shared HTTP and authentication code live outside those domains; React Router connects the screens.",
            "The order flow illustrates the layers: a page calls a TanStack Query hook, the feature service applies domain rules, and the integration layer shapes the API request and maps the Service API response into typed UI data. TanStack Query holds remote order and customer state and refreshes affected views after mutations. Form fields, dialogs, and the selected shop stay in local or context state. Service API remains the source of truth for persistence and authorization.",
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
            "Staff sign in through Service API using an HttpOnly session cookie. The browser sends same-origin /api requests with credentials; the proxy supplies the trusted shop key. Session bootstrap checks for an admin or superadmin role and ACCESS_ADMIN_PANEL before the panel loads protected routes.",
            "Route and action guards use the staff permission list to shape the UI. Service API authorizes every request. A 401 clears the frontend session and TanStack Query cache, preventing data from one staff session from carrying into the next. The shop selector remains a filter, not an authorization boundary.",
          ],
        },
        {
          id: "order-workflow",
          title: "Order and payment tracking",
          paragraphs: [
            "Order filters live in the URL, so staff can return to a specific view. Query keys separate list filters from individual orders. The detail page shows status and payment history alongside production files and invoice availability. Authorized staff can update order or invoice payment status, add a note or tracking detail, set an invoice title when production begins, and control relevant email notifications. Service API validates and persists each transition.",
            "After a successful status update, the detail cache receives the returned order and the list is invalidated for a fresh read. The page also guards against late responses from an earlier edit session.",
            "The integration mapper reports missing order fields as issues instead of guessing values. The panel keeps such records visible for investigation, while blocking status changes on incomplete orders.",
          ],
        },
        {
          id: "print-files",
          title: "Print-ready file details",
          paragraphs: [
            "An order detail can show per-file production information, including selected pages, copies, paper and color choices, and finishing steps. The panel builds production groups from the stored file configuration so staff can see the work required for each print path.",
            "When files are needed, the panel requests authorized download links from Service API and can assemble an order ZIP in the browser.",
          ],
        },
        {
          id: "invoices",
          title: "Invoice access and audit trail",
          paragraphs: [
            "The panel reads an issued invoice payload from Service API and builds its PDF preview in the browser. Downloading an invoice first calls the audited reprint endpoint, then renders and delivers the returned PDF payload. The backend owns invoice issue and audit records.",
          ],
        },
        {
          id: "customer-requests",
          title: "Customer requests",
          paragraphs: [
            "Staff can search customers, open account details, and review linked order history. In the customer detail screen, they can approve or reject a pay-by-invoice request with an approval limit and optional note; the API saves the decision and the customer view refreshes. Account deletion status is visible there but read-only.",
          ],
        },
        {
          id: "staff-access",
          title: "Staff access and data states",
          paragraphs: [
            "Authorized staff can inspect the permission catalog and update staff permissions when the backend supports those endpoints. Route and control visibility improve navigation, while Service API checks access again before returning data or accepting changes.",
            "The UI presents loading, empty, access-denied, request-error, and partial-record states instead of substituting mock records. A 401 clears cached query data so another staff session cannot inherit the previous view.",
          ],
        },
        {
          id: "optional-shipping",
          title: "Optional shipping tools",
          paragraphs: [
            "Shipment and pickup screens are behind a build flag. They are available in local development and can be enabled in staging, but are normally omitted from the production build. When enabled, authorized staff work through Service API and its carrier integration.",
          ],
        },
        {
          id: "result",
          title: "Shared operations with clear boundaries",
          paragraphs: [
            "One interface connects order review, payment and production status, customer invoice requests, file and invoice tools, and staff permissions across two storefronts. Frontend filters and guards help staff navigate the work, while Service API retains authority over tenant data, status changes, and permissions.",
          ],
        },
      ],
    },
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
