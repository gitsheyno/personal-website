```mermaid
flowchart LR
    accTitle: Service API system architecture
    accDescr: Plothaus, Posterhaus, and the Management Panel call the Service API monolith running in Docker through Nginx. Shop context is validated before authentication and domain routes. MongoDB, object storage, Mollie, and email transport serve the backend.

    PH["Plothaus"] --> PX["Nginx proxy"]
    PO["Posterhaus"] --> PX
    MP["Management Panel"] --> PX

    subgraph API["Service API monolith · Docker / Express / TypeScript"]
        CT["Shop context"] --> AU["Authentication"]
        AU --> OR["Orders and files"]
        AU --> PR["Products and pricing"]
        AU --> PA["Payments"]
        AU --> IN["Invoices and status"]
    end

    PX --> CT

    OR --> DB[(MongoDB)]
    PR --> DB
    PA --> DB
    IN --> DB
    OR --> S3[(Object storage)]
    PA --> MO["Mollie"]
    MO -- Webhook --> PA
    IN --> EM["Email transport"]
    PA --> EM
```
