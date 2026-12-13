import { markdownFor, mcpResponse, serverCard, wantsMarkdown } from "../../scripts/agent-content.mjs";

interface AgentEvent {
  url: URL;
  req: { method?: string; headers: Headers; text?: () => Promise<string> };
}

/** Production: markdown for agents, plus the MCP card and endpoint. */
export default async function agentRoutes(event: AgentEvent, next: () => unknown) {
  const method = (event.req.method ?? "GET").toUpperCase();
  const path = event.url.pathname;

  if ((method === "GET" || method === "HEAD") && path === "/.well-known/mcp/server-card.json") {
    return new Response(JSON.stringify(serverCard), {
      headers: { "content-type": "application/json; charset=utf-8" },
    });
  }

  if (path === "/mcp" && method === "POST") {
    const raw = typeof event.req.text === "function" ? await event.req.text() : "";
    const result = mcpResponse(raw);
    return new Response(result.body == null ? null : JSON.stringify(result.body), {
      status: result.status,
      headers: { "content-type": "application/json; charset=utf-8" },
    });
  }

  if ((method === "GET" || method === "HEAD") && wantsMarkdown(event.req.headers.get("accept"))) {
    const markdown = markdownFor(path);
    if (markdown) {
      return new Response(method === "HEAD" ? null : markdown, {
        headers: { "content-type": "text/markdown; charset=utf-8" },
      });
    }
  }

  return next();
}
