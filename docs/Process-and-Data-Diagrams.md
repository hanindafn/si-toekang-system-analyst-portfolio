# Process and Data Diagrams

The diagrams are portfolio representations based on the internship report and database screenshot. The AS-IS sequence is a reconstruction for discussion.

## AS-IS process

~~~mermaid
flowchart TD
  A[Identify building damage] --> B[Send report through manual channel]
  B --> C[Receive and collect information]
  C --> D[Coordinate follow-up]
  D --> E[Maintain repair records]
~~~

## TO-BE process

~~~mermaid
flowchart TD
  A[User completes report form] --> B{Required data complete?}
  B -- No --> C[Display validation]
  C --> A
  B -- Yes --> D[Save report]
  D --> E[Admin reviews report]
  E --> F[Record technician and follow-up]
  F --> G[Update recorded status]
  G --> H[User views status]
~~~

## Use cases

~~~mermaid
flowchart LR
  U[User] --> A((Submit report))
  U --> B((View report history))
  U --> C((Monitor status))
  U --> L((Login))
  AD[Admin] --> L
  AD --> D((Review reports))
  AD --> E((Record follow-up))
  AD --> F((Manage reference data))
  AD --> G((Export recap))
~~~

## Conceptual entity relationships

~~~mermaid
erDiagram
  GEDUNG ||--o{ INSTANSI : contains
  INSTANSI ||--o{ PENGGUNA : associates
  PENGGUNA ||--o{ LAPORAN : submits
  GEDUNG ||--o{ LAPORAN : concerns
  LAPORAN ||--o{ PERBAIKAN : receives
  TEKNISI ||--o{ PERBAIKAN : handles
  LAPORAN ||--o{ FOTO : documents
~~~

The entity model uses business names and simplified relationships. The source screenshot also links photos to repairs. Confirm optional relationships and exact table names against the application schema before implementation.
