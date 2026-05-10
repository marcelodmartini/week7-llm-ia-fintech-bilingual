import http from "node:http";
import { MCPClient } from "./mcpClient.ts";
import { MCPRemoteServer } from "./mcpServer.ts";

function json(res: http.ServerResponse, status: number, body: unknown) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body, null, 2));
}

async function readBody(req: http.IncomingMessage): Promise<Record<string, unknown>> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(Buffer.from(chunk));
  const raw = Buffer.concat(chunks).toString("utf8") || "{}";
  return JSON.parse(raw);
}

const server = new MCPRemoteServer();
const client = new MCPClient(server, {
  actorId: "assistant_runtime",
  scopes: ["payments:read", "fraud:read", "support:draft", "kyc:read"]
});

const app = http.createServer(async (req, res) => {
  try {
    if (req.method === "GET" && req.url === "/health") {
      return json(res, 200, { ok: true });
    }

    if (req.method === "POST" && req.url === "/tool-search") {
      const body = await readBody(req);
      return json(res, 200, { results: client.searchTools(String(body.query ?? "")) });
    }

    if (req.method === "POST" && req.url === "/resource-search") {
      const body = await readBody(req);
      return json(res, 200, { results: client.searchResources(String(body.query ?? "")) });
    }

    if (req.method === "POST" && req.url === "/invoke-tool") {
      const body = await readBody(req);
      const result = await client.invokeTool(String(body.toolName), (body.arguments as Record<string, unknown>) ?? {});
      return json(res, result.success ? 200 : 400, result);
    }

    if (req.method === "POST" && req.url === "/read-resource") {
      const body = await readBody(req);
      const result = await client.readResource(String(body.uri));
      return json(res, result.success ? 200 : 400, result);
    }

    return json(res, 404, { error: "Not found" });
  } catch (error) {
    return json(res, 500, { error: (error as Error).message });
  }
});

app.listen(3000, () => {
  console.log("MCP Integration v1 server listening on http://localhost:3000");
});
