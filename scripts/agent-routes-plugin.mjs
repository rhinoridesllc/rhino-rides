import { markdownFor, mcpResponse, serverCard, wantsMarkdown } from "./agent-content.mjs";

function send(res, status, contentType, body) {
  res.statusCode = status;
  res.setHeader("content-type", contentType);
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

/** Dev and preview: markdown negotiation and the MCP endpoint. */
export function agentRoutesPlugin() {
  const handler = async (req, res, next) => {
    const pathOnly = String(req.url ?? "/").split("?", 1)[0];
    const method = String(req.method ?? "GET").toUpperCase();

    if ((method === "GET" || method === "HEAD") && pathOnly === "/.well-known/mcp/server-card.json") {
      send(res, 200, "application/json; charset=utf-8", JSON.stringify(serverCard));
      return;
    }

    if (pathOnly === "/mcp" && method === "POST") {
      const raw = await readBody(req);
      const result = mcpResponse(raw);
      send(
        res,
        result.status,
        "application/json; charset=utf-8",
        result.body == null ? "" : JSON.stringify(result.body),
      );
      return;
    }

    if ((method === "GET" || method === "HEAD") && wantsMarkdown(req.headers.accept)) {
      const markdown = markdownFor(pathOnly);
      if (markdown) {
        send(res, 200, "text/markdown; charset=utf-8", method === "HEAD" ? "" : markdown);
        return;
      }
    }

    next();
  };

  return {
    name: "rhino-agent-routes",
    configureServer(server) {
      server.middlewares.use(handler);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler);
    },
  };
}
