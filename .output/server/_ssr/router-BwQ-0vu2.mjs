import { i as __toESM } from "../_runtime.mjs";
import { _ as lazyRouteComponent, b as useRouter, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, p as useRouterState, qt as require_react, v as createFileRoute, x as require_jsx_runtime, y as createRootRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as X, o as Phone, r as TriangleAlert, s as MessageCircle } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
// node_modules/.nitro/vite/services/ssr/assets/legal-pages-DLsnlIJp.js
var LEGAL_PAGES = {
	terms: {
		id: "terms",
		path: "/terms",
		eyebrow: "Legal",
		title: "Terms of Service",
		description: "Terms of service for Rhino Rides mobile detailing in Chesapeake, VA, including booking, payment, cancellations, and satisfaction.",
		source: `# Terms of Service

*Last updated: December 28, 2026*

These Terms of Service apply when you book or receive services from Rhino Rides LLC ("Rhino Rides," "we," "us"). By booking with us, online, by phone, or by message, you agree to these terms and to the policies linked below. Please read them before your appointment.

## 1. Who we are

Rhino Rides LLC is a veteran-owned mobile auto detailing and ceramic coating business based in Chesapeake, Virginia. We serve Chesapeake, Virginia Beach, Norfolk, Portsmouth, Hampton, Suffolk, and portions of North Carolina. We come to your driveway, work lot, or apartment lot. You can also drop your vehicle off at our garage in Chesapeake.

## 2. Our policies

These policies are part of these terms:

- <a href="/policies/booking-cancellation">Booking & Cancellation Policy</a>: booking, pricing and upcharges, payment, cancellations, rescheduling, no-shows, weather, drop-off and shuttle service, discounts, and Rhino Refresh eligibility.
- <a href="/policies/service-satisfaction">Service & Satisfaction Policy</a>: preparing your vehicle, personal belongings, inspection and pre-existing damage, our satisfaction promise, and photos.
- <a href="/policies/ceramic-coating">Ceramic Coating Warranty & Aftercare</a>: what a ceramic coating does and does not do, and how to care for it.
- <a href="/policies/privacy">Privacy Policy</a>: what information we collect, how we use it, and how to opt out of texts and emails.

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

Detailed. Convenient. Professional.`
	},
	policies: {
		id: "policies",
		path: "/policies",
		eyebrow: "Legal",
		title: "Policies",
		description: "Booking, satisfaction, ceramic coating, and privacy policies for Rhino Rides mobile detailing in Chesapeake, VA.",
		source: `# Policies

*Last updated: December 29, 2026*

Detailed. Convenient. Professional. Here is how we handle bookings, your vehicle, and your information. These policies are part of our <a href="/terms">Terms of Service</a>.

## Booking & Cancellation Policy

Booking, pricing and upcharges, payment, cancellations, rescheduling, no-shows, weather, drop-off at our garage in Chesapeake, shuttle service, discounts, and Rhino Refresh eligibility.
<a href="/policies/booking-cancellation">Read the Booking & Cancellation Policy</a>

## Service & Satisfaction Policy

Preparing your vehicle for mobile service, personal belongings, inspection and pre-existing damage, our 48-hour satisfaction promise, and photos of our work.
<a href="/policies/service-satisfaction">Read the Service & Satisfaction Policy</a>

## Ceramic Coating Warranty & Aftercare

What ceramic coating protects against, what it does not, and how to keep it performing.
<a href="/policies/ceramic-coating">Read the Ceramic Coating Warranty & Aftercare</a>

## Privacy Policy

What information we collect, how we use it, who helps us provide our services, and how to opt out of texts and emails.
<a href="/policies/privacy">Read the Privacy Policy</a>

## Ceramic Coating Deposit

Rhino Recharge, our exterior ceramic coating, requires a 25% non-refundable deposit to reserve your appointment. Once your appointment is booked, Rhino Rides will send you an invoice for the deposit before we perform the service. The balance is due when the work is done. No deposit is required for other services.

You can reschedule a Rhino Recharge ceramic coating appointment with at least 24 hours' notice, and your deposit carries over to the new date. Changes made with less than 24 hours' notice are handled case by case. If you cancel a Rhino Recharge ceramic coating appointment, the 25% deposit is forfeited.

<a href="/policies/booking-cancellation">Read the Booking & Cancellation Policy</a>

## Questions?

Call or text 757.276.1298 or email rhinoridesllc@gmail.com. We take calls every day, 8 am to 8 pm.`
	},
	"booking-cancellation": {
		id: "booking-cancellation",
		path: "/policies/booking-cancellation",
		eyebrow: "Legal",
		title: "Booking & Cancellation Policy",
		description: "Booking, pricing, payment, cancellation, weather, drop-off, and Rhino Refresh eligibility for Rhino Rides.",
		source: `# Booking & Cancellation Policy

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

<a href="/policies">Back to all policies</a> · <a href="/terms">Terms of Service</a>`
	},
	"service-satisfaction": {
		id: "service-satisfaction",
		path: "/policies/service-satisfaction",
		eyebrow: "Legal",
		title: "Service & Satisfaction Policy",
		description: "How Rhino Rides prepares, inspects, and stands behind mobile detailing work, including the 48-hour satisfaction promise.",
		source: `# Service & Satisfaction Policy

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

<a href="/policies">Back to all policies</a> · <a href="/terms">Terms of Service</a>`
	},
	"ceramic-coating": {
		id: "ceramic-coating",
		path: "/policies/ceramic-coating",
		eyebrow: "Legal",
		title: "Ceramic Coating Warranty & Aftercare",
		description: "What Rhino Rides ceramic coating covers, what it does not, warranty length, and aftercare for coated vehicles.",
		source: `# Ceramic Coating Warranty & Aftercare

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

<a href="/policies">Back to all policies</a> · <a href="/terms">Terms of Service</a>`
	},
	privacy: {
		id: "privacy",
		path: "/policies/privacy",
		eyebrow: "Legal",
		title: "Privacy Policy",
		description: "How Rhino Rides collects, uses, and protects client information, including texts, emails, photos, and website analytics.",
		source: `# Privacy Policy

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

We may take photos of your vehicle to document our work. See our <a href="/policies/service-satisfaction">Service & Satisfaction Policy</a> for how we handle photos.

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

<a href="/policies">Back to all policies</a> · <a href="/terms">Terms of Service</a>`
	}
};
function parseLegalSource(source) {
	const lines = source.replace(/\r\n/g, "\n").split("\n");
	let title = "";
	const blocks = [];
	let list = null;
	const flushList = () => {
		if (list?.length) blocks.push({
			type: "ul",
			items: list
		});
		list = null;
	};
	for (const raw of lines) {
		const line = raw.trimEnd();
		if (!line.trim()) {
			flushList();
			continue;
		}
		if (line.startsWith("# ")) {
			title = line.slice(2).trim();
			continue;
		}
		if (line.startsWith("## ")) {
			flushList();
			blocks.push({
				type: "h2",
				text: line.slice(3).trim()
			});
			continue;
		}
		if (line.startsWith("*") && line.endsWith("*") && line.length > 2) {
			flushList();
			blocks.push({
				type: "updated",
				text: line.slice(1, -1).trim()
			});
			continue;
		}
		if (line.startsWith("- ")) {
			if (!list) list = [];
			list.push(line.slice(2));
			continue;
		}
		flushList();
		blocks.push({
			type: "p",
			text: line.trim()
		});
	}
	flushList();
	return {
		title,
		blocks
	};
}
// node_modules/.nitro/vite/services/ssr/assets/router-BwQ-0vu2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
function NotFoundPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Not Found" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			href: "/",
			className: "font-semibold underline",
			children: "Back to the homepage"
		})]
	});
}
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var PHONE_DISPLAY = "757.276.1298";
var PHONE_TEL = "tel:+17572761298";
var EMAIL = "rhinoridesllc@gmail.com";
var EMAIL_MAILTO = "mailto:rhinoridesllc@gmail.com";
var HOURS_LINE = "Calls every day, 8 am-8 pm. Detailing Saturday & Sunday, 8 am-8 pm.";
var GOOGLE_REVIEWS = "https://www.google.com/maps/place/Rhino+Rides+Mobile+Auto+Detailing+and+Ceramic+Coating/@36.6959773,-76.3561943,17z/data=!4m6!3m5!1s0x60f6a362fa6c547b:0xec64e1c745ee041!8m2!3d36.695973!4d-76.3540056!16s%2Fg%2F11py_gsjkn?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D";
var SOCIALS = [
	{
		label: "Facebook",
		href: "https://www.facebook.com/TheRhinoRides"
	},
	{
		label: "Instagram",
		href: "https://www.instagram.com/rhinoridesllc/"
	},
	{
		label: "YouTube",
		href: "https://www.youtube.com/@RhinoRides"
	},
	{
		label: "Google",
		href: GOOGLE_REVIEWS
	},
	{
		label: "Yelp",
		href: "https://www.yelp.com/biz/rhino-rides-chesapeake"
	}
];
var ADDRESS = {
	street: "2811 Number 10 Lane",
	city: "Chesapeake",
	region: "VA",
	postal: "23323"
};
var WORK = [
	{
		src: "/media/work/toyota.webp",
		alt: "Gray Toyota Highlander",
		label: "Exterior"
	},
	{
		src: "/media/work/ram-blue.webp",
		alt: "Blue Ram",
		label: "Exterior"
	},
	{
		src: "/media/work/ram-red.webp",
		alt: "Red Ram 1500",
		label: "Exterior"
	},
	{
		src: "/media/work/f150.webp",
		alt: "Black Ford F-150",
		label: "Exterior"
	},
	{
		src: "/media/work/silverado.webp",
		alt: "Black Chevrolet Silverado",
		label: "Exterior"
	},
	{
		src: "/media/work/urus.webp",
		alt: "Blue Lamborghini Urus",
		label: "Exterior"
	},
	{
		src: "/media/work/volvo.webp",
		alt: "Finished Volvo",
		label: "Exterior"
	},
	{
		src: "/media/work/acura.webp",
		alt: "Gray Acura",
		label: "Exterior"
	},
	{
		src: "/media/work/ram-white.webp",
		alt: "White Ram 1500",
		label: "Exterior"
	},
	{
		src: "/media/work/corvette-silver.webp",
		alt: "Silver Corvette",
		label: "Exterior"
	},
	{
		src: "/media/work/corvette-black.webp",
		alt: "Black Corvette",
		label: "Exterior"
	},
	{
		src: "/media/work/lucid.webp",
		alt: "Silver Lucid",
		label: "Exterior"
	},
	{
		src: "/media/work/toyota-interior.webp",
		alt: "Cleaned Toyota interior",
		label: "Interior"
	},
	{
		src: "/media/work/explorer-interior.webp",
		alt: "Cleaned Ford interior",
		label: "Interior"
	},
	{
		src: "/media/work/ford-interior.webp",
		alt: "Ford truck interior",
		label: "Interior"
	},
	{
		src: "/media/work/subaru-front.webp",
		alt: "Subaru front interior",
		label: "Interior"
	},
	{
		src: "/media/work/subaru-rear.webp",
		alt: "Subaru rear interior",
		label: "Interior"
	}
];
var AREAS = [
	{
		name: "Chesapeake",
		image: "/media/areas/chesapeake.jpg"
	},
	{
		name: "Virginia Beach",
		image: "/media/areas/virginia-beach.webp"
	},
	{
		name: "Norfolk",
		image: "/media/areas/norfolk.jpeg"
	},
	{
		name: "Portsmouth",
		image: "/media/areas/portsmouth.jpeg"
	},
	{
		name: "Hampton",
		image: "/media/areas/hampton.jpeg"
	},
	{
		name: "Portions of North Carolina",
		image: "/media/areas/north-carolina.jpeg"
	}
];
var REVIEWS = [
	{
		name: "Amberlea",
		quote: "Rhino Rides is simply the best! They left my car looking better than when I bought it. Wonderful family!"
	},
	{
		name: "Chris Carlough",
		quote: "Curtis did a fantastic job and was able to remove the oxidation, tree sap, and stains on a white SUV to make her shine again. We'll definitely use Rhino Ride again."
	},
	{
		name: "Seth Moulton",
		quote: "Absolutely phenomenal service, and a great person. Took the time too come help us out with a niche issue with a seat that wasn't even in it vehicle, and was beyond exceptional. Will absolutely be my first call for any auto detailing needs."
	},
	{
		name: "Jerell Willie",
		quote: "Phenomenal experience complimented by signature service."
	},
	{
		name: "Ricardo Francois",
		quote: "This company is it! I have tried others but I think I finally found my detailing crew. Thanks guys!!"
	},
	{
		name: "Rebecca Currall",
		quote: "Rhino Rides does top notch work. Our mini van looks better than did when it can from the dealer. He is a real professional!"
	},
	{
		name: "Xavier Gotay",
		quote: "I can’t recommend RhinoRides enough! I first noticed Curtis driving the big red Tesla Cybertruck, and I’m glad I reached out. Curtis and his team are true professionals who are passionate about what they do, and it shows in the quality of their work."
	},
	{
		name: "Curtis Evans",
		quote: "Great service, very professional. I will definitely be using them again."
	}
];
var FAQS = [
	{
		q: "Where do you come to the car?",
		a: "Chesapeake, Virginia Beach, Norfolk, Portsmouth, Hampton, Suffolk, and portions of North Carolina. Home, work, or an apartment lot. Send the address when you book and we will confirm we can reach it."
	},
	{
		q: "How do I pick a vehicle size?",
		a: "Small is a sedan or coupe. Medium covers most two-row crossovers and smaller trucks. Large is a three-row SUV, full-size truck, or minivan. Extra large is a big van or heavy truck. Between sizes? Pick the closest one. We confirm before we start."
	},
	{
		q: "What does it cost?",
		a: "Armor Shine and Cabin Comfort start at $170. Rhino Reset, the full interior and exterior, starts at $290. Rhino Recharge ceramic coating starts at $790. The price on each card updates when you change the size. The Rhino Refresh starts at $150 for a sedan or coupe, $165 for a 2-row crossover or small truck, $185 for a 3-row SUV, full-size truck, or minivan, and $200 for a large van or heavy-duty truck."
	},
	{
		q: "We live near the water. What actually helps?",
		a: "Salt film, UV, and pollen sit on paint that lives outside. Armor Shine clears that film and leaves a sealant. Rhino Recharge is a 3-year ceramic coating, with a 7-year upgrade, so water beads off and the next wash is easier. It is not a force field. The car still needs a wash."
	},
	{
		q: "What about beach sand and pet hair?",
		a: "Cabin Comfort and Rhino Reset include a full interior clean. A heavy load of sand or pet hair takes longer and may add a charge. Tell us when you book so the time on the schedule is honest."
	},
	{
		q: "Do I have to wait around?",
		a: "No. A lot of people book it while they are on shift, at the yard, or home with the kids. Leave the car where we can work and a way to get the keys. Call 757.276.1298 if you would rather talk it through."
	},
	{
		q: "What if the weather turns?",
		a: "Exterior work needs a decent day. If the morning looks wrong for the job, we will call and move it. Or drop the car at our garage in Chesapeake. We can shuttle you both ways, and the work does not have to wait on the sky."
	},
	{
		q: "Can I drop the car off?",
		a: "Yes. Drop it at our garage in Chesapeake and we will shuttle you both ways."
	},
	{
		q: "When are you open?",
		a: "We take calls every day, 8 am to 8 pm. Right now, detailing is Saturdays and Sundays, 8 am to 8 pm."
	},
	{
		q: "Do I need to pay a deposit?",
		a: "A 25% non-refundable deposit is required to reserve ceramic coating appointments. The balance is due when the service is complete. No deposit is required for other services. You can reschedule a ceramic coating appointment with at least 24 hours' notice, and your deposit carries over to the new date. Reschedule requests made with less than 24 hours' notice are handled case by case. If you cancel a ceramic coating appointment, the 25% deposit is not refunded."
	}
];
var CERAMIC_POINTS = [
	"Shields against dirt, bird droppings, tree sap, acid rain, and UV rays.",
	"Water beads and rolls off, taking dirt with it for easier cleaning.",
	"Our coatings last 3 to 7 years, providing long-term protection.",
	"Enhances paint’s reflective properties for a deep, glossy shine.",
	"Adds a hard layer that resists minor scratches and swirl marks.",
	"Withstands exposure to harsh chemicals and solvents.",
	"Prevents paint oxidation and fading."
];
var ADDONS = [
	{
		name: "Rhino Recharge: 7-Year Ceramic Coating Upgrade",
		price: "+$200"
	},
	{
		name: "Rhino Recharge: Interior Detailing and Ceramic Coating",
		price: "+$200"
	},
	{
		name: "Multi-step Paint Correction",
		price: "$75/hr (assessed in person)"
	},
	{
		name: "Ceramic Trim Restoration (lasts 200 washes)",
		price: "+$100"
	},
	{
		name: "Headlight Restoration",
		price: "+$50/light"
	},
	{
		name: "Engine Bay Detail",
		price: "+$100"
	}
];
var POLICIES = [
	"Please remove personal belongings and valuables from the vehicle before we arrive.",
	"Cancellations need at least 24 hours' notice, or a $25 cancellation fee may apply.",
	"Payment is due when the service is complete.",
	"Not happy with the work? Let us know within 48 hours and we'll make it right."
];
var SIZES = [
	{
		key: "small",
		label: "Small"
	},
	{
		key: "medium",
		label: "Medium"
	},
	{
		key: "large",
		label: "Large"
	},
	{
		key: "xl",
		label: "Extra Large"
	}
];
var PACKAGES = [
	{
		id: "reset",
		name: "Rhino Reset",
		subtitle: "Complete Interior & Exterior",
		ribbon: "Bestseller! Semi-Annual Detail",
		image: "/media/rhino-reset.jpg",
		prices: {
			small: 290,
			medium: 340,
			large: 390,
			xl: 440
		},
		blurb: "The full reset families book a couple times a year. Inside and out, including the sand, the pollen, and the daily mess.",
		items: [
			"Clean door jambs, gas access & trunk lid",
			"Tire and rim cleaning",
			"Clay decontamination",
			"Hand wash and hand drying",
			"Polymer sealant or silica top-up for ceramic-coated vehicles",
			"Clean all hard surfaces and crevices",
			"Clean leather seats and vents",
			"Vacuum carpets and seats",
			"Steam extraction of carpets and upholstery",
			"Steam cleaning and sanitizing",
			"Streak-free windows and mirrors"
		],
		bookUrl: "https://clienthub.getjobber.com/hubs/5549bd9a-e17f-46f7-89fb-8c076f23a4da/public/requests/5442766/new"
	},
	{
		id: "armor",
		name: "Armor Shine",
		subtitle: "Exterior-Only",
		image: "/media/armor-shine.jpg",
		prices: {
			small: 170,
			medium: 190,
			large: 210,
			xl: 230
		},
		blurb: "The exterior when bridge-tunnel film, pine pollen, and bugs have dulled the paint.",
		items: [
			"Clean door jambs, gas access & trunk lid",
			"Tire and rim cleaning",
			"Clay decontamination",
			"Hand wash",
			"Hand drying",
			"Polymer sealant or silica top-up for ceramic-coated vehicles"
		],
		bookUrl: "https://clienthub.getjobber.com/hubs/5549bd9a-e17f-46f7-89fb-8c076f23a4da/public/requests/5442772/new"
	},
	{
		id: "cabin",
		name: "Cabin Comfort",
		subtitle: "Interior-Only",
		image: "/media/cabin-comfort.jpg",
		photo: "/media/interior.jpg",
		prices: {
			small: 170,
			medium: 190,
			large: 210,
			xl: 230
		},
		blurb: "The cabin when it smells like the beach, the dog, or a week of school runs. Sand and heavy pet hair may cost extra.",
		items: [
			"Clean, condition, and dress all hard surfaces and crevices",
			"Clean, condition, and dress leather seats",
			"Vent cleaning",
			"Vacuum and light agitation of carpets and seats",
			"Steam extraction of carpets and upholstery",
			"Steam cleaning and sanitizing",
			"Streak-free windows and mirrors"
		],
		note: "Pet hair and sand may incur an additional charge.",
		bookUrl: "https://clienthub.getjobber.com/hubs/5549bd9a-e17f-46f7-89fb-8c076f23a4da/public/requests/5442779/new"
	},
	{
		id: "refresh",
		name: "Rhino Refresh",
		subtitle: "Interior & Exterior Maintenance",
		ribbon: "Maintenance Detail · Every 60–90 Days",
		image: "/media/rhino-refresh.jpg",
		prices: {
			small: 150,
			medium: 165,
			large: 185,
			xl: 200
		},
		blurb: "Our interior and exterior maintenance detail for vehicles that are already in good shape. Recommended every 60–90 days to keep your vehicle fresh between full details.",
		items: [
			"Clean door jambs, gas access & trunk lid",
			"Tire and rim cleaning",
			"Foam pre-soak hand wash",
			"Hand drying",
			"Exterior trim cleaned and dressed",
			"Polymer sealant or silica top-up for ceramic-coated vehicles",
			"Thorough vacuum",
			"Rubber floor mats cleaned",
			"Wet dust of hard surfaces",
			"Interior windows and mirrors cleaned"
		],
		note: "Available for vehicles serviced with a Rhino Reset, Rhino Recharge, or Rhino Refresh within the last 90 days, or newer vehicles in maintained condition. Steam cleaning and leather conditioning are available as add-ons or included in Rhino Reset. Pet hair and sand may incur an additional charge.",
		bookUrl: "https://clienthub.getjobber.com/hubs/5549bd9a-e17f-46f7-89fb-8c076f23a4da/public/requests/5443180/new"
	},
	{
		id: "recharge",
		name: "Rhino Recharge",
		subtitle: "Exterior Ceramic Coating",
		image: "/media/rhino-recharge.jpg",
		photo: "/media/ceramic.jpg",
		prices: {
			small: 790,
			medium: 890,
			large: 1040,
			xl: 1190
		},
		blurb: "For a car that sits outside in salt air and summer sun. A real ceramic coating, not a spray wax from a tunnel wash.",
		items: [
			"Gentle hand wash with grit-guard",
			"Hand drying with microfiber towels",
			"Iron decontamination and fallout removal",
			"Claybar",
			"One-step paint polish",
			"3-year ceramic coating (7-year upgrade available)",
			"Clean, condition, and dress tires and rims",
			"Streak-free window and mirror clean"
		],
		benefits: [
			"Long-lasting hydrophobic protection",
			"UV and weather resistance",
			"Easier cleaning",
			"Enhanced gloss and depth",
			"Repels dirt and contaminants"
		],
		bookUrl: "https://clienthub.getjobber.com/hubs/5549bd9a-e17f-46f7-89fb-8c076f23a4da/public/requests/5442767/new"
	}
];
function formatPrice(amount) {
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: "USD",
		maximumFractionDigits: 0
	}).format(amount);
}
/** Live GA4 Measurement ID. */
var GA4_MEASUREMENT_ID = "G-ZWP5TM5W9D";
/** Live Microsoft Clarity project ID. */
var CLARITY_PROJECT_ID = "zzwb0qojuj";
var ATTRIBUTION_KEY = "rhino_attribution";
var UTM_KEYS = [
	"utm_source",
	"utm_medium",
	"utm_campaign",
	"utm_content"
];
var PACKAGE_BY_ID = {
	reset: {
		slug: "rhino_reset",
		formId: "5442766"
	},
	armor: {
		slug: "armor_shine",
		formId: "5442772"
	},
	cabin: {
		slug: "cabin_comfort",
		formId: "5442779"
	},
	refresh: {
		slug: "rhino_refresh",
		formId: "5443180"
	},
	recharge: {
		slug: "rhino_recharge",
		formId: "5442767"
	}
};
var PACKAGE_BY_FORM_ID = {
	"5442766": {
		id: "reset",
		slug: "rhino_reset"
	},
	"5442772": {
		id: "armor",
		slug: "armor_shine"
	},
	"5442779": {
		id: "cabin",
		slug: "cabin_comfort"
	},
	"5443180": {
		id: "refresh",
		slug: "rhino_refresh"
	},
	"5442767": {
		id: "recharge",
		slug: "rhino_recharge"
	}
};
function isAppPath(pathname = typeof window === "undefined" ? "" : window.location.pathname) {
	const stripped = pathname.replace(/^\/hds-[a-z0-9]+-\d+-[a-z0-9]+/i, "") || "/";
	return pathname === "/app" || pathname.startsWith("/app/") || stripped === "/app" || stripped.startsWith("/app/");
}
function packageSlugFromId(id) {
	if (!id) return "general";
	return PACKAGE_BY_ID[id]?.slug ?? "general";
}
function jobberFormIdFromUrl(href) {
	return href.match(/\/requests\/(\d+)\//)?.[1] ?? "";
}
function packageFromJobberUrl(href) {
	const formId = jobberFormIdFromUrl(href);
	return PACKAGE_BY_FORM_ID[formId] ?? {
		id: "",
		slug: "general",
		formId
	};
}
function isLiveGaId(id) {
	return /^G-[A-Z0-9]+$/i.test(id) && !/X{4,}/i.test(id);
}
function isLiveClarityId(id) {
	return Boolean(id) && id !== "CLARITY_PROJECT_ID" && /^[a-z0-9]+$/i.test(id);
}
function readAttribution() {
	if (typeof window === "undefined") return {};
	try {
		const raw = sessionStorage.getItem(ATTRIBUTION_KEY);
		return raw ? JSON.parse(raw) : {};
	} catch {
		return {};
	}
}
function captureAttribution() {
	if (typeof window === "undefined" || isAppPath()) return;
	try {
		const current = readAttribution();
		const params = new URLSearchParams(window.location.search);
		const next = { ...current };
		let changed = !sessionStorage.getItem(ATTRIBUTION_KEY);
		for (const key of UTM_KEYS) {
			const value = params.get(key)?.trim();
			if (value) {
				next[key] = value;
				changed = true;
			}
		}
		if (!next.referrer && document.referrer) {
			next.referrer = document.referrer;
			changed = true;
		}
		if (changed) sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(next));
	} catch {}
}
function attributionParams() {
	const stored = readAttribution();
	const params = {};
	for (const key of UTM_KEYS) {
		const value = stored[key];
		if (value) params[key] = value;
	}
	return params;
}
function trackEvent(name, params = {}) {
	try {
		if (typeof window === "undefined" || isAppPath()) return;
		if (typeof window.gtag !== "function") return;
		window.gtag("event", name, params);
	} catch {}
}
function trackBookNow(input) {
	const params = {
		package_name: input.package_name,
		vehicle_size: input.vehicle_size,
		cta_location: input.cta_location,
		jobber_form_id: input.jobber_form_id,
		...attributionParams()
	};
	if (typeof input.estimated_price === "number") params.estimated_price = input.estimated_price;
	trackEvent("book_now_click", params);
}
function trackQuickQuoteStep(input) {
	const params = { step_number: input.step_number };
	if (input.package_name) params.package_name = input.package_name;
	if (input.vehicle_size) params.vehicle_size = input.vehicle_size;
	if (typeof input.estimated_price === "number") params.estimated_price = input.estimated_price;
	trackEvent("quick_quote_step", params);
}
function trackContactClick(input) {
	trackEvent("contact_click", {
		contact_method: input.contact_method,
		cta_location: input.cta_location,
		...attributionParams()
	});
}
function trackFaqPolicyOpen(topic) {
	trackEvent("faq_policy_open", { topic });
}
function trackScrollDepth(percent) {
	trackEvent("scroll_depth", {
		percent_scrolled: percent,
		page_path: window.location.pathname
	});
}
function inferCtaLocation(element) {
	if (!element) return "footer";
	if (element.closest("[data-quick-quote]")) return "quick_quote_widget";
	if (element.closest("header")) return "nav";
	if (element.closest("footer")) return "footer";
	if (element.closest("article[id]")) return "package_card";
	if (document.querySelector("main > section")?.contains(element)) return "hero";
	return "footer";
}
function homepageVehicleSize() {
	const label = document.querySelector("[aria-label=\"Vehicle size\"] [aria-checked=\"true\"]")?.textContent?.trim().toLowerCase() ?? "";
	if (label === "small") return "small";
	if (label === "medium") return "medium";
	if (label === "large") return "large";
	if (label === "extra large") return "xl";
	return "unspecified";
}
function estimatedPriceFor(packageId, size) {
	if (size === "unspecified") return void 0;
	return PACKAGES.find((pkg) => pkg.id === packageId)?.prices[size];
}
function loadGa4() {
	if (!isLiveGaId("G-ZWP5TM5W9D")) return;
	if (document.querySelector("script[data-rhino-ga]")) return;
	window.dataLayer = window.dataLayer || [];
	window.gtag = function gtag() {
		window.dataLayer.push(arguments);
	};
	window.gtag("js", /* @__PURE__ */ new Date());
	window.gtag("config", GA4_MEASUREMENT_ID, { send_page_view: true });
	const script = document.createElement("script");
	script.async = true;
	script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_MEASUREMENT_ID)}`;
	script.dataset.rhinoGa = "true";
	document.head.appendChild(script);
}
function loadClarity() {
	if (!isLiveClarityId("zzwb0qojuj")) return;
	if (document.querySelector("script[data-rhino-clarity]")) return;
	const clarity = window.clarity || function clarityFn(...args) {
		const queued = clarityFn;
		queued.q = queued.q || [];
		queued.q.push(args);
	};
	window.clarity = clarity;
	const script = document.createElement("script");
	script.async = true;
	script.src = `https://www.clarity.ms/tag/${encodeURIComponent(CLARITY_PROJECT_ID)}`;
	script.dataset.rhinoClarity = "true";
	document.head.appendChild(script);
}
function initAnalytics() {
	if (typeof window === "undefined" || isAppPath()) return;
	captureAttribution();
	loadGa4();
	loadClarity();
}
function trackPageView() {
	if (typeof window === "undefined" || isAppPath()) return;
	if (typeof window.gtag !== "function" || !isLiveGaId("G-ZWP5TM5W9D")) return;
	window.gtag("event", "page_view", {
		page_path: window.location.pathname,
		page_location: window.location.href,
		page_title: document.title
	});
}
function faqTopicFromSummary(text) {
	return text.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
}
var SMS_HREF = "sms:+17572761298";
var PACKAGE_CHOICES = [
	{
		id: "reset",
		title: "Full Detail — Rhino Reset",
		detail: "Complete inside & out — most popular"
	},
	{
		id: "armor",
		title: "Exterior Only — Armor Shine",
		detail: "Wash, decon & exterior protection"
	},
	{
		id: "cabin",
		title: "Interior Only — Cabin Comfort",
		detail: "Deep interior clean & refresh"
	},
	{
		id: "refresh",
		title: "Maintenance Detail — Rhino Refresh",
		detail: "Back by popular demand · every 60–90 days"
	},
	{
		id: "recharge",
		title: "Ceramic Coating — Rhino Recharge",
		detail: "3–7 yr protection · 25% non-refundable deposit"
	}
];
var SIZE_CHOICES = [
	{
		key: "small",
		label: "Small (Sedan / Coupe)"
	},
	{
		key: "medium",
		label: "Medium (2-Row Crossover / Small Truck)"
	},
	{
		key: "large",
		label: "Large (3-Row SUV / Full-Size Truck / Minivan)"
	},
	{
		key: "xl",
		label: "Extra Large (Large Van / Heavy-Duty Truck)"
	}
];
var SCOPE_NOTES = {
	reset: "Complete inside and out, including the sand, the pollen, and the daily mess.",
	armor: "Wash, decontamination, and exterior protection.",
	cabin: "Deep interior clean and refresh. Sand and heavy pet hair may cost extra.",
	refresh: "Back by popular demand — recommended every 60–90 days (eligible within 90 days of a Rhino Reset, Rhino Recharge, or Rhino Refresh). Includes thorough vacuum, rubber floor mats cleaned, wet dust of hard surfaces, and interior windows & mirrors cleaned (does not include steam cleaning or leather conditioning).",
	recharge: "A 25% non-refundable deposit is required to reserve ceramic coating appointments. The balance is due when the service is complete. Warranty matches package rating (3–7 years, excluding accidents, rock chips, brush washes, and neglect). Cure time: 24–48 hours dry and 7 days before first wash."
};
var QUICK_ANSWERS = [
	{
		topic: "mobile_water_restroom",
		title: "Mobile Service",
		body: "We come to you across Hampton Roads. Water spigot and restroom access. We can bring our own water if notified in advance."
	},
	{
		topic: "garage_chesapeake_shuttle",
		title: "Garage Drop-Off",
		body: "Prefer to drop off? Bring your vehicle to our garage in Chesapeake — two-way shuttle service is available."
	},
	{
		topic: "hours",
		title: "Hours",
		body: "Calls every day, 8 AM–8 PM. Detailing Saturday & Sunday, 8 AM–8 PM."
	},
	{
		topic: "payments",
		title: "Accepted Payments",
		body: "Credit/debit card, Cash, Zelle, Venmo, Cash App, and Checks."
	},
	{
		topic: "ceramic_cure_time",
		title: "Ceramic Coating Cure Time",
		body: "24–48 hours dry cure time and 7 days before your first wash. Warranty matches package rating (3–7 years, excluding accidents, rock chips, brush washes, and neglect)."
	}
];
function prefersReducedMotion() {
	return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function QuickQuoteWidget() {
	const titleId = (0, import_react.useId)();
	const launcherRef = (0, import_react.useRef)(null);
	const panelRef = (0, import_react.useRef)(null);
	const closeRef = (0, import_react.useRef)(null);
	const [ready, setReady] = (0, import_react.useState)(false);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [view, setView] = (0, import_react.useState)("packages");
	const [packageId, setPackageId] = (0, import_react.useState)(null);
	const [size, setSize] = (0, import_react.useState)(null);
	const [openAnswer, setOpenAnswer] = (0, import_react.useState)(null);
	const [launcherLift, setLauncherLift] = (0, import_react.useState)(0);
	const pkg = PACKAGES.find((item) => item.id === packageId) ?? null;
	const slug = packageSlugFromId(packageId ?? void 0);
	const price = pkg && size ? pkg.prices[size] : void 0;
	(0, import_react.useEffect)(() => {
		setReady(!isAppPath());
	}, []);
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		const previousPadding = document.body.style.paddingBottom;
		document.body.style.paddingBottom = "5.5rem";
		return () => {
			document.body.style.paddingBottom = previousPadding;
		};
	}, [ready]);
	(0, import_react.useEffect)(() => {
		if (!ready || open) {
			setLauncherLift(0);
			return;
		}
		const updateLift = () => {
			const launcher = launcherRef.current;
			if (!launcher) return;
			const previousBottom = launcher.style.bottom;
			launcher.style.bottom = "";
			const launcherRect = launcher.getBoundingClientRect();
			launcher.style.bottom = previousBottom;
			let lift = 0;
			document.querySelectorAll("a[href=\"#packages\"], a[href=\"/#packages\"], a[href*=\"getjobber.com\"], header button[aria-label]").forEach((cta) => {
				const rect = cta.getBoundingClientRect();
				if (rect.width === 0 || rect.height === 0) return;
				if (!(rect.right < launcherRect.left || rect.left > launcherRect.right || rect.bottom < launcherRect.top || rect.top > launcherRect.bottom)) lift = Math.max(lift, Math.ceil(window.innerHeight - rect.top + 12));
			});
			setLauncherLift(lift);
		};
		updateLift();
		window.addEventListener("scroll", updateLift, { passive: true });
		window.addEventListener("resize", updateLift);
		return () => {
			window.removeEventListener("scroll", updateLift);
			window.removeEventListener("resize", updateLift);
		};
	}, [ready, open]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		closeRef.current?.focus();
		const onKeyDown = (event) => {
			if (event.key === "Escape") {
				event.preventDefault();
				closeWidget();
				return;
			}
			if (event.key !== "Tab" || !panelRef.current) return;
			const focusable = [...panelRef.current.querySelectorAll("a[href], button:not([disabled]), [tabindex]:not([tabindex=\"-1\"])")].filter((node) => !node.hasAttribute("disabled") && node.tabIndex !== -1);
			if (focusable.length === 0) return;
			const first = focusable[0];
			const last = focusable[focusable.length - 1];
			if (event.shiftKey && document.activeElement === first) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && document.activeElement === last) {
				event.preventDefault();
				first.focus();
			}
		};
		document.addEventListener("keydown", onKeyDown);
		return () => {
			document.body.style.overflow = previousOverflow;
			document.removeEventListener("keydown", onKeyDown);
		};
	}, [open]);
	function resetFlow() {
		setView("packages");
		setPackageId(null);
		setSize(null);
		setOpenAnswer(null);
	}
	function openWidget() {
		resetFlow();
		setOpen(true);
		trackQuickQuoteStep({ step_number: "1_open" });
	}
	function closeWidget() {
		if (!open) return;
		setOpen(false);
		trackQuickQuoteStep({
			step_number: "closed",
			package_name: packageId ? slug : void 0,
			vehicle_size: size ?? void 0,
			estimated_price: price
		});
		window.setTimeout(() => launcherRef.current?.focus(), 0);
	}
	function choosePackage(id) {
		setPackageId(id);
		setSize(null);
		setView("sizes");
		trackQuickQuoteStep({
			step_number: "2_package",
			package_name: packageSlugFromId(id)
		});
	}
	function chooseSize(next) {
		if (!pkg) return;
		setSize(next);
		setView("quote");
		const nextPrice = pkg.prices[next];
		trackQuickQuoteStep({
			step_number: "3_size",
			package_name: slug,
			vehicle_size: next,
			estimated_price: nextPrice
		});
		trackQuickQuoteStep({
			step_number: "4_quote_shown",
			package_name: slug,
			vehicle_size: next,
			estimated_price: nextPrice
		});
	}
	function openAnswers() {
		setView("answers");
		setOpenAnswer(null);
		trackQuickQuoteStep({ step_number: "faq_view" });
	}
	function toggleAnswer(topic) {
		setOpenAnswer((current) => {
			const next = current === topic ? null : topic;
			if (next) trackFaqPolicyOpen(topic);
			return next;
		});
	}
	function goToPackages() {
		closeWidget();
		const target = document.getElementById("packages");
		if (target) {
			target.scrollIntoView({
				behavior: prefersReducedMotion() ? "auto" : "smooth",
				block: "start"
			});
			return;
		}
		window.location.assign("/#packages");
	}
	function onBookClick() {
		if (!pkg || !size || typeof price !== "number") return;
		trackQuickQuoteStep({
			step_number: "5_book_clicked",
			package_name: slug,
			vehicle_size: size,
			estimated_price: price
		});
		trackBookNow({
			package_name: slug,
			vehicle_size: size,
			estimated_price: price,
			cta_location: "quick_quote_widget",
			jobber_form_id: pkg.bookUrl.match(/\/requests\/(\d+)\//)?.[1] ?? ""
		});
	}
	if (!ready) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-quick-quote": "true",
		children: [open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "fixed inset-0 z-50 bg-bg/70 motion-reduce:transition-none",
			"aria-label": "Close Quick Quote and Book",
			onClick: closeWidget
		}) : null, open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			ref: panelRef,
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": titleId,
			className: "fixed inset-x-0 bottom-0 z-50 flex max-h-screen flex-col overflow-hidden rounded-t-[var(--radius-card)] border border-border bg-bg text-fg shadow-lg transition-transform duration-200 motion-reduce:transition-none md:inset-auto md:right-5 md:bottom-5 md:w-full md:max-w-sm md:rounded-[var(--radius-card)]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3 border-b border-border px-4 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: titleId,
						className: "font-display text-2xl tracking-wide uppercase",
						children: "Quick Quote & Book"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: "Pick a service and vehicle size for instant pricing and direct booking."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						ref: closeRef,
						type: "button",
						className: "inline-flex size-11 shrink-0 items-center justify-center rounded-md border border-border",
						"aria-label": "Close Quick Quote and Book",
						onClick: closeWidget,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
							className: "size-5",
							"aria-hidden": "true"
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "overflow-y-auto px-4 py-4",
					children: [
						view === "packages" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold tracking-wide uppercase",
							children: "What does your vehicle need?"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 grid gap-2",
							children: [PACKAGE_CHOICES.map((choice) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "min-h-12 rounded-md border border-border bg-surface px-3 py-3 text-left transition-colors duration-200 hover:border-primary",
								onClick: () => choosePackage(choice.id),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block font-semibold",
									children: choice.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-sm text-muted",
									children: choice.detail
								})]
							}, choice.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-12 rounded-md border border-border bg-surface px-3 py-3 text-left transition-colors duration-200 hover:border-primary",
								onClick: openAnswers,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block font-semibold",
									children: "Mobile vs. Garage, Hours & FAQs"
								})
							})]
						})] }) : null,
						view === "sizes" && pkg ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "text-sm font-semibold text-primary",
								onClick: () => {
									setView("packages");
									setPackageId(null);
								},
								children: "Back"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm font-semibold tracking-wide uppercase",
								children: "Select your vehicle size"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted",
								children: pkg.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 grid gap-2",
								children: SIZE_CHOICES.map((choice) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "min-h-12 rounded-md border border-border bg-surface px-3 py-3 text-left font-semibold transition-colors duration-200 hover:border-primary",
									onClick: () => chooseSize(choice.key),
									children: choice.label
								}, choice.key))
							})
						] }) : null,
						view === "quote" && pkg && size && typeof price === "number" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "text-sm font-semibold text-primary",
								onClick: () => {
									setView("packages");
									setSize(null);
								},
								children: "Back / Change package"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 font-display text-3xl tracking-wide uppercase",
								children: pkg.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted",
								children: SIZE_CHOICES.find((choice) => choice.key === size)?.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 font-display text-5xl leading-none text-primary",
								children: formatPrice(price)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm text-muted",
								children: SCOPE_NOTES[pkg.id]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: pkg.bookUrl,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-bold tracking-wide text-primary-ink uppercase",
								onClick: onBookClick,
								children: [
									"Book ",
									pkg.name,
									" Now"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 grid grid-cols-2 gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: PHONE_TEL,
									className: "inline-flex min-h-12 items-center justify-center rounded-md border border-border px-3 text-sm font-semibold",
									onClick: () => trackContactClick({
										contact_method: "call",
										cta_location: "quick_quote_widget"
									}),
									children: ["Call ", PHONE_DISPLAY]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: SMS_HREF,
									className: "inline-flex min-h-12 items-center justify-center rounded-md border border-border px-3 text-sm font-semibold",
									onClick: () => trackContactClick({
										contact_method: "sms",
										cta_location: "quick_quote_widget"
									}),
									children: "Text Us"
								})]
							})
						] }) : null,
						view === "answers" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "text-sm font-semibold text-primary",
								onClick: () => setView("packages"),
								children: "Back"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm font-semibold tracking-wide uppercase",
								children: "Quick answers"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 divide-y divide-border border-y border-border",
								children: QUICK_ANSWERS.map((item) => {
									const expanded = openAnswer === item.topic;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "flex min-h-12 w-full items-center justify-between gap-3 py-3 text-left font-semibold",
										"aria-expanded": expanded,
										onClick: () => toggleAnswer(item.topic),
										children: [item.title, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-primary",
											"aria-hidden": "true",
											children: expanded ? "–" : "+"
										})]
									}), expanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "pb-3 text-sm text-muted",
										children: item.body
									}) : null] }, item.topic);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 grid gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "inline-flex min-h-12 items-center justify-center rounded-md bg-primary px-4 text-sm font-bold tracking-wide text-primary-ink uppercase",
									onClick: goToPackages,
									children: "Compare All Packages"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: PHONE_TEL,
									className: "inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-border px-4 text-sm font-semibold",
									onClick: () => trackContactClick({
										contact_method: "call",
										cta_location: "quick_quote_widget"
									}),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
											className: "size-4 text-primary",
											"aria-hidden": "true"
										}),
										"Call ",
										PHONE_DISPLAY
									]
								})]
							})
						] }) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "border-t border-border px-4 py-3 text-center text-xs font-semibold tracking-widest text-muted uppercase",
					children: "Detailed. Convenient. Professional."
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			ref: launcherRef,
			type: "button",
			className: "fixed right-5 bottom-5 z-50 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-bold text-primary-ink shadow-lg",
			style: launcherLift ? { bottom: launcherLift } : void 0,
			"aria-haspopup": "dialog",
			"aria-expanded": open,
			"aria-label": "Open Quick Quote and Book",
			onClick: openWidget,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {
				className: "size-5",
				"aria-hidden": "true"
			}), "Quick Quote & Book"]
		})]
	});
}
var SCROLL_MARKS = [
	25,
	50,
	75,
	90
];
function maybeTrackPoliciesOrTerms(pathname) {
	const path = pathname.replace(/\/+$/, "") || "/";
	if (path === "/terms" || path.endsWith("/terms")) {
		trackFaqPolicyOpen("/terms");
		return;
	}
	if (path === "/policies" || path.startsWith("/policies/") || path.endsWith("/policies") || window.location.hash === "#policies") trackFaqPolicyOpen("/policies");
}
function SiteAnalytics() {
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const seenPath = (0, import_react.useRef)(null);
	const firedScroll = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	(0, import_react.useEffect)(() => {
		if (isAppPath()) return;
		initAnalytics();
		const onClick = (event) => {
			const target = event.target;
			if (!(target instanceof Element)) return;
			if (target.closest("[data-quick-quote]")) return;
			const link = target.closest("a");
			if (link) {
				const href = link.getAttribute("href") ?? "";
				if (href.includes("getjobber.com")) {
					const pkg = packageFromJobberUrl(href);
					const packageId = link.closest("article[id]")?.id || pkg.id;
					const size = homepageVehicleSize();
					trackBookNow({
						package_name: pkg.slug,
						vehicle_size: size,
						estimated_price: estimatedPriceFor(packageId, size),
						cta_location: inferCtaLocation(link),
						jobber_form_id: jobberFormIdFromUrl(href)
					});
					return;
				}
				if (href.startsWith("tel:")) {
					trackContactClick({
						contact_method: "call",
						cta_location: inferCtaLocation(link)
					});
					return;
				}
				if (href.startsWith("sms:")) {
					trackContactClick({
						contact_method: "sms",
						cta_location: inferCtaLocation(link)
					});
					return;
				}
				if (href.startsWith("mailto:")) {
					trackContactClick({
						contact_method: "email",
						cta_location: inferCtaLocation(link)
					});
					return;
				}
				if (href === "#policies" || href.endsWith("#policies") || href === "/policies" || href.startsWith("/policies/")) trackFaqPolicyOpen("/policies");
				if (href === "/terms" || href.endsWith("/terms")) trackFaqPolicyOpen("/terms");
			}
			const form = target.closest("form");
			if (form?.getAttribute("action")?.startsWith("mailto:") && target.closest("button[type='submit'], input[type='submit']")) trackContactClick({
				contact_method: "email",
				cta_location: inferCtaLocation(form)
			});
		};
		const onToggle = (event) => {
			const details = event.target;
			if (!(details instanceof HTMLDetailsElement) || !details.open) return;
			if (details.closest("[data-quick-quote]")) return;
			const summary = details.querySelector("summary")?.textContent?.trim() ?? "";
			if (summary) trackFaqPolicyOpen(faqTopicFromSummary(summary));
		};
		const onHash = () => {
			if (window.location.hash === "#policies") trackFaqPolicyOpen("/policies");
		};
		document.addEventListener("click", onClick, true);
		document.addEventListener("toggle", onToggle, true);
		window.addEventListener("hashchange", onHash);
		return () => {
			document.removeEventListener("click", onClick, true);
			document.removeEventListener("toggle", onToggle, true);
			window.removeEventListener("hashchange", onHash);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (isAppPath(pathname)) return;
		captureAttribution();
		firedScroll.current = /* @__PURE__ */ new Set();
		if (seenPath.current && seenPath.current !== pathname) trackPageView();
		seenPath.current = pathname;
		maybeTrackPoliciesOrTerms(pathname);
		const onScroll = () => {
			const max = document.documentElement.scrollHeight - window.innerHeight;
			if (max <= 0) return;
			const percent = window.scrollY / max * 100;
			for (const mark of SCROLL_MARKS) if (percent >= mark && !firedScroll.current.has(mark)) {
				firedScroll.current.add(mark);
				trackScrollDepth(mark);
			}
		};
		window.addEventListener("scroll", onScroll, { passive: true });
		onScroll();
		return () => window.removeEventListener("scroll", onScroll);
	}, [pathname]);
	return null;
}
function catalogOffers(pkg) {
	const base = {
		description: pkg.blurb,
		url: pkg.bookUrl,
		priceCurrency: "USD",
		availability: "https://schema.org/InStock"
	};
	if (pkg.id !== "refresh") return [{
		"@type": "Offer",
		name: pkg.name,
		...base,
		price: String(pkg.prices.small)
	}];
	return [{
		"@type": "AggregateOffer",
		name: pkg.name,
		...base,
		lowPrice: String(pkg.prices.small),
		highPrice: String(pkg.prices.xl),
		offerCount: SIZES.length
	}, ...SIZES.map((size) => ({
		"@type": "Offer",
		name: size.label,
		...base,
		price: String(pkg.prices[size.key])
	}))];
}
var SITE = "https://rhinoridesllc.com";
var ORG_ID = `${SITE}/#organization`;
var BUSINESS_ID = `${SITE}/#business`;
var WEBSITE_ID = `${SITE}/#website`;
var sameAs = SOCIALS.map((link) => link.href);
var address = {
	"@type": "PostalAddress",
	streetAddress: ADDRESS.street,
	addressLocality: ADDRESS.city,
	addressRegion: ADDRESS.region,
	postalCode: ADDRESS.postal,
	addressCountry: "US"
};
var contactPoint = {
	"@type": "ContactPoint",
	telephone: "+1-757-276-1298",
	email: EMAIL,
	contactType: "customer service",
	availableLanguage: "English",
	areaServed: "US"
};
var localBusinessJsonLd = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "Organization",
			"@id": ORG_ID,
			name: "Rhino Rides LLC",
			legalName: "Rhino Rides LLC",
			url: `${SITE}/`,
			logo: `${SITE}/brand/logo-og.png`,
			image: `${SITE}/brand/logo-og.png`,
			email: EMAIL,
			telephone: "+1-757-276-1298",
			address,
			contactPoint,
			sameAs
		},
		{
			"@type": "LocalBusiness",
			"@id": BUSINESS_ID,
			additionalType: "https://schema.org/AutomotiveBusiness",
			name: "Rhino Rides Mobile Auto Detailing and Ceramic Coating",
			description: "Veteran-owned mobile auto detailing and ceramic coating in Chesapeake, Virginia. We come to homes and job sites across Hampton Roads.",
			image: `${SITE}/brand/logo-og.png`,
			url: `${SITE}/`,
			telephone: "+1-757-276-1298",
			email: EMAIL,
			priceRange: "$$",
			address,
			contactPoint,
			parentOrganization: { "@id": ORG_ID },
			sameAs,
			openingHoursSpecification: [{
				"@type": "OpeningHoursSpecification",
				dayOfWeek: [
					"Monday",
					"Tuesday",
					"Wednesday",
					"Thursday",
					"Friday",
					"Saturday",
					"Sunday"
				],
				opens: "08:00",
				closes: "20:00",
				description: "Calls and messages"
			}, {
				"@type": "OpeningHoursSpecification",
				dayOfWeek: ["Saturday", "Sunday"],
				opens: "08:00",
				closes: "20:00",
				description: "Detailing appointments"
			}],
			areaServed: [
				{
					"@type": "City",
					name: "Chesapeake"
				},
				{
					"@type": "City",
					name: "Virginia Beach"
				},
				{
					"@type": "City",
					name: "Norfolk"
				},
				{
					"@type": "City",
					name: "Portsmouth"
				},
				{
					"@type": "City",
					name: "Hampton"
				},
				{
					"@type": "City",
					name: "Suffolk"
				},
				{
					"@type": "AdministrativeArea",
					name: "North Carolina"
				}
			],
			hasOfferCatalog: {
				"@type": "OfferCatalog",
				name: "Detailing packages",
				itemListElement: PACKAGES.flatMap((pkg) => catalogOffers(pkg))
			}
		},
		{
			"@type": "WebSite",
			"@id": WEBSITE_ID,
			url: `${SITE}/`,
			name: "Rhino Rides",
			description: "Mobile auto detailing and ceramic coating in Chesapeake, VA.",
			publisher: { "@id": ORG_ID },
			inLanguage: "en-US"
		},
		{
			"@type": "WebPage",
			"@id": `${SITE}/#webpage`,
			url: `${SITE}/`,
			name: "Mobile Auto Detailing & Ceramic Coating in Chesapeake, VA",
			description: "Rhino Rides Mobile Auto Detailing and Ceramic Coating in Chesapeake, VA. Calls every day, 8 am-8 pm. Detailing Saturday & Sunday, 8 am-8 pm.",
			isPartOf: { "@id": WEBSITE_ID },
			about: { "@id": BUSINESS_ID },
			primaryImageOfPage: `${SITE}/media/cybertruck.jpg`,
			inLanguage: "en-US"
		},
		{
			"@type": "FAQPage",
			"@id": `${SITE}/#faq`,
			url: `${SITE}/#faq`,
			isPartOf: { "@id": WEBSITE_ID },
			mainEntity: FAQS.map((item) => ({
				"@type": "Question",
				name: item.q,
				acceptedAnswer: {
					"@type": "Answer",
					text: item.a
				}
			}))
		},
		{
			"@type": "ContactPage",
			"@id": `${SITE}/contact#webpage`,
			url: `${SITE}/contact`,
			name: "Contact Rhino Rides",
			about: { "@id": BUSINESS_ID }
		},
		{
			"@type": "AboutPage",
			"@id": `${SITE}/about#webpage`,
			url: `${SITE}/about`,
			name: "About Rhino Rides",
			about: { "@id": BUSINESS_ID }
		}
	]
};
var sharedGraph = localBusinessJsonLd["@graph"].slice(0, 3);
var PAGE_WEBPAGES = {
	"/terms": {
		url: `${SITE}/terms`,
		name: "Terms of Service | Rhino Rides"
	},
	"/policies": {
		url: `${SITE}/policies`,
		name: "Policies | Rhino Rides"
	},
	"/policies/booking-cancellation": {
		url: `${SITE}/policies/booking-cancellation`,
		name: "Booking & Cancellation Policy | Rhino Rides"
	},
	"/policies/service-satisfaction": {
		url: `${SITE}/policies/service-satisfaction`,
		name: "Service & Satisfaction Policy | Rhino Rides"
	},
	"/policies/ceramic-coating": {
		url: `${SITE}/policies/ceramic-coating`,
		name: "Ceramic Coating Warranty & Aftercare | Rhino Rides"
	},
	"/policies/privacy": {
		url: `${SITE}/policies/privacy`,
		name: "Privacy Policy | Rhino Rides"
	}
};
function pagePath(pathname) {
	const path = pathname.split("?")[0] || "/";
	if (path.length > 1) return path.replace(/\/+$/, "");
	return "/";
}
function jsonLdForPath(pathname, notFound = false) {
	if (notFound) return {
		"@context": "https://schema.org",
		"@graph": sharedGraph
	};
	const path = pagePath(pathname);
	if (path === "/") return {
		"@context": "https://schema.org",
		"@graph": localBusinessJsonLd["@graph"].slice(0, 5)
	};
	if (path === "/contact") return {
		"@context": "https://schema.org",
		"@graph": [...sharedGraph, localBusinessJsonLd["@graph"][5]]
	};
	if (path === "/about") return {
		"@context": "https://schema.org",
		"@graph": [...sharedGraph, localBusinessJsonLd["@graph"][6]]
	};
	const page = PAGE_WEBPAGES[path];
	if (!page) return {
		"@context": "https://schema.org",
		"@graph": sharedGraph
	};
	return {
		"@context": "https://schema.org",
		"@graph": [...sharedGraph, {
			"@type": "WebPage",
			"@id": `${page.url}#webpage`,
			url: page.url,
			name: page.name,
			isPartOf: { "@id": WEBSITE_ID },
			about: { "@id": BUSINESS_ID },
			inLanguage: "en-US"
		}]
	};
}
/** Inline bootstrap so in-browser agents see registerTool in the first HTML response. */
function webMcpBootstrap() {
	const catalog = PACKAGES.map((pkg) => ({
		id: pkg.id,
		name: pkg.name,
		subtitle: pkg.subtitle,
		prices: pkg.prices,
		bookUrl: pkg.bookUrl
	}));
	return `(function(){
if(window.__rhinoWebMcp)return;
function register(){
var mc=navigator.modelContext;
if(!mc||typeof mc.registerTool!=="function")return;
window.__rhinoWebMcp=true;
var business=${JSON.stringify({
		name: "Rhino Rides LLC",
		phone: PHONE_DISPLAY,
		phoneTel: PHONE_TEL,
		email: EMAIL,
		emailMailto: EMAIL_MAILTO,
		hours: HOURS_LINE,
		website: "https://rhinoridesllc.com/",
		areas: [
			"Chesapeake",
			"Virginia Beach",
			"Norfolk",
			"Portsmouth",
			"Hampton",
			"Suffolk",
			"Portions of North Carolina"
		]
	})};
var catalog=${JSON.stringify(catalog)};
var tools=[
{
name:"get_business_info",
description:"Phone, email, hours, and service area for Rhino Rides mobile auto detailing in Chesapeake, VA.",
inputSchema:{type:"object",properties:{},additionalProperties:false},
execute:function(){return business;}
},
{
name:"list_packages",
description:"List Rhino Rides detailing packages and the price for a vehicle size. Sizes are small, medium, large, and xl.",
inputSchema:{type:"object",properties:{size:{type:"string",enum:["small","medium","large","xl"],description:"Vehicle size. Defaults to small."}},additionalProperties:false},
execute:function(input){
var size=(input&&input.size)||"small";
if(["small","medium","large","xl"].indexOf(size)<0)size="small";
return catalog.map(function(pkg){return {id:pkg.id,name:pkg.name,subtitle:pkg.subtitle,size:size,price:pkg.prices[size],bookUrl:pkg.bookUrl};});
}
},
{
name:"get_booking_link",
description:"Get the Jobber booking URL for one Rhino Rides package: recharge, reset, armor, cabin, or refresh.",
inputSchema:{type:"object",properties:{packageId:{type:"string",description:"Package id: recharge, reset, armor, cabin, or refresh."}},required:["packageId"],additionalProperties:false},
execute:function(input){
var id=String((input&&input.packageId)||"").toLowerCase();
var match=catalog.filter(function(pkg){return pkg.id===id||pkg.name.toLowerCase()===id;})[0];
if(!match)return {error:"Unknown package. Use recharge, reset, armor, cabin, or refresh."};
return {name:match.name,bookUrl:match.bookUrl};
}
}
];
for(var i=0;i<tools.length;i++){
try{navigator.modelContext.registerTool(tools[i]);}catch(e){}
}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",register);
else register();
})();`;
}
var styles_default = "/assets/styles-ktDVsXUk.css";
var Route$9 = createRootRoute({
	head: ({ matches }) => {
		const notFound = matches.some((match) => match.status === "notFound" || match._notFound);
		const pathname = matches[matches.length - 1]?.pathname ?? "/";
		return {
			meta: [
				{ charSet: "utf-8" },
				{
					name: "viewport",
					content: "width=device-width, initial-scale=1"
				},
				{ title: notFound ? "Page Not Found | Rhino Rides" : "Mobile Auto Detailing & Ceramic Coating in Chesapeake, VA | Rhino Rides" },
				{
					name: "description",
					content: "Rhino Rides Mobile Auto Detailing and Ceramic Coating in Chesapeake, VA. Calls every day, 8 am-8 pm. Detailing Saturday & Sunday, 8 am-8 pm. Call 757.276.1298."
				},
				{
					name: "theme-color",
					content: "#0a0a0a"
				}
			],
			links: [
				{
					rel: "icon",
					href: "/favicon.ico",
					sizes: "16x16 32x32 48x48",
					type: "image/x-icon"
				},
				{
					rel: "icon",
					type: "image/png",
					sizes: "32x32",
					href: "/favicon-32.png"
				},
				{
					rel: "icon",
					type: "image/png",
					sizes: "16x16",
					href: "/favicon-16.png"
				},
				{
					rel: "apple-touch-icon",
					sizes: "180x180",
					href: "/apple-touch-icon.png"
				},
				{
					rel: "manifest",
					href: "/site.webmanifest"
				},
				{
					rel: "stylesheet",
					href: styles_default
				},
				{
					rel: "preconnect",
					href: "https://fonts.googleapis.com"
				},
				{
					rel: "preconnect",
					href: "https://fonts.gstatic.com",
					crossOrigin: "anonymous"
				},
				{
					rel: "stylesheet",
					href: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700&family=Oswald:wght@500;600;700&display=swap"
				}
			],
			scripts: [{
				type: "application/ld+json",
				children: JSON.stringify(jsonLdForPath(pathname, notFound))
			}, { children: webMcpBootstrap() }]
		};
	},
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthProvider, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteAnalytics, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickQuoteWidget, {})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$8 = () => import("./routes-BSWNYP6b.mjs");
var Route$8 = createFileRoute("/")({
	component: lazyRouteComponent($$splitComponentImporter$8, "component"),
	head: () => ({
		meta: [
			{ title: "Mobile Auto Detailing & Ceramic Coating in Chesapeake, VA | Rhino Rides" },
			{
				name: "description",
				content: "Veteran-owned mobile auto detailing and ceramic coating in Chesapeake, VA and across Hampton Roads. We come to your driveway or work lot. Call 757.276.1298."
			},
			{
				property: "og:title",
				content: "Mobile Auto Detailing & Ceramic Coating in Chesapeake, VA | Rhino Rides"
			},
			{
				property: "og:description",
				content: "Veteran-owned mobile detailing and ceramic coating in Chesapeake, Virginia Beach, Norfolk, Portsmouth, Hampton, and Suffolk."
			},
			{
				property: "og:url",
				content: "https://rhinoridesllc.com/"
			},
			{
				property: "og:image",
				content: "https://rhinoridesllc.com/brand/logo-og.png"
			}
		],
		links: [{
			rel: "canonical",
			href: "https://rhinoridesllc.com/"
		}, {
			rel: "preload",
			as: "image",
			href: "/media/hero-poster.jpg"
		}]
	})
});
var $$splitComponentImporter$7 = () => import("./about-C0-tE-1p.mjs");
var Route$7 = createFileRoute("/about")({
	component: lazyRouteComponent($$splitComponentImporter$7, "component"),
	head: () => ({
		meta: [{ title: "About Rhino Rides | Mobile Detailing in Chesapeake, VA" }, {
			name: "description",
			content: "Rhino Rides LLC is a veteran-owned mobile auto detailing company in Chesapeake, Virginia. We come to you across Hampton Roads."
		}],
		links: [{
			rel: "canonical",
			href: "https://rhinoridesllc.com/about"
		}]
	})
});
var $$splitComponentImporter$6 = () => import("./contact-DccLEXlY.mjs");
var Route$6 = createFileRoute("/contact")({
	component: lazyRouteComponent($$splitComponentImporter$6, "component"),
	head: () => ({
		meta: [{ title: "Contact Rhino Rides | 757.276.1298" }, {
			name: "description",
			content: "Call or email Rhino Rides in Chesapeake, VA. Phone 757.276.1298. Email rhinoridesllc@gmail.com. Calls every day, 8 am to 8 pm."
		}],
		links: [{
			rel: "canonical",
			href: "https://rhinoridesllc.com/contact"
		}]
	})
});
var page$5 = LEGAL_PAGES.terms;
var $$splitComponentImporter$5 = () => import("./terms-Da4Vofdl.mjs");
var Route$5 = createFileRoute("/terms")({
	component: lazyRouteComponent($$splitComponentImporter$5, "component"),
	head: () => ({
		meta: [{ title: "Terms of Service | Rhino Rides" }, {
			name: "description",
			content: page$5.description
		}],
		links: [{
			rel: "canonical",
			href: "https://rhinoridesllc.com/terms"
		}]
	})
});
var page$4 = LEGAL_PAGES.policies;
var $$splitComponentImporter$4 = () => import("./policies-CxIVgZYz.mjs");
var Route$4 = createFileRoute("/policies/")({
	component: lazyRouteComponent($$splitComponentImporter$4, "component"),
	head: () => ({
		meta: [{ title: "Policies | Rhino Rides" }, {
			name: "description",
			content: page$4.description
		}],
		links: [{
			rel: "canonical",
			href: "https://rhinoridesllc.com/policies"
		}]
	})
});
var page$3 = LEGAL_PAGES["booking-cancellation"];
var $$splitComponentImporter$3 = () => import("./booking-cancellation-oVt17jy5.mjs");
var Route$3 = createFileRoute("/policies/booking-cancellation")({
	component: lazyRouteComponent($$splitComponentImporter$3, "component"),
	head: () => ({
		meta: [{ title: "Booking & Cancellation Policy | Rhino Rides" }, {
			name: "description",
			content: page$3.description
		}],
		links: [{
			rel: "canonical",
			href: "https://rhinoridesllc.com/policies/booking-cancellation"
		}]
	})
});
var page$2 = LEGAL_PAGES["ceramic-coating"];
var $$splitComponentImporter$2 = () => import("./ceramic-coating-BhL7ZfwG.mjs");
var Route$2 = createFileRoute("/policies/ceramic-coating")({
	component: lazyRouteComponent($$splitComponentImporter$2, "component"),
	head: () => ({
		meta: [{ title: "Ceramic Coating Warranty & Aftercare | Rhino Rides" }, {
			name: "description",
			content: page$2.description
		}],
		links: [{
			rel: "canonical",
			href: "https://rhinoridesllc.com/policies/ceramic-coating"
		}]
	})
});
var page$1 = LEGAL_PAGES.privacy;
var $$splitComponentImporter$1 = () => import("./privacy-DAmaWLsW.mjs");
var Route$1 = createFileRoute("/policies/privacy")({
	component: lazyRouteComponent($$splitComponentImporter$1, "component"),
	head: () => ({
		meta: [{ title: "Privacy Policy | Rhino Rides" }, {
			name: "description",
			content: page$1.description
		}],
		links: [{
			rel: "canonical",
			href: "https://rhinoridesllc.com/policies/privacy"
		}]
	})
});
var page = LEGAL_PAGES["service-satisfaction"];
var $$splitComponentImporter = () => import("./service-satisfaction-iw-QoNoF.mjs");
var Route = createFileRoute("/policies/service-satisfaction")({
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	head: () => ({
		meta: [{ title: "Service & Satisfaction Policy | Rhino Rides" }, {
			name: "description",
			content: page.description
		}],
		links: [{
			rel: "canonical",
			href: "https://rhinoridesllc.com/policies/service-satisfaction"
		}]
	})
});
var IndexRoute = Route$8.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$9
});
var AboutRoute = Route$7.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$9
});
var ContactRoute = Route$6.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$9
});
var TermsRoute = Route$5.update({
	id: "/terms",
	path: "/terms",
	getParentRoute: () => Route$9
});
var PoliciesIndexRoute = Route$4.update({
	id: "/policies/",
	path: "/policies/",
	getParentRoute: () => Route$9
});
var rootRouteChildren = {
	IndexRoute,
	AboutRoute,
	ContactRoute,
	TermsRoute,
	PoliciesBookingCancellationRoute: Route$3.update({
		id: "/policies/booking-cancellation",
		path: "/policies/booking-cancellation",
		getParentRoute: () => Route$9
	}),
	PoliciesCeramicCoatingRoute: Route$2.update({
		id: "/policies/ceramic-coating",
		path: "/policies/ceramic-coating",
		getParentRoute: () => Route$9
	}),
	PoliciesPrivacyRoute: Route$1.update({
		id: "/policies/privacy",
		path: "/policies/privacy",
		getParentRoute: () => Route$9
	}),
	PoliciesServiceSatisfactionRoute: Route.update({
		id: "/policies/service-satisfaction",
		path: "/policies/service-satisfaction",
		getParentRoute: () => Route$9
	}),
	PoliciesIndexRoute
};
var routeTree = Route$9._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent,
		defaultNotFoundComponent: NotFoundPage
	});
}
export { SOCIALS as C, parseLegalSource as E, SIZES as S, formatPrice as T, PACKAGES as _, page$3 as a, POLICIES as b, ADDONS as c, CERAMIC_POINTS as d, EMAIL as f, HOURS_LINE as g, GOOGLE_REVIEWS as h, page$2 as i, ADDRESS as l, FAQS as m, page as n, page$4 as o, EMAIL_MAILTO as p, page$1 as r, page$5 as s, router_exports as t, AREAS as u, PHONE_DISPLAY as v, WORK as w, REVIEWS as x, PHONE_TEL as y };
