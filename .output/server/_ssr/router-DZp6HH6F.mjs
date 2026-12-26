import { i as __toESM } from "../_runtime.mjs";
import { Ht as require_react, _ as createFileRoute, b as require_jsx_runtime, d as Scripts, f as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, v as createRootRoute, y as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TriangleAlert } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
// node_modules/.nitro/vite/services/ssr/assets/router-DZp6HH6F.js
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
		alt: "Blue Ram in the shop",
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
		a: "Chesapeake, Virginia Beach, Norfolk, Portsmouth, Hampton, and portions of North Carolina. Home, work, or an apartment lot. Send the address when you book and we will confirm we can reach it."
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
var styles_default = "/assets/styles-DFO37Iz0.css";
var Route$4 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Mobile Auto Detailing & Ceramic Coating in Chesapeake, VA | Rhino Rides" },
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
				type: "image/svg+xml",
				href: "/favicon.svg"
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
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify(localBusinessJsonLd)
		}, { children: webMcpBootstrap() }]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$3 = () => import("./routes-JC37ifts.mjs");
var Route$3 = createFileRoute("/")({
	component: lazyRouteComponent($$splitComponentImporter$3, "component"),
	head: () => ({
		meta: [
			{ title: "Mobile Auto Detailing & Ceramic Coating in Chesapeake, VA | Rhino Rides" },
			{
				name: "description",
				content: "Rhino Rides Mobile Auto Detailing and Ceramic Coating in Chesapeake, VA. Calls every day, 8 am-8 pm. Detailing Saturday & Sunday, 8 am-8 pm. Call 757.276.1298."
			},
			{
				property: "og:title",
				content: "Mobile Auto Detailing & Ceramic Coating in Chesapeake, VA | Rhino Rides"
			},
			{
				property: "og:description",
				content: "Veteran-owned mobile detailing and ceramic coating in Chesapeake, Virginia Beach, Norfolk, Portsmouth, and Hampton."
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
var $$splitComponentImporter$2 = () => import("./about-BkXe4VsF.mjs");
var Route$2 = createFileRoute("/about")({
	component: lazyRouteComponent($$splitComponentImporter$2, "component"),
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
var $$splitComponentImporter$1 = () => import("./contact-DUM2OQO5.mjs");
var Route$1 = createFileRoute("/contact")({
	component: lazyRouteComponent($$splitComponentImporter$1, "component"),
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
var $$splitComponentImporter = () => import("./terms-BOFiAT-_.mjs");
var Route = createFileRoute("/terms")({
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	head: () => ({
		meta: [{ title: "Terms | Rhino Rides" }, {
			name: "description",
			content: "Booking terms for Rhino Rides mobile detailing. 24-hour cancellation notice, payment when the job is done, and a 48-hour window to make it right."
		}],
		links: [{
			rel: "canonical",
			href: "https://rhinoridesllc.com/terms"
		}]
	})
});
var rootRouteChildren = {
	IndexRoute: Route$3.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$4
	}),
	AboutRoute: Route$2.update({
		id: "/about",
		path: "/about",
		getParentRoute: () => Route$4
	}),
	ContactRoute: Route$1.update({
		id: "/contact",
		path: "/contact",
		getParentRoute: () => Route$4
	}),
	TermsRoute: Route.update({
		id: "/terms",
		path: "/terms",
		getParentRoute: () => Route$4
	})
};
var routeTree = Route$4._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
export { SOCIALS as _, CERAMIC_POINTS as a, FAQS as c, PACKAGES as d, PHONE_DISPLAY as f, SIZES as g, REVIEWS as h, AREAS as i, GOOGLE_REVIEWS as l, POLICIES as m, ADDONS as n, EMAIL as o, PHONE_TEL as p, ADDRESS as r, EMAIL_MAILTO as s, router_exports as t, HOURS_LINE as u, WORK as v, formatPrice as y };
