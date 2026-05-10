import type { ResourceCatalogEntry, ToolCatalogEntry } from "./types.ts";

export const toolCatalog: ToolCatalogEntry[] = [
  {
    name: "get_transaction_status",
    title: "Get Transaction Status",
    description: "Consults the operational status of a customer transaction.",
    domain: "payments",
    tags: ["transaction", "payments", "status", "card"],
    riskLevel: "read_only",
    readOnly: true,
    requiresApproval: false,
    version: "1.0.0",
    owner: "payments-ops",
    allowedScopes: ["payments:read"]
  },
  {
    name: "get_customer_risk_flags",
    title: "Get Customer Risk Flags",
    description: "Returns fraud-related risk indicators for the customer profile.",
    domain: "fraud",
    tags: ["fraud", "risk", "customer", "flags", "sms", "international"],
    riskLevel: "read_only",
    readOnly: true,
    requiresApproval: false,
    version: "1.0.0",
    owner: "fraud-ops",
    allowedScopes: ["fraud:read"]
  },
  {
    name: "create_dispute_draft",
    title: "Create Dispute Draft",
    description: "Creates a dispute draft without submitting the final dispute.",
    domain: "support",
    tags: ["dispute", "draft", "chargeback", "support", "fraud"],
    riskLevel: "draft",
    readOnly: false,
    requiresApproval: false,
    version: "1.0.0",
    owner: "support-platform",
    allowedScopes: ["support:draft"]
  }
];

export const resourceCatalog: ResourceCatalogEntry[] = [
  {
    uri: "resource://policies/duplicate-charge",
    title: "Duplicate Charge Policy",
    description: "Operational guidance for duplicate charges and temporary holds.",
    domain: "payments",
    tags: ["policy", "duplicate", "hold", "payments"],
    version: "2026-04",
    owner: "payments-policy",
    allowedScopes: ["payments:read"]
  },
  {
    uri: "resource://policies/unrecognized-transaction",
    title: "Unrecognized Transaction Guidance",
    description: "Fraud operations guidance for unrecognized purchases.",
    domain: "fraud",
    tags: ["policy", "fraud", "international", "sms"],
    version: "2026-04",
    owner: "fraud-policy",
    allowedScopes: ["fraud:read"]
  },
  {
    uri: "resource://policies/kyc-review-state",
    title: "KYC Review States",
    description: "General explanations for account review because of document issues.",
    domain: "kyc",
    tags: ["policy", "kyc", "review", "document"],
    version: "2026-04",
    owner: "kyc-ops",
    allowedScopes: ["kyc:read"]
  }
];
