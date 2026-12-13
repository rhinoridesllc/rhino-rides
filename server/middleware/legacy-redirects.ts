import { legacyRedirectTarget } from "../../scripts/legacy-redirects.mjs";

interface RedirectEvent {
  url: URL;
}

/** Production: real HTTP 301s for the old WordPress URLs. */
export default function legacyRedirects(event: RedirectEvent, next: () => unknown) {
  const target = legacyRedirectTarget(event.url.pathname);
  if (!target) return next();
  return new Response("Moved Permanently", {
    status: 301,
    headers: {
      location: target,
      "content-type": "text/plain; charset=utf-8",
    },
  });
}
