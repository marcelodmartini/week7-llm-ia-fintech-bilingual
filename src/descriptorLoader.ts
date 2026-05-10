import type { ResourceDescriptor, ToolDescriptor } from "./types.ts";

const TOOL_DESCRIPTORS: Record<string, ToolDescriptor> = {
  get_transaction_status: {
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
    allowedScopes: ["payments:read"],
    inputSchema: {
      type: "object",
      required: ["transactionId", "customerId"],
      properties: {
        transactionId: { type: "string", description: "Unique transaction identifier" },
        customerId: { type: "string", description: "Unique customer identifier" }
      }
    },
    outputDescription: "Returns transaction status, merchant and amount."
  },
  get_customer_risk_flags: {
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
    allowedScopes: ["fraud:read"],
    inputSchema: {
      type: "object",
      required: ["customerId"],
      properties: {
        customerId: { type: "string", description: "Unique customer identifier" }
      }
    },
    outputDescription: "Returns fraud-related customer risk indicators."
  },
  create_dispute_draft: {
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
    allowedScopes: ["support:draft"],
    inputSchema: {
      type: "object",
      required: ["customerId", "transactionId", "reason"],
      properties: {
        customerId: { type: "string", description: "Unique customer identifier" },
        transactionId: { type: "string", description: "Unique transaction identifier" },
        reason: { type: "string", enum: ["duplicate_charge", "fraud_report", "service_not_received"] }
      }
    },
    outputDescription: "Returns dispute draft identifier and status."
  }
};

const RESOURCE_DESCRIPTORS: Record<string, ResourceDescriptor> = {
  "resource://policies/duplicate-charge": {
    uri: "resource://policies/duplicate-charge",
    title: "Duplicate Charge Policy",
    description: "Operational guidance for duplicate charges and temporary holds.",
    domain: "payments",
    tags: ["policy", "duplicate", "hold", "payments"],
    version: "2026-04",
    owner: "payments-policy",
    allowedScopes: ["payments:read"],
    mimeType: "text/markdown"
  },
  "resource://policies/unrecognized-transaction": {
    uri: "resource://policies/unrecognized-transaction",
    title: "Unrecognized Transaction Guidance",
    description: "Fraud operations guidance for unrecognized purchases.",
    domain: "fraud",
    tags: ["policy", "fraud", "international", "sms"],
    version: "2026-04",
    owner: "fraud-policy",
    allowedScopes: ["fraud:read"],
    mimeType: "text/markdown"
  },
  "resource://policies/kyc-review-state": {
    uri: "resource://policies/kyc-review-state",
    title: "KYC Review States",
    description: "General explanations for account review because of document issues.",
    domain: "kyc",
    tags: ["policy", "kyc", "review", "document"],
    version: "2026-04",
    owner: "kyc-ops",
    allowedScopes: ["kyc:read"],
    mimeType: "text/markdown"
  }
};

export class DeferredToolDescriptorLoader {
  load(toolName: string): ToolDescriptor {
    const descriptor = TOOL_DESCRIPTORS[toolName];
    if (!descriptor) throw new Error(`Descriptor no encontrado para tool: ${toolName}`);
    return descriptor;
  }
}

export class DeferredResourceDescriptorLoader {
  load(uri: string): ResourceDescriptor {
    const descriptor = RESOURCE_DESCRIPTORS[uri];
    if (!descriptor) throw new Error(`Descriptor no encontrado para resource: ${uri}`);
    return descriptor;
  }
}
