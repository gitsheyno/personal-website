```mermaid
flowchart TB
    accTitle: Management Panel system architecture
    accDescr: Staff use a React panel with permission guards, domain screens, query hooks, services, and typed API integration. A same-origin proxy connects it to Service API, which owns data and authorization for both storefronts.

    ST["Staff user"] --> UI["React panel"]

    subgraph PANEL["Management Panel"]
        UI --> GU["Auth and<br/>permission guards"]
        GU --> FT["Domain screens"]
        FT --> QS["Queries and<br/>services"]
        QS --> MP["API integration<br/>and mappers"]
    end

    MP --> PX["Same-origin proxy"]
    PX --> API["Service API"]
    PH["Plothaus orders"] --> API
    PO["Posterhaus orders"] --> API

    API --> OR["Orders and files"]
    API --> CU["Customers and staff"]
    API --> IV["Invoices and status"]
    API --> SH["Optional shipping"]

    classDef boundary fill:#edf2fb,stroke:#0b1b38,color:#0b1b38
    classDef backend fill:#fbe9ec,stroke:#c6263e,color:#0b1b38
    classDef optional fill:#fff3dc,stroke:#a06600,color:#0b1b38
    class UI,GU,FT,QS,MP boundary
    class PX,API,OR,CU,IV backend
    class SH optional
```
