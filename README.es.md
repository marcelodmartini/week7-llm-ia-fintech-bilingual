# Semana 7 — MCP Integration v1 para Fintech

## MCP / Remote Tools / Tool Search / Deferred Tool Loading

Este repositorio implementa el entregable de la **Semana 7** del plan: una integración estilo **MCP** para exponer tools y resources remotos, permitir discovery, cargar descriptores bajo demanda y ejecutar capacidades fintech con validación y scopes.

La idea no es “hacer todo con endpoints sueltos”, sino modelar una **capa estándar de capacidades para IA**: catálogo, search, deferred loading, invocación remota y gobernanza mínima.

---

## 1. Objetivo

Construir un **MCP Integration v1** que demuestre:

1. diferencia entre tool y resource,
2. uso de catálogo liviano,
3. tool search,
4. deferred descriptor loading,
5. invocación remota validada,
6. enforcement de scopes,
7. demo funcional cliente-servidor.

---

## 2. Qué incluye este repositorio

- teoría completa sobre MCP y patrones equivalentes,
- arquitectura MCP-like,
- implementación runnable en TypeScript sin dependencias externas,
- API HTTP simple,
- tests,
- CI básico para GitHub,
- tools fintech de payments, fraud y support,
- resources consultivos,
- outputs esperados y troubleshooting.

---

## 3. Arquitectura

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

Versión operativa del demo:

```text
searchTools/searchResources -> load descriptor -> validate -> invoke/read -> continue workflow
```

---

## 4. Estructura del repositorio

```text
week7-mcp-integration-fintech/
├─ README.md
├─ README.es.md
├─ README.en.md
├─ package.json
├─ tsconfig.json
├─ .gitignore
├─ .github/
│  └─ workflows/
│     └─ ci.yml
├─ docs/
│  ├─ 01-theory.md
│  ├─ 02-architecture.md
│  ├─ 03-fintech-cases.md
│  ├─ 04-exercises.md
│  ├─ 05-remote-tools-and-resources.md
│  ├─ 06-expected-outputs.md
│  ├─ 07-troubleshooting.md
│  ├─ es/
│  └─ en/
├─ src/
│  ├─ types.ts
│  ├─ toolCatalog.ts
│  ├─ toolSearch.ts
│  ├─ descriptorLoader.ts
│  ├─ validators.ts
│  ├─ mcpServer.ts
│  ├─ mcpClient.ts
│  ├─ httpServer.ts
│  ├─ main.ts
│  └─ tools/
│     ├─ getTransactionStatus.ts
│     ├─ getCustomerRiskFlags.ts
│     └─ createDisputeDraft.ts
└─ tests/
   ├─ toolSearch.test.ts
   ├─ invokeTool.test.ts
   └─ scopeAndDeferredLoading.test.ts
```

---

## 5. Setup

### Requisitos

- Node.js 22+

### Ejecutar demo CLI

```bash
npm run dev
```

### Levantar API HTTP

```bash
npm run serve
```

### Ejecutar tests

```bash
npm test
```

No requiere dependencias externas: usa TypeScript con type stripping nativo de Node 22.

---

## 6. Conceptos cubiertos

- MCP y patrón equivalente,
- tool vs resource,
- remote tools,
- tool search,
- deferred tool loading,
- catálogo liviano,
- descriptors completos,
- validación de inputs,
- scopes y gobernanza mínima.

---

## 7. Casos incluidos

- **payments**: consulta de estado transaccional y política de cargo duplicado,
- **fraud**: compra internacional no reconocida con SMS no aprobado,
- **support**: creación de dispute draft,
- **kyc**: lectura de resource de revisión documental.

---

## 8. Outputs esperados

### Caso fraude

Entrada:

```text
Cliente no reconoce una compra internacional y no aprobó el SMS.
```

Esperado:

- top tool: `get_customer_risk_flags`,
- resource top: `resource://policies/unrecognized-transaction`,
- invocación válida con `customerId`,
- lectura grounded del policy resource.

### Caso payments

Entrada:

```text
Me cobraron dos veces una compra en Carrefour.
```

Esperado:

- ranking de `get_transaction_status`,
- acceso a policy de duplicate charge,
- posibilidad de `create_dispute_draft` si el flujo lo requiere.

---

## 9. Trade-offs importantes

### API directa

- más simple,
- menos overhead,
- útil para pocos casos.

### MCP / patrón equivalente

- más estándar,
- mejor para catálogo compartido,
- mejor discovery,
- mejor gobernanza,
- más útil cuando hay muchas capacidades y múltiples clientes AI.

---

## 10. Qué aprender de este repo

La lección importante no es solo “cómo invocar una tool”, sino cómo diseñar una **capa estándar de capacidades** para IA:

- catálogo,
- search,
- deferred loading,
- validación,
- scopes,
- invocación,
- recursos consultivos.

---

## 11. Siguiente paso

Este repo deja lista la base para:
- evaluación de tools a escala,
- observabilidad por tool,
- security/guardrails más finos,
- integración con workflows y agents más complejos.
