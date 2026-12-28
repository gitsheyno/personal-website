import ManagementPanelArchitectureContent from "../content/management-panel-architecture.md";
import ManagementPanelWorkflowContent from "../content/management-panel-workflow.md";

export function ManagementPanelArchitectureDiagram() {
  return (
    <div className="space-y-16 text-site-navy">
      <section aria-labelledby="management-panel-system-heading">
        <h2 id="management-panel-system-heading" className="mt-8 text-2xl font-bold tracking-tight sm:text-3xl">
          System architecture
        </h2>
        <ManagementPanelArchitectureContent />
        <p className="max-w-3xl text-base leading-7 text-zinc-700">
          The browser sends the session cookie through the same-origin proxy, which supplies the management shop context. The selected storefront filters the panel view; Service API decides which records and actions each staff member may access. Shipping screens are build-gated and normally absent from production.
        </p>
      </section>
      <section aria-labelledby="management-panel-workflow-heading">
        <h2 id="management-panel-workflow-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
          Staff workflow
        </h2>
        <ManagementPanelWorkflowContent />
        <div className="max-w-3xl space-y-4 text-base leading-7 text-zinc-700">
          <p>
            Staff move from cross-shop lists to an order or customer. The panel submits a permitted change and refreshes the affected view after Service API accepts it. The backend owns invoice issue, notification events, and final authorization.
          </p>
          <p>
            Customer detail supports pay-by-invoice decisions and displays account deletion status as read-only. Shipping and pickup screens are optional, build-gated functionality.
          </p>
        </div>
      </section>
    </div>
  );
}
