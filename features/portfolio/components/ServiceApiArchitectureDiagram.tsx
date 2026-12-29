import ServiceApiArchitectureContent from "../content/service-api-architecture.md";
import ServiceApiOrderLifecycleContent from "../content/service-api-order-lifecycle.md";

export function ServiceApiArchitectureDiagram() {
  return (
    <div className="space-y-16 text-site-navy">
      <section aria-labelledby="service-api-system-heading">
        <h2 id="service-api-system-heading" className="mt-8 text-2xl font-bold tracking-tight sm:text-3xl">
          System architecture
        </h2>
        <ServiceApiArchitectureContent />
        <p className="max-w-3xl text-base leading-7 text-zinc-700">
          Nginx supplies a trusted shop key. The Service API runs in Docker and validates shop context before session authentication, then scopes tenant-owned database work to that shop. Mollie webhooks resolve the shop from payment metadata and the stored order; cross-shop management actions require explicit permissions.
        </p>
      </section>
      <section aria-labelledby="service-api-order-heading">
        <h2 id="service-api-order-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
          Order lifecycle
        </h2>
        <ServiceApiOrderLifecycleContent />
        <div className="max-w-3xl space-y-4 text-base leading-7 text-zinc-700">
          <p>
            Guest drafts begin in the browser. The backend flow starts when an authenticated order is created or reused. File transfer handles repeat attempts and conflicts before checkout. The API validates addresses and prices before payment, while staff actions drive production and invoice creation.
          </p>
          <p>
            The API supports online, invoice, and special-order methods. Plothaus exposes all three; Posterhaus exposes online and invoice checkout. The backend stores invoice payloads and audit events, while the frontend renders PDFs.
          </p>
        </div>
      </section>
    </div>
  );
}
