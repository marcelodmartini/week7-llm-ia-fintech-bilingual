# Week 7 — Exercises

## Exercise 1
Classify these capabilities as tool or resource:
- chargeback policy,
- get transaction status,
- create dispute draft,
- KYC status catalog.

## Exercise 2
Add a new read-only tool: `get_kyc_status`.

## Exercise 3
Add a new resource: `resource://policies/card-blocking`.

## Exercise 4
Improve `ToolSearchEngine` to penalize `draft` tools when the query only asks for reading.

## Exercise 5
Implement client scopes and verify that a client cannot invoke tools outside its permissions.

## Exercise 6
Measure how many descriptors are really loaded in a fraud case and in a payments case.
