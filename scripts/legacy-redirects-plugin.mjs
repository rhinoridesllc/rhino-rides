import { legacyRedirectTarget } from "./legacy-redirects.mjs";

/** Dev and preview: real HTTP 301s before the app handles the request. */
export function legacyRedirectsPlugin() {
  const handler = (req, res, next) => {
    const pathOnly = String(req.url ?? "/").split("?", 1)[0];
    const target = legacyRedirectTarget(pathOnly);
    if (!target) {
      next();
      return;
    }
    res.statusCode = 301;
    res.setHeader("Location", target);
    res.setHeader("content-type", "text/plain; charset=utf-8");
    res.end("Moved Permanently");
  };

  return {
    name: "rhino-legacy-redirects",
    configureServer(server) {
      server.middlewares.use(handler);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler);
    },
  };
}
