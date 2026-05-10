# Week 7 — MCP Integration v1 for Fintech

## MCP / Remote Tools / Tool Search / Deferred Tool Loading

This repository implements the **Week 7** deliverable from the plan: an **MCP-like integration layer** to expose remote tools and resources, support discovery, load descriptors on demand, and execute fintech capabilities with validation and scope enforcement.

The point is not to wire together a set of random endpoints. The point is to model a **standard capability layer for AI**: catalog, search, deferred loading, remote invocation, and minimal governance.

---

## 1. Objective

Build an educational and runnable **MCP Integration v1** that demonstrates:

1. the difference between tool and resource,
2. lightweight catalog usage,
3. tool search,
4. deferred descriptor loading,
5. validated remote invocation,
6. scope enforcement,
7. a working client-server demo.

---

## 2. What this repository includes

- complete theory on MCP and equivalent patterns,
- MCP-like architecture,
- a runnable TypeScript implementation without external dependencies,
- a simple HTTP API,
- tests,
- basic GitHub CI,
- fintech tools for payments, fraud, and support,
- consultative resources,
- expected outputs and troubleshooting notes.

---

## 3. Architecture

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

Operational demo version:

```text
searchTools/searchResources -> load descriptor -> validate -> invoke/read -> continue workflow
```

---

## 4. Repository structure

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

### Requirements

- Node.js 22+

### Run the CLI demo

```bash
npm run dev
```

### Start the HTTP API

```bash
npm run serve
```

### Run tests

```bash
npm test
```

No external runtime dependencies are required: it uses TypeScript with Node 22 native type stripping.

---

## 6. Covered concepts

- MCP and equivalent integration pattern,
- tool vs resource,
- remote tools,
- tool search,
- deferred tool loading,
- lightweight catalogs,
- full descriptors,
- input validation,
- scopes and minimal governance.

---

## 7. Included cases

- **payments**: transaction status lookup and duplicate charge policy,
- **fraud**: unrecognized international purchase with unapproved SMS,
- **support**: dispute draft creation,
- **kyc**: reading a document-review resource.

---

## 8. Expected outputs

### Fraud case

Input:

```text
The customer does not recognize an international purchase and did not approve the SMS.
```

Expected:

- top tool: `get_customer_risk_flags`,
- top resource: `resource://policies/unrecognized-transaction`,
- valid invocation with `customerId`,
- grounded reading of the policy resource.

### Payments case

Input:

```text
I was charged twice for a purchase at Carrefour.
```

Expected:

- `get_transaction_status` ranks highly,
- access to duplicate charge policy,
- `create_dispute_draft` available when the workflow needs it.

---

## 9. Important trade-offs

### Direct API

- simpler,
- lower overhead,
- useful for a few isolated integrations.

### MCP / equivalent pattern

- more standardized,
- better fit for shared catalogs,
- better discovery,
- better governance,
- more valuable when there are many capabilities and multiple AI clients.

---

## 10. What to learn from this repo

The key lesson is not only “how to invoke a tool”, but how to design a **standard AI capability layer** with:

- catalog,
- search,
- deferred loading,
- validation,
- scopes,
- invocation,
- consultative resources.

---

## 11. Next step

This repo leaves the foundation ready for:
- tool evaluation at scale,
- tool-level observability,
- finer security and guardrails,
- integration with more complex workflows and agents.
