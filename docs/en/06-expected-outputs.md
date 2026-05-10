# Week 7 — Expected outputs

## Fraud search
- top tool: `get_customer_risk_flags`
- top resource: `resource://policies/unrecognized-transaction`

## Transaction invocation
- `success = true`
- `status = posted`
- `merchant = Carrefour`

## Dispute draft
- `success = true`
- `status = draft_created`

## Scope control
- a client with `payments:read` must not be able to load or invoke fraud tools
