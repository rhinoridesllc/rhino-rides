import { n as SiteHeader, t as SiteFooter } from "./site-chrome-D49cVKNF.mjs";
import { g as HOURS_LINE } from "./router-BwQ-0vu2.mjs";
import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/about-C0-tE-1p.js
var import_jsx_runtime = require_jsx_runtime();
function AboutPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto max-w-3xl px-4 py-14",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold tracking-widest text-primary uppercase",
						children: "Veteran owned"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 font-display text-4xl tracking-tight uppercase sm:text-5xl",
						children: "About Rhino Rides"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 text-lg text-muted",
						children: "Rhino Rides LLC is a veteran-owned mobile auto detailing and ceramic coating company in Chesapeake, Virginia. We are local, not a franchise."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-muted",
						children: "We come to the driveway, the work lot, or an apartment while you are on shift, at the yard, or home with the kids. You can also drop the car at our garage in Chesapeake. We shuttle both ways."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 text-muted",
						children: ["Service covers Chesapeake, Virginia Beach, Norfolk, Portsmouth, Hampton, Suffolk, and portions of North Carolina. ", HOURS_LINE]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-sm font-semibold tracking-widest text-muted uppercase",
						children: "Detailed. Convenient. Professional."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
export { AboutPage as component };
