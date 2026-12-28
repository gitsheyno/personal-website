```mermaid
flowchart TD
    accTitle: Plothaus customer flow and system handoffs
    accDescr: The customer builds a print order, saves a guest draft or account order, analyzes uploads, chooses options, and checks out. The flow then branches to online payment, invoice approval, or manual review before showing the latest order and invoice.

    A["Open Plothaus"] --> B["Load print catalog"]
    B --> C["Build order"]
    C --> D{"Active account?"}

    D -- No --> E["Guest draft<br/>Browser storage"]
    D -- Yes --> F["Open account order"]
    E --> G["Analyze uploads"]
    F --> G
    G --> H["Choose print options"]
    H --> I["Validate options"]
    I --> J{"Order type?"}
    J -- Guest --> K["Save local draft"]
    J -- Account --> L["Save via API<br/>Refresh price"]
    K --> M["Checkout"]
    L --> M

    M --> N{"Guest?"}
    N -- Yes --> O["Sign in or register"]
    O --> P["Transfer guest files"]
    N -- No --> Q["Secure checkout"]
    P --> Q

    Q --> R["Review delivery and payment"]
    R --> S["Confirm order via API"]
    S --> T{"Payment method?"}
    T -- Online --> U["Mollie checkout"]
    T -- Invoice --> V["Invoice checkout<br/>Approval required"]
    T -- Special --> W["Manual review"]
    U --> X["Result page"]
    V --> X
    W --> X
    X --> Y["Fetch latest order"]
    Y --> Z["Order detail"]
    Z --> AA["Preview/download invoice"]

    classDef decision fill:#fff3dc,stroke:#a06600,color:#0b1b38
    classDef handoff fill:#fbe9ec,stroke:#c6263e,color:#0b1b38
    classDef outcome fill:#e8f4ef,stroke:#2e6e5b,color:#0b1b38
    class D,J,N,T decision
    class L,S,U,V,W handoff
    class X,Y,Z,AA outcome
```
