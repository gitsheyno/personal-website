```mermaid
flowchart TD
    accTitle: Management Panel staff workflow
    accDescr: Staff sign in, pass permission checks, choose a shop filter, and work with orders, customers, or staff permissions. The backend validates changes before the panel refreshes the affected view. Shipping is an optional branch.

    A["Staff sign in"] --> B["Check permissions"]
    B --> C["Choose shop view"]
    C --> D{"Open section"}

    D -- Orders --> E["Search and filter"]
    E --> F["Open order detail"]
    F --> G["Files, payment,<br/>and invoice"]
    F --> H["Update status"]
    H --> I["API validates change"]
    I --> J["Refresh order view"]
    I --> K["Invoice or email<br/>event when needed"]
    J --> L["Follow production<br/>and fulfillment"]

    D -- Customers --> M["Find customer"]
    M --> N["Review account<br/>and orders"]
    N --> O["Decide invoice<br/>request"]
    O --> P["API saves decision"]
    P --> Q["Refresh customer"]

    D -- Staff --> R["Edit permissions"]
    R --> S["API checks access"]
    S --> T["Refresh staff view"]

    D -- Optional shipping --> U["Manage shipments"]
    U --> V["API and carrier flow"]

    classDef decision fill:#fff3dc,stroke:#a06600,color:#0b1b38
    classDef handoff fill:#fbe9ec,stroke:#c6263e,color:#0b1b38
    classDef outcome fill:#e8f4ef,stroke:#2e6e5b,color:#0b1b38
    class D decision
    class I,K,P,S,V handoff
    class J,Q,T,L outcome
```
