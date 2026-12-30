interface NotFoundEvent {
  url: URL;
}

const PREFIXES = [
  "/author",
  "/category",
  "/tag",
  "/wp-json",
  "/wp-content",
  "/wp-admin",
  "/feed",
  "/why-use-a-grit-guard",
];

function isGoneWordPressPath(pathname: string) {
  const bare = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return PREFIXES.some((prefix) => bare === prefix || bare.startsWith(`${prefix}/`));
}

/** These old WordPress paths stay missing. Answer 404 before a trailing-slash redirect. */
export default function wordpress404(event: NotFoundEvent, next: () => unknown) {
  if (!isGoneWordPressPath(event.url.pathname)) return next();
  return new Response("Not Found", {
    status: 404,
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
