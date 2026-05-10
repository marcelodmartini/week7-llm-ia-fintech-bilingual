# Week 7 — Architecture

## Main diagram

```mermaid
flowchart TD
    A[AI Client / Workflow / Agent] --> B[Tool Search]
    B --> C[Lightweight Catalog]
    C --> D[Select Candidate Tools]
    D --> E[Deferred Descriptor Loading]
    E --> F[Validate Arguments]
    F --> G[Invoke Remote MCP-like Tool]
    G --> H[Tool Result]
    H --> I[Workflow or LLM Continues]
```

## Components
- `toolCatalog.ts`: lightweight catalog.
- `toolSearch.ts`: ranking and discovery.
- `descriptorLoader.ts`: deferred loading of full descriptors.
- `validators.ts`: scope and argument validation.
- `mcpServer.ts`: remote MCP-like server.
- `mcpClient.ts`: client that discovers, loads, validates, and invokes.

## Architectural decision
The design separates discovery from invocation. This reduces noise, improves scalability, and lowers coupling between the AI runtime and operational backends.
