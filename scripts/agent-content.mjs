const SITE = "https://rhinoridesllc.com";

export const business = {
  name: "Rhino Rides LLC",
  phone: "757.276.1298",
  phoneTel: "tel:+17572761298",
  email: "rhinoridesllc@gmail.com",
  hours: "Calls every day, 8 am-8 pm. Detailing Saturday & Sunday, 8 am-8 pm.",
  address: "2811 Number 10 Lane, Chesapeake, VA 23323",
  areas: "Chesapeake, Virginia Beach, Norfolk, Portsmouth, Hampton, and portions of North Carolina",
  tagline: "Detailed. Convenient. Professional.",
};

export const packages = [
  { id: "recharge", name: "Rhino Recharge", subtitle: "Exterior Ceramic Coating", prices: { small: 790, medium: 890, large: 1040, xl: 1190 }, bookUrl: "https://clienthub.getjobber.com/hubs/5549bd9a-e17f-46f7-89fb-8c076f23a4da/public/requests/5442767/new" },
  { id: "reset", name: "Rhino Reset", subtitle: "Complete Interior & Exterior", prices: { small: 290, medium: 340, large: 390, xl: 440 }, bookUrl: "https://clienthub.getjobber.com/hubs/5549bd9a-e17f-46f7-89fb-8c076f23a4da/public/requests/5442766/new" },
  { id: "armor", name: "Armor Shine", subtitle: "Exterior-Only", prices: { small: 170, medium: 190, large: 210, xl: 230 }, bookUrl: "https://clienthub.getjobber.com/hubs/5549bd9a-e17f-46f7-89fb-8c076f23a4da/public/requests/5442772/new" },
  { id: "cabin", name: "Cabin Comfort", subtitle: "Interior-Only", prices: { small: 170, medium: 190, large: 210, xl: 230 }, bookUrl: "https://clienthub.getjobber.com/hubs/5549bd9a-e17f-46f7-89fb-8c076f23a4da/public/requests/5442779/new" },
  { id: "refresh", name: "Rhino Refresh", subtitle: "Interior & Exterior Maintenance", prices: { small: 175, medium: 210, large: 240, xl: 275 }, bookUrl: "https://clienthub.getjobber.com/hubs/5549bd9a-e17f-46f7-89fb-8c076f23a4da/public/requests/5443180/new" },
];

const toolDefs = [
  {
    name: "get_business_info",
    description: "Phone, email, hours, and service area for Rhino Rides.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "list_packages",
    description: "List detailing packages and the price for a vehicle size.",
    inputSchema: {
      type: "object",
      properties: { size: { type: "string", enum: ["small", "medium", "large", "xl"] } },
      additionalProperties: false,
    },
  },
  {
    name: "get_booking_link",
    description: "Booking URL for a package id: recharge, reset, armor, cabin, or refresh.",
    inputSchema: {
      type: "object",
      properties: { packageId: { type: "string" } },
      required: ["packageId"],
      additionalProperties: false,
    },
  },
];

export const serverCard = {
  $schema: "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
  name: "Rhino Rides",
  version: "1.0.0",
  endpoint: `${SITE}/mcp`,
  protocolVersion: "2025-06-18",
  serverInfo: { name: "rhino-rides", title: "Rhino Rides", version: "1.0.0" },
  description: "Packages, prices, hours, and booking links for Rhino Rides mobile auto detailing.",
  documentationUrl: `${SITE}/llms.txt`,
  transport: { type: "streamable-http", endpoint: `${SITE}/mcp` },
  capabilities: { tools: { listChanged: false } },
  tools: toolDefs,
};

function pricesLine(pkg) {
  return `Small $${pkg.prices.small}, Medium $${pkg.prices.medium}, Large $${pkg.prices.large}, Extra Large $${pkg.prices.xl}`;
}

export function markdownFor(pathname) {
  const path = pathname.replace(/\/$/, "") || "/";
  const links = `- [Home](${SITE}/): packages and prices
- [About](${SITE}/about): who we are
- [Contact](${SITE}/contact): phone, email, and hours
- [Terms](${SITE}/terms): booking terms`;

  if (path === "/about") {
    return `# About Rhino Rides

${business.tagline}

Rhino Rides LLC is a veteran-owned mobile auto detailing company in Chesapeake, Virginia. We come to the driveway, the work lot, or an apartment. Customers can also drop a car at the garage and get a shuttle both ways.

Service area: ${business.areas}.

${links}
`;
  }
  if (path === "/contact") {
    return `# Contact Rhino Rides

- Phone: [${business.phone}](${business.phoneTel})
- Email: [${business.email}](mailto:${business.email})
- Hours: ${business.hours}
- Address: ${business.address}

${links}
`;
  }
  if (path === "/terms") {
    return `# Terms

- Please remove personal belongings and valuables from the vehicle before we arrive.
- Cancellations need at least 24 hours' notice, or a $25 cancellation fee may apply.
- Payment is due when the service is complete.
- Not happy with the work? Let us know within 48 hours and we'll make it right.
- Rhino Refresh requires a Rhino Reset, Rhino Recharge, or Rhino Refresh within the last 90 days. Pet hair and sand may cost extra.

${links}
`;
  }
  if (path !== "/") return null;

  const packageLines = packages.map((pkg) => `- ${pkg.name} (${pkg.subtitle}): ${pricesLine(pkg)}. Book: ${pkg.bookUrl}`).join("\n");
  return `# Rhino Rides

> Veteran-owned mobile auto detailing and ceramic coating in Chesapeake, VA. ${business.tagline}

- Phone: [${business.phone}](${business.phoneTel})
- Email: [${business.email}](mailto:${business.email})
- Hours: ${business.hours}
- Service area: ${business.areas}

## Packages

${packageLines}

## Pages

${links}
`;
}

function toolResult(name, args) {
  const input = args && typeof args === "object" ? args : {};
  if (name === "get_business_info") return business;
  if (name === "list_packages") {
    const size = ["small", "medium", "large", "xl"].includes(input.size) ? input.size : "small";
    return packages.map((pkg) => ({
      id: pkg.id,
      name: pkg.name,
      subtitle: pkg.subtitle,
      size,
      price: pkg.prices[size],
      bookUrl: pkg.bookUrl,
    }));
  }
  if (name === "get_booking_link") {
    const id = String(input.packageId || "").toLowerCase();
    const match = packages.find((pkg) => pkg.id === id || pkg.name.toLowerCase() === id);
    if (!match) return { error: "Unknown package. Use recharge, reset, armor, cabin, or refresh." };
    return { name: match.name, bookUrl: match.bookUrl };
  }
  return { error: "Unknown tool" };
}

export function mcpResponse(body) {
  let message;
  try {
    message = JSON.parse(body || "{}");
  } catch {
    return { status: 400, body: { jsonrpc: "2.0", error: { code: -32700, message: "Parse error" }, id: null } };
  }
  const id = message.id ?? null;
  if (message.method === "notifications/initialized") return { status: 202, body: null };
  if (message.method === "initialize") {
    return {
      status: 200,
      body: {
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: "2025-06-18",
          capabilities: { tools: { listChanged: false } },
          serverInfo: { name: "rhino-rides", version: "1.0.0" },
        },
      },
    };
  }
  if (message.method === "tools/list") {
    return { status: 200, body: { jsonrpc: "2.0", id, result: { tools: toolDefs } } };
  }
  if (message.method === "tools/call") {
    const name = message.params?.name;
    const result = toolResult(name, message.params?.arguments);
    return {
      status: 200,
      body: {
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: JSON.stringify(result) }], structuredContent: result },
      },
    };
  }
  return { status: 200, body: { jsonrpc: "2.0", id, error: { code: -32601, message: "Method not found" } } };
}

export function wantsMarkdown(acceptHeader) {
  return String(acceptHeader || "").toLowerCase().includes("text/markdown");
}
