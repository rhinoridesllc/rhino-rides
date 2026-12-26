import { n as SiteHeader, t as SiteFooter } from "./site-chrome-pyhSMsmJ.mjs";
import { m as POLICIES } from "./router-DZp6HH6F.mjs";
import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/terms-BOFiAT-_.js
var import_jsx_runtime = require_jsx_runtime();
function TermsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto max-w-3xl px-4 py-14",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold tracking-widest text-primary uppercase",
						children: "Booking"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 font-display text-4xl tracking-tight uppercase sm:text-5xl",
						children: "Terms"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-6 list-disc space-y-3 pl-5 text-muted",
						children: [POLICIES.map((policy) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: policy }, policy)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Rhino Refresh is available for vehicles serviced with a Rhino Reset, Rhino Recharge, or Rhino Refresh within the last 90 days, or newer vehicles in maintained condition. Steam cleaning and leather conditioning are available as add-ons or included in Rhino Reset. Pet hair and sand may incur an additional charge." })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
export { TermsPage as component };
