# Semana 7 — Arquitectura

## Diagrama principal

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

## Componentes
- `toolCatalog.ts`: catálogo liviano.
- `toolSearch.ts`: ranking y discovery.
- `descriptorLoader.ts`: carga diferida de descriptores completos.
- `validators.ts`: validación de scopes e inputs.
- `mcpServer.ts`: server remoto estilo MCP.
- `mcpClient.ts`: cliente que descubre, carga, valida e invoca.

## Decisión arquitectónica
La arquitectura separa discovery de invocation. Eso reduce ruido, mejora escalabilidad y baja acoplamiento entre runtime AI y backend operacionales.
