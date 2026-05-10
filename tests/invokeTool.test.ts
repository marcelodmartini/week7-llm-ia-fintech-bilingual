import test from "node:test";
import assert from "node:assert/strict";
import { MCPClient } from "../src/mcpClient.ts";
import { MCPRemoteServer } from "../src/mcpServer.ts";

test("client validates and invokes transaction status tool", async () => {
  const client = new MCPClient(new MCPRemoteServer(), {
    actorId: "test-client",
    scopes: ["payments:read"]
  });

  const result = await client.invokeTool("get_transaction_status", {
    transactionId: "txn_001",
    customerId: "cust_001"
  });

  assert.equal(result.success, true);
  assert.equal(result.data?.status, "posted");
  assert.equal(result.data?.merchant, "Carrefour");
});

test("client can create dispute draft with proper scope", async () => {
  const client = new MCPClient(new MCPRemoteServer(), {
    actorId: "support-runtime",
    scopes: ["support:draft"]
  });

  const result = await client.invokeTool("create_dispute_draft", {
    customerId: "cust_001",
    transactionId: "txn_001",
    reason: "fraud_report"
  });

  assert.equal(result.success, true);
  assert.equal(result.data?.status, "draft_created");
});
