# Week 7 — Fintech cases

## Case 1 — Unrecognized international purchase
Message: “I do not recognize an international purchase and I did not approve the SMS.”

Expected route:
1. tool search
2. candidate tools: `get_customer_risk_flags`, `get_transaction_status`
3. deferred load
4. read-only invocations
5. read fraud guidance resource
6. continue workflow or assistant

## Case 2 — Duplicate charge
Message: “I was charged twice for a purchase at Carrefour.”

Expected route:
1. tool search
2. `get_transaction_status`
3. resource `duplicate-charge`
4. if needed, `create_dispute_draft`

## Case 3 — KYC review
Message: “I uploaded my document and I am still under review.”

Expected route:
1. resource search
2. `resource://policies/kyc-review-state`
3. grounded explanation for internal use or response draft
