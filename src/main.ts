import { MCPClient } from "./mcpClient.ts";
import { MCPRemoteServer } from "./mcpServer.ts";

async function main() {
  const server = new MCPRemoteServer();
  const client = new MCPClient(server, {
    actorId: "assistant_runtime",
    scopes: ["payments:read", "fraud:read", "support:draft", "kyc:read"]
  });

  const userCase =
    "Cliente no reconoce una compra internacional y recibió un SMS que no aprobó. Quiere saber qué pasó y cuál sería el próximo paso.";

  console.log("=== TOOL SEARCH ===");
  const tools = client.searchTools(userCase);
  console.log(tools);

  console.log("\n=== RESOURCE SEARCH ===");
  const resources = client.searchResources(userCase);
  console.log(resources);

  console.log("\n=== DEFERRED LOAD + INVOCATION ===");
  const txDescriptor = client.loadToolDescriptor("get_transaction_status");
  console.log({ loadedTool: txDescriptor.name, required: txDescriptor.inputSchema.required });

  const txResult = await client.invokeTool("get_transaction_status", {
    transactionId: "txn_001",
    customerId: "cust_001"
  });
  console.log(txResult);

  const riskResult = await client.invokeTool("get_customer_risk_flags", {
    customerId: "cust_001"
  });
  console.log(riskResult);

  const draftResult = await client.invokeTool("create_dispute_draft", {
    customerId: "cust_001",
    transactionId: "txn_001",
    reason: "fraud_report"
  });
  console.log(draftResult);

  console.log("\n=== READ RESOURCE ===");
  const fraudPolicy = await client.readResource("resource://policies/unrecognized-transaction");
  console.log(fraudPolicy);
}

main().catch(console.error);
