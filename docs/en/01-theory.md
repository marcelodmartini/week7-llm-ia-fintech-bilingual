# Week 7 — Theory

## 1. What MCP means in practice
MCP can be understood as an integration pattern or protocol that lets AI clients discover and consume **tools** and **resources** in a consistent way. It is not just “another library”: it standardizes access to external capabilities.

## 2. Client vs server
- **Client**: the AI runtime, workflow, or agent consuming capabilities.
- **Server**: the component exposing tools and resources.

## 3. Tool vs resource
- **Tool**: something invokable, parameterized, and operational or consultative.
- **Resource**: something readable or referenceable as a source of knowledge.

## 4. Remote tools
These are tools that live outside the AI client process. They improve decoupling and ownership, but add latency, auth, and error handling concerns.

## 5. Tool search
This is the ability to discover and rank tools for a case. It becomes critical once the catalog grows beyond a hardcoded `if/else` approach.

## 6. Deferred tool loading
Do not load every tool descriptor and full schema upfront. Start from a lightweight catalog and only load full descriptors for the candidate tools that actually matter.

## 7. MCP vs direct API
- **Direct API**: small, isolated, low-reuse integrations.
- **MCP or equivalent pattern**: multiple shared capabilities, discovery, catalog governance, and lower client/backend coupling.
