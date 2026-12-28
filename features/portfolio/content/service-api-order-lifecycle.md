```mermaid
flowchart TD
    accTitle: Service API order lifecycle
    accDescr: The API creates or reuses an open order, transfers guest files or uploads account files, validates and prices the order, then branches to online, invoice, or special-order checkout. Staff status updates drive invoice issue creation and later notifications.

    A["Load product rules"] --> B["Create or reuse OPEN order"]
    B --> C{"Guest files?"}
    C -- Yes --> D["Transfer by stable ID"]
    C -- No --> E["Upload account files"]
    D --> F["Validate file data"]
    E --> F
    F --> G["Store binary and metadata"]
    G --> H["Recalculate order price"]
    H --> I["Confirm address snapshots"]
    I --> J{"Checkout method?"}

    J -- Online --> K["Create Mollie payment"]
    K --> L["Verify webhook event"]
    L --> M["Update order status"]
    J -- Invoice --> N["Check approval and limit"]
    N --> M
    J -- Special --> O["Submit for manual review"]
    O --> M

    MP["Management Panel"] --> P["Staff status update"]
    M --> P
    P --> Q{"In production?"}
    Q -- Yes --> R["Create invoice issue"]
    R --> S["Store invoice payload"]
    S --> T["Notify if enabled"]
    S --> U["Serve invoice payload"]
    U --> V["Frontend renders PDF"]
    Q -- Delivery or pickup --> W["Optional status email"]
```
