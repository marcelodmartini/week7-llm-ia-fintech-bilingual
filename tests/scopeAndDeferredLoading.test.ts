import test from "node:test";
import assert from "node:assert/strict";
import { MCPClient } from "../src/mcpClient.ts";
import { MCPRemoteServer } from "../src/mcpServer.ts";

test("deferred descriptor loading works and scope is enforced", async () => {
  const client = new MCPClient(new MCPRemoteServer(), {
    actorId: "payments-only-client",
    scopes: ["payments:read"]
  });

  const descriptor = client.loadToolDescriptor("get_transaction_status");
  assert.equal(descriptor.name, "get_transaction_status");

  await assert.rejects(async () => {
    client.loadToolDescriptor("get_customer_risk_flags");
  }, /Scope insuficiente/);
});

test("resource access is scope-controlled", async () => {
  const client = new MCPClient(new MCPRemoteServer(), {
    actorId: "fraud-reader",
    scopes: ["fraud:read"]
  });

  const resource = await client.readResource("resource://policies/unrecognized-transaction");
  assert.equal(resource.success, true);
  assert.match(resource.content ?? "", /fraud suspicion/i);

  await assert.rejects(async () => {
    await client.readResource("resource://policies/duplicate-charge");
  }, /Scope insuficiente/);
});
