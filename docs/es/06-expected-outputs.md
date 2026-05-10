# Semana 7 — Outputs esperados

## Búsqueda de fraude
- top tool: `get_customer_risk_flags`
- top resource: `resource://policies/unrecognized-transaction`

## Invocación transaccional
- `success = true`
- `status = posted`
- `merchant = Carrefour`

## Draft de disputa
- `success = true`
- `status = draft_created`

## Control de scopes
- un cliente con `payments:read` no debe poder cargar ni invocar herramientas de fraude
