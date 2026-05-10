# Semana 7 — Casos fintech

## Caso 1 — Compra internacional no reconocida
Mensaje: “No reconozco una compra internacional y no aprobé el SMS.”

Ruta esperada:
1. tool search
2. candidate tools: `get_customer_risk_flags`, `get_transaction_status`
3. deferred load
4. invocación read-only
5. lectura de policy de fraude
6. continuación del workflow o assistant

## Caso 2 — Cargo duplicado
Mensaje: “Me cobraron dos veces una compra en Carrefour.”

Ruta esperada:
1. tool search
2. `get_transaction_status`
3. resource `duplicate-charge`
4. si aplica, `create_dispute_draft`

## Caso 3 — Revisión KYC
Mensaje: “Subí mi documento y sigo en revisión.”

Ruta esperada:
1. resource search
2. `resource://policies/kyc-review-state`
3. explicación grounded al usuario interno o al borrador de respuesta
