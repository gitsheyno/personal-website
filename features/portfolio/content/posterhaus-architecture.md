```mermaid
flowchart TD
    accTitle: Posterhaus poster ordering flow
    accDescr: A customer starts a poster, uploads artwork, chooses and validates options, then checks out. Guest files transfer after sign-in. Checkout offers Mollie online payment or invoice payment for eligible accounts. Posterhaus reads the latest order status and invoice from the backend.

    A["Open Posterhaus"] --> B["Start a poster"]
    B --> C{"Active account?"}

    C -- No --> D["Guest draft<br/>Browser storage"]
    C -- Yes --> E["Open account order"]
    D --> F["Upload artwork"]
    E --> F
    F --> G["Analyze print file"]
    G --> H["Choose poster options"]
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

    Q --> R["Review poster and delivery"]
    R --> S["Confirm order via API"]
    S --> T{"Payment method?"}
    T -- Online --> Y["Pay online with Mollie"]
    T -- Invoice --> Z["Check approval and limit<br/>Pay by invoice"]
    Y --> U["View order detail"]
    Z --> U
    U --> V["Fetch latest order status"]
    V --> W["Track order and delivery"]
    V --> X["Preview or download invoice"]

    classDef decision fill:#fff3dc,stroke:#a06600,color:#0b1b38
    classDef handoff fill:#fbe9ec,stroke:#c6263e,color:#0b1b38
    classDef outcome fill:#e8f4ef,stroke:#2e6e5b,color:#0b1b38
    class C,J,N,T decision
    class L,S,Y,Z handoff
    class U,V,W,X outcome
```
