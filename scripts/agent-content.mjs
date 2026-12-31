const SITE = "https://rhinoridesllc.com";

export const business = {
  name: "Rhino Rides LLC",
  phone: "757.276.1298",
  phoneTel: "tel:+17572761298",
  email: "rhinoridesllc@gmail.com",
  hours: "Calls every day, 8 am-8 pm. Detailing Saturday & Sunday, 8 am-8 pm.",
  address: "2811 Number 10 Lane, Chesapeake, VA 23323",
  areas: "Chesapeake, Virginia Beach, Norfolk, Portsmouth, Hampton, Suffolk, and portions of North Carolina",
  tagline: "Detailed. Convenient. Professional.",
};

export const packages = [
  { id: "recharge", name: "Rhino Recharge", subtitle: "Exterior Ceramic Coating", prices: { small: 790, medium: 890, large: 1040, xl: 1190 }, bookUrl: "https://clienthub.getjobber.com/hubs/5549bd9a-e17f-46f7-89fb-8c076f23a4da/public/requests/5442767/new" },
  { id: "reset", name: "Rhino Reset", subtitle: "Complete Interior & Exterior", prices: { small: 290, medium: 340, large: 390, xl: 440 }, bookUrl: "https://clienthub.getjobber.com/hubs/5549bd9a-e17f-46f7-89fb-8c076f23a4da/public/requests/5442766/new" },
  { id: "armor", name: "Armor Shine", subtitle: "Exterior-Only", prices: { small: 170, medium: 190, large: 210, xl: 230 }, bookUrl: "https://clienthub.getjobber.com/hubs/5549bd9a-e17f-46f7-89fb-8c076f23a4da/public/requests/5442772/new" },
  { id: "cabin", name: "Cabin Comfort", subtitle: "Interior-Only", prices: { small: 170, medium: 190, large: 210, xl: 230 }, bookUrl: "https://clienthub.getjobber.com/hubs/5549bd9a-e17f-46f7-89fb-8c076f23a4da/public/requests/5442779/new" },
  { id: "refresh", name: "Rhino Refresh", subtitle: "Interior & Exterior Maintenance", prices: { small: 150, medium: 165, large: 185, xl: 200 }, bookUrl: "https://clienthub.getjobber.com/hubs/5549bd9a-e17f-46f7-89fb-8c076f23a4da/public/requests/5443180/new" },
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

/** @param {{ prices: { small: number, medium: number, large: number, xl: number } }} pkg */
function pricesLine(pkg) {
  return `Small $${pkg.prices.small}, Medium $${pkg.prices.medium}, Large $${pkg.prices.large}, Extra Large $${pkg.prices.xl}`;
}

/** @param {string} pathname */
export function markdownFor(pathname) {
  const path = pathname.replace(/\/$/, "") || "/";
  const links = `- [Home](${SITE}/): packages and prices
- [About](${SITE}/about): who we are
- [Contact](${SITE}/contact): phone, email, and hours
- [Terms](${SITE}/terms): terms of service
- [Policies](${SITE}/policies): all policies
- [Booking & Cancellation Policy](${SITE}/policies/booking-cancellation)
- [Service & Satisfaction Policy](${SITE}/policies/service-satisfaction)
- [Ceramic Coating Warranty & Aftercare](${SITE}/policies/ceramic-coating)
- [Privacy Policy](${SITE}/policies/privacy)`;

  if (path === "/about") {
    return `# About Rhino Rides

${business.tagline}

Rhino Rides LLC is a veteran-owned mobile auto detailing company in Chesapeake, Virginia. We come to the driveway, the work lot, or an apartment. Customers can also drop a car at our garage in Chesapeake and get a shuttle both ways.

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
    return `# Terms of Service

*Last updated: December 28, 2026*

These Terms of Service apply when you book or receive services from Rhino Rides LLC ("Rhino Rides," "we," "us"). By booking with us, online, by phone, or by message, you agree to these terms and to the policies linked below. Please read them before your appointment.

## 1. Who we are

Rhino Rides LLC is a veteran-owned mobile auto detailing and ceramic coating business based in Chesapeake, Virginia. We serve Chesapeake, Virginia Beach, Norfolk, Portsmouth, Hampton, Suffolk, and portions of North Carolina. We come to your driveway, work lot, or apartment lot. You can also drop your vehicle off at our garage in Chesapeake.

## 2. Our policies

These policies are part of these terms:

- [Booking & Cancellation Policy](${SITE}/policies/booking-cancellation): booking, pricing and upcharges, payment, cancellations, rescheduling, no-shows, weather, drop-off and shuttle service, discounts, and Rhino Refresh eligibility.
- [Service & Satisfaction Policy](${SITE}/policies/service-satisfaction): preparing your vehicle, personal belongings, inspection and pre-existing damage, our satisfaction promise, and photos.
- [Ceramic Coating Warranty & Aftercare](${SITE}/policies/ceramic-coating): what a ceramic coating does and does not do, and how to care for it.
- [Privacy Policy](${SITE}/policies/privacy): what information we collect, how we use it, and how to opt out of texts and emails.

## 3. Booking and services

Booking requests are made through our online request forms, by phone, or by email. A request is not confirmed until we confirm it with you. We confirm your vehicle size, package, and any add-ons before we start. If you are between sizes, we confirm the closest size before we start.

## 4. Payment

Payment is due when the service is complete. We accept credit and debit cards, cash, Zelle, Venmo, Cash App, and checks. A 25% non-refundable deposit is required to reserve ceramic coating appointments. The balance is due when the service is complete. No deposit is required for other services.

## 5. Cancellations

Cancellations need at least 24 hours' notice, or a $25 cancellation fee may apply. You can reschedule a ceramic coating appointment with at least 24 hours' notice, and your deposit carries over to the new date. Reschedule requests made with less than 24 hours' notice are handled case by case. If you cancel a ceramic coating appointment, the 25% deposit is not refunded. See the Booking & Cancellation Policy for rescheduling, no-shows, and weather.

## 6. Satisfaction

Not happy with the work? Let us know within 48 hours and we'll make it right. See the Service & Satisfaction Policy for details.

## 7. Personal belongings

Please remove personal belongings and valuables from the vehicle before we arrive. We are not responsible for loss of or damage to belongings left in the vehicle.

## 8. Limitation of liability

We take care with every vehicle. Our responsibility for any claim related to our services is limited to redoing the affected service or the amount paid for it. We are not responsible for pre-existing damage or wear, or for damage caused by conditions that were not visible or were not disclosed to us before we started. Nothing in these terms limits any right you have that cannot be limited under Virginia law.

## 9. Changes to these terms

We may update these terms and our policies from time to time. The version posted on this website at the time of your appointment applies to that appointment.

## 10. Governing law

These terms are governed by the laws of the Commonwealth of Virginia.

## 11. Contact

Rhino Rides LLC
2811 Number 10 Lane, Chesapeake, VA 23323
Phone: 757.276.1298
Email: rhinoridesllc@gmail.com

Detailed. Convenient. Professional.

${links}
`;
  }
  if (path === "/policies") {
    return `# Policies

*Last updated: December 29, 2026*

Detailed. Convenient. Professional. Here is how we handle bookings, your vehicle, and your information. These policies are part of our [Terms of Service](${SITE}/terms).

## Booking & Cancellation Policy

Booking, pricing and upcharges, payment, cancellations, rescheduling, no-shows, weather, drop-off at our garage in Chesapeake, shuttle service, discounts, and Rhino Refresh eligibility.
[Read the Booking & Cancellation Policy](${SITE}/policies/booking-cancellation)

## Service & Satisfaction Policy

Preparing your vehicle for mobile service, personal belongings, inspection and pre-existing damage, our 48-hour satisfaction promise, and photos of our work.
[Read the Service & Satisfaction Policy](${SITE}/policies/service-satisfaction)

## Ceramic Coating Warranty & Aftercare

What ceramic coating protects against, what it does not, and how to keep it performing.
[Read the Ceramic Coating Warranty & Aftercare](${SITE}/policies/ceramic-coating)

## Privacy Policy

What information we collect, how we use it, who helps us provide our services, and how to opt out of texts and emails.
[Read the Privacy Policy](${SITE}/policies/privacy)

## Ceramic Coating Deposit

Rhino Recharge, our exterior ceramic coating, requires a 25% non-refundable deposit to reserve your appointment. Once your appointment is booked, Rhino Rides will send you an invoice for the deposit before we perform the service. The balance is due when the work is done. No deposit is required for other services.

You can reschedule a Rhino Recharge ceramic coating appointment with at least 24 hours' notice, and your deposit carries over to the new date. Changes made with less than 24 hours' notice are handled case by case. If you cancel a Rhino Recharge ceramic coating appointment, the 25% deposit is forfeited.

[Read the Booking & Cancellation Policy](${SITE}/policies/booking-cancellation)

## Questions?

Call or text 757.276.1298 or email rhinoridesllc@gmail.com. We take calls every day, 8 am to 8 pm.

${links}
`;
  }
  if (path === "/policies/booking-cancellation") {
    return `# Booking & Cancellation Policy

*Last updated: December 28, 2026*

## Booking

- You can request an appointment through the booking forms on our website, by phone, or by email. We confirm every request with you before it is scheduled.
- Please send the service address when you book. We serve Chesapeake, Virginia Beach, Norfolk, Portsmouth, Hampton, Suffolk, and portions of North Carolina, and we will confirm we can reach you.
- Please tell us when you book about anything that takes extra time, such as heavy sand, pet hair, stains, or odors, so the time on the schedule is honest.
- We take calls every day, 8 am to 8 pm. Detailing appointments are currently on Saturdays and Sundays, 8 am to 8 pm.

## Pricing and upcharges

- Prices are based on your package and vehicle size. Small is a sedan or coupe. Medium covers most two-row crossovers and smaller trucks. Large is a three-row SUV, full-size truck, or minivan. Extra large is a big van or heavy truck. If you are between sizes, pick the closest one. We confirm before we start.
- A heavy load of sand or pet hair takes longer and may add a charge. Stains, odors, excess trash, or other conditions beyond a normal detail may also add a charge or call for a different package. We will tell you before we do any extra work.

## Payment

- Payment is due when the service is complete.
- We accept credit and debit cards, cash, Zelle, Venmo, Cash App, and checks.
- A 25% non-refundable deposit is required to reserve ceramic coating appointments. The balance is due when the service is complete. No deposit is required for other services.

## Cancellations and rescheduling

- Cancellations need at least 24 hours' notice, or a $25 cancellation fee may apply.
- You can reschedule a ceramic coating appointment with at least 24 hours' notice, and your deposit carries over to the new date. Reschedule requests made with less than 24 hours' notice are handled case by case. If you cancel a ceramic coating appointment, the 25% deposit is not refunded.
- To reschedule, please give us at least 24 hours' notice. Rescheduling with enough notice has no fee.
- To cancel or reschedule, call or text 757.276.1298 or email rhinoridesllc@gmail.com.

## No-shows and access

- If we arrive and cannot reach the vehicle or get the keys, and we cannot reach you within 15 minutes, the appointment may be treated as a cancellation without notice, and the $25 cancellation fee may apply.
- Please leave the vehicle where we can work safely around it, with room to open the doors and walk around it.

## Late arrival

- We work to arrive on time. If we are running late, we will call or text you. If you are running late, please let us know as soon as you can so we can adjust the schedule.

## Weather

- Exterior work needs a decent day. If the morning looks wrong for the job, we will call and move it.
- Or drop the vehicle off at our garage in Chesapeake. We can shuttle you both ways, and the work does not have to wait on the sky.
- Weather rescheduling has no cancellation fee.

## Drop-off and shuttle service

- You can drop your vehicle off at our garage in Chesapeake, rain or shine.
- We offer shuttle service both ways. Let us know when you book if you would like a ride.
- Please pick up your vehicle at the agreed pickup time.

## Keys and vehicle access

- You do not have to wait around. Leave the vehicle where we can work and a way for us to get the keys.

## Discounts

- Active duty military and veterans receive a discount. Mention it when you book. Military ID is verified at service.
- Recurring clients enjoy a discounted rate.
- Discounts cannot be combined unless we say so.

## Rhino Refresh eligibility

Rhino Refresh is our interior and exterior maintenance detail, back by popular demand, for vehicles that are already in good shape. We recommend it every 60–90 days to keep your vehicle fresh between full details.

- Rhino Refresh is available for vehicles serviced with a Rhino Reset, Rhino Recharge, or Rhino Refresh within the last 90 days, or newer vehicles in maintained condition.
- If it has been longer, please book a Rhino Reset.
- Steam cleaning and leather conditioning are available as add-ons or included in Rhino Reset.
- Pet hair and sand may incur an additional charge.

## Questions

Call or text 757.276.1298 or email rhinoridesllc@gmail.com.

[Back to all policies](${SITE}/policies) · [Terms of Service](${SITE}/terms)

${links}
`;
  }
  if (path === "/policies/service-satisfaction") {
    return `# Service & Satisfaction Policy

*Last updated: December 24, 2026*

## Preparing your vehicle

- Please remove personal belongings and valuables from the vehicle before we arrive. This includes items in the trunk, glove box, center console, and door pockets, and child car seats if you would like the seats underneath cleaned.
- Please tell us about anything we should know before we start, such as alarms, aftermarket electronics, loose or damaged trim, fresh paint, or a vehicle that should not be moved.

## Personal belongings

We are not responsible for loss of or damage to personal belongings or valuables left in the vehicle.

## Mobile service: space, water, and restroom access

- Please leave the vehicle where we can work safely around it, such as a driveway, work lot, or apartment lot.
- For mobile service, we need access to an outdoor water spigot and a restroom. We can bring our own water if notified in advance.
- If the location does not allow us to work safely, we may need to move the vehicle, reschedule, or suggest drop-off at our garage in Chesapeake.

## Inspection and pre-existing damage

- We look over the vehicle before we start. If we see existing damage, such as scratches, dents, chips, cracked trim, or worn or torn upholstery, we may point it out or photograph it and let you know.
- Detailing and paint correction improve appearance, but they cannot repair damage that is already there. Some stains, scratches, or odors may not come out completely. We will tell you if we expect that.
- Please tell us about any existing damage or concerns when you book or before we start.

## Vehicle condition and safety

- If a vehicle has conditions that are unsafe or unsanitary, such as mold, bodily fluids, pests, or hazardous materials, we may decline the service or recommend a different service. We will discuss this with you before any work begins.

## Satisfaction promise

Not happy with the work? Let us know within 48 hours and we'll make it right.

- Contact us within 48 hours of your service by calling or texting 757.276.1298 or emailing rhinoridesllc@gmail.com. Photos of the area of concern help us understand the issue.
- We will inspect the area and, if the concern is with our work, return to correct it at no charge.
- Please give us the chance to make it right before having the vehicle cleaned or detailed elsewhere.
- Our satisfaction promise covers the quality of our work. It does not cover normal wear, new dirt or debris after the service, or issues caused by not following aftercare instructions.
- If we can't resolve the concern, we'll work out a fair solution with you.

## Photos of our work

- We may take before-and-after photos of your vehicle to document our work and to share on our website and social media.
- We will not post your license plate, address, or personal information.
- If you would rather we not photograph your vehicle or share photos of it, just tell us. We will respect your choice.

## Questions

Call or text 757.276.1298 or email rhinoridesllc@gmail.com.

[Back to all policies](${SITE}/policies) · [Terms of Service](${SITE}/terms)

${links}
`;
  }
  if (path === "/policies/ceramic-coating") {
    return `# Ceramic Coating Warranty & Aftercare

*Last updated: December 24, 2026*

## About our ceramic coatings

Rhino Recharge is our exterior ceramic coating. It is a hard layer on the paint, not a spray wax from a tunnel wash. It is a 3-year ceramic coating, with a 7-year upgrade. Around Hampton Roads it earns its keep against salt, UV, and the yellow dust that sticks every April.

A ceramic coating:

- Shields against dirt, bird droppings, tree sap, acid rain, and UV rays.
- Helps water bead and roll off, taking dirt with it for easier cleaning.
- Enhances paint's reflective properties for a deep, glossy shine.
- Adds a hard layer that resists minor scratches and swirl marks.
- Withstands exposure to harsh chemicals and solvents.
- Helps prevent paint oxidation and fading.

## What ceramic coating does not do

It is not a force field. The car still needs a wash. Ceramic coating does not make paint scratch-proof, chip-proof, or damage-proof, and it does not repair existing scratches, chips, or paint defects. Paint correction, when needed, is assessed in person.

## Warranty

- Our ceramic coating warranty matches the rated durability of the coating package you choose, which is 3 to 7 years depending on the package. Following the aftercare instructions below is expected.
- The warranty does not cover damage from accidents, rock chips, brush or automatic car washes, abrasive products, or neglect.
- To ask about your coating, call or text 757.276.1298 or email rhinoridesllc@gmail.com.

## Aftercare

- Keep the coating dry for the first 24–48 hours after application. We will tell you the exact time when we hand back your vehicle.
- Wait 7 days before the first wash.
- Wash by hand with a pH-neutral car soap and clean microfiber towels. Avoid automatic brush car washes.
- Rinse off bird droppings, bug splatter, tree sap, and salt as soon as you can.
- Avoid abrasive polishes, rubbing compounds, and harsh chemicals on coated surfaces.
- A Rhino Refresh is a good way to keep a coated vehicle maintained. It includes a silica top-up for ceramic-coated vehicles, and we recommend it every 60–90 days.

## Questions

Call or text 757.276.1298 or email rhinoridesllc@gmail.com.

[Back to all policies](${SITE}/policies) · [Terms of Service](${SITE}/terms)

${links}
`;
  }
  if (path === "/policies/privacy") {
    return `# Privacy Policy

*Last updated: December 28, 2026*

Rhino Rides LLC ("Rhino Rides," "we," "us") respects your privacy. This policy explains what information we collect, how we use it, and the choices you have.

## Information we collect

When you request a booking, contact us, or become a client, we may collect:

- Your name, phone number, email address, and service address.
- Details about your vehicle, such as year, make, model, size, and condition.
- Your appointment details, service history, quotes, invoices, and payment status.
- Messages you send us by phone, text, email, or through our website contact form.

When you visit our website, we may also collect usage information, such as pages visited, buttons clicked, device or browser type, and how you arrived at the site.

We do not store full payment card numbers ourselves. Online payments are processed by our scheduling and payment provider.

## How we use it

- To schedule, confirm, and provide your service, including drop-off and shuttle service.
- To send appointment confirmations, reminders, invoices, and receipts.
- To follow up after your service and to send Rhino Refresh maintenance reminders.
- To send occasional updates or offers, only where you have agreed to receive them.
- To respond to your questions and keep records for our business.
- To understand how the website is used and to improve booking and contact.

## Who we share it with

We do not sell your personal information. We share it only with service providers that help us run our business, such as our scheduling, invoicing, and payment platform (Jobber and its payment processor) and our website analytics providers (Google Analytics and Microsoft Clarity), and only as needed to provide or improve our services, or when required by law.

## Text messages (SMS)

- If you give us your mobile number, we may text you about your appointments, such as confirmations, reminders, schedule changes, and weather updates.
- By providing your phone number, you agree to receive text messages from Rhino Rides LLC about your appointments. Message and data rates may apply. Message frequency varies. Reply STOP to opt out and HELP for help.
- You can opt out of text messages at any time by replying STOP, or by calling or emailing us.

## Email

You can unsubscribe from marketing emails at any time using the unsubscribe link in the email or by contacting us. We may still send you messages about your appointments and invoices.

## Photos

We may take photos of your vehicle to document our work. See our [Service & Satisfaction Policy](${SITE}/policies/service-satisfaction) for how we handle photos.

## Cookies and website analytics

Our website uses Google Analytics and Microsoft Clarity to understand how people use the site, such as which pages are visited and which booking or contact buttons are clicked. These services may set cookies or use similar browser storage. We also keep campaign and referring-page details in your browser for the current visit so we can see how people found us.

We do not use advertising cookies to sell your information or to show ads on other websites.

You can block or delete cookies in your browser settings. The site still works if you do.

## Keeping your information safe

We use reasonable measures to protect your information and keep it only as long as needed for our services, our records, and legal requirements.

## Your choices

To see, correct, or ask us to delete the personal information we have about you, contact us. We will respond as required by applicable law.

## Children

Our services are for adults. We do not knowingly collect personal information from children.

## Changes to this policy

We may update this policy from time to time. The "Last updated" date above shows when it last changed.

## Contact

Rhino Rides LLC
2811 Number 10 Lane, Chesapeake, VA 23323
Phone: 757.276.1298
Email: rhinoridesllc@gmail.com

[Back to all policies](${SITE}/policies) · [Terms of Service](${SITE}/terms)

${links}
`;
  }
  if (path !== "/") return null;

  const packageLines = packages
    .map((pkg) => {
      const details =
        pkg.id === "refresh"
          ? " Recommended every 60–90 days. 90-day eligibility window. Interior wet dust of hard surfaces; no steam cleaning or leather conditioning included."
          : "";
      return `- ${pkg.name} (${pkg.subtitle}): ${pricesLine(pkg)}.${details} Book: ${pkg.bookUrl}`;
    })
    .join("\n");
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

/**
 * @param {string} name
 * @param {unknown} args
 */
function toolResult(name, args) {
  const input = args && typeof args === "object" ? /** @type {{ size?: string, packageId?: string }} */ (args) : {};
  if (name === "get_business_info") return business;
  if (name === "list_packages") {
    const size = ["small", "medium", "large", "xl"].includes(input.size ?? "") ? /** @type {"small" | "medium" | "large" | "xl"} */ (input.size) : "small";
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

/** @param {string} body */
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

/** @param {string | null} acceptHeader */
export function wantsMarkdown(acceptHeader) {
  return String(acceptHeader || "").toLowerCase().includes("text/markdown");
}
