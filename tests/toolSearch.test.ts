import test from "node:test";
import assert from "node:assert/strict";
import { ToolSearchEngine, ResourceSearchEngine } from "../src/toolSearch.ts";
import { resourceCatalog, toolCatalog } from "../src/toolCatalog.ts";

test("fraud query ranks fraud tool and resource", () => {
  const toolSearch = new ToolSearchEngine(toolCatalog);
  const resourceSearch = new ResourceSearchEngine(resourceCatalog);

  const tools = toolSearch.search("No reconozco una compra internacional y no aprobé el SMS", 3);
  const resources = resourceSearch.search("No reconozco una compra internacional y no aprobé el SMS", 3);

  assert.equal(tools[0]?.name, "get_customer_risk_flags");
  assert.equal(resources[0]?.uri, "resource://policies/unrecognized-transaction");
});
