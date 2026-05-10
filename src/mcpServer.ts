import type { ResourceReadResponse, ToolInvocationRequest, ToolInvocationResponse } from "./types.ts";
import { getTransactionStatus } from "./tools/getTransactionStatus.ts";
import { getCustomerRiskFlags } from "./tools/getCustomerRiskFlags.ts";
import { createDisputeDraft } from "./tools/createDisputeDraft.ts";

const RESOURCE_CONTENT: Record<string, string> = {
  "resource://policies/duplicate-charge": [
    "A duplicate charge happens when the customer sees two charges for the same purchase.",
    "It must be distinguished from a temporary authorization hold or duplicate authorization.",
    "Do not promise an automatic refund before validating transaction and merchant state."
  ].join("\n"),
  "resource://policies/unrecognized-transaction": [
    "An unrecognized transaction must be treated as fraud suspicion until further validation.",
    "Relevant signals include unexpected international purchase and an unapproved SMS.",
    "Do not confirm fraud as a final fact without additional controls."
  ].join("\n"),
  "resource://policies/kyc-review-state": [
    "An account may remain under review because of expired documents, illegible images or data inconsistencies.",
    "The message to the customer must explain the general cause without exposing antifraud internals."
  ].join("\n")
};

export class MCPRemoteServer {
  async invoke(request: ToolInvocationRequest): Promise<ToolInvocationResponse> {
    try {
      switch (request.toolName) {
        case "get_transaction_status":
          return {
            success: true,
            toolName: request.toolName,
            data: await getTransactionStatus(request.arguments)
          };
        case "get_customer_risk_flags":
          return {
            success: true,
            toolName: request.toolName,
            data: await getCustomerRiskFlags(request.arguments)
          };
        case "create_dispute_draft":
          return {
            success: true,
            toolName: request.toolName,
            data: await createDisputeDraft(request.arguments)
          };
        default:
          return { success: false, toolName: request.toolName, error: "Tool no soportada" };
      }
    } catch (error) {
      return { success: false, toolName: request.toolName, error: (error as Error).message };
    }
  }

  async readResource(uri: string): Promise<ResourceReadResponse> {
    const content = RESOURCE_CONTENT[uri];
    if (!content) {
      return { success: false, uri, error: "Resource no encontrado" };
    }
    return { success: true, uri, content, mimeType: "text/markdown" };
  }
}
