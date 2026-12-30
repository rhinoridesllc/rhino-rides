interface HostEvent {
  url: URL;
  req: { headers: Headers };
}

function requestHost(event: HostEvent) {
  return event.req.headers.get("x-forwarded-host") ?? event.req.headers.get("host") ?? event.url.host;
}

/** Production: one 301 from www.rhinoridesllc.com to the same path on the bare domain. */
export default function canonicalHost(event: HostEvent, next: () => unknown) {
  const host = requestHost(event).split(",")[0]?.trim().split(":")[0]?.toLowerCase() ?? "";
  if (host !== "www.rhinoridesllc.com") return next();
  const location = `https://rhinoridesllc.com${event.url.pathname}${event.url.search}`;
  return new Response("Moved Permanently", {
    status: 301,
    headers: {
      location,
      "content-type": "text/plain; charset=utf-8",
    },
  });
}
