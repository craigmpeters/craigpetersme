export const starters = {
  architecture: `flowchart TD
  User([User]) --> Gateway[Gateway]:::infrastructure
  Gateway --> App[Application]:::application
  App --> DB[(Database)]:::database`,
  network: `flowchart TD
  Internet:::external --> Firewall:::security
  Firewall --> Proxy:::infrastructure
  Proxy --> Blog:::application
  Proxy --> Media:::application`,
  authentication: `sequenceDiagram
  User->>App: Open page
  App->>Identity: Validate session
  Identity-->>App: Authorised
  App-->>User: Show page`,
  api: `sequenceDiagram
  Client->>API: GET /posts
  API->>Database: List posts
  Database-->>API: Results
  API-->>Client: 200 OK`,
  comparison: `flowchart TD
  subgraph Before
    Client --> Server
  end
  subgraph After
    Browser --> Cache --> Origin
  end`,
  decision: `flowchart TD
  A{Signed in?} -->|Yes| B[Show account]
  A -->|No| C[Sign in]`,
  process: `flowchart TD
  Draft --> Review --> Approve --> Publish`,
  sequence: `sequenceDiagram
  Alice->>Bob: Hello
  Bob-->>Alice: Hi`,
}
