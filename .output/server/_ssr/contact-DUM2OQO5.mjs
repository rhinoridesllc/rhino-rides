import { n as SiteHeader, t as SiteFooter } from "./site-chrome-pyhSMsmJ.mjs";
import { f as PHONE_DISPLAY, o as EMAIL, p as PHONE_TEL, r as ADDRESS, s as EMAIL_MAILTO, u as HOURS_LINE } from "./router-DZp6HH6F.mjs";
import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/contact-DUM2OQO5.js
var import_jsx_runtime = require_jsx_runtime();
function ContactPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto max-w-3xl px-4 py-14",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold tracking-widest text-primary uppercase",
						children: "Chesapeake, VA"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 font-display text-4xl tracking-tight uppercase sm:text-5xl",
						children: "Contact Rhino Rides"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-6 space-y-3 text-lg",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"Phone:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: PHONE_TEL,
									className: "font-semibold text-fg",
									children: PHONE_DISPLAY
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"Email:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: EMAIL_MAILTO,
									className: "font-semibold text-fg",
									children: EMAIL
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"Address: ",
								ADDRESS.street,
								", ",
								ADDRESS.city,
								", ",
								ADDRESS.region,
								" ",
								ADDRESS.postal
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["Hours: ", HOURS_LINE] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "mt-8 grid gap-3",
						action: EMAIL_MAILTO,
						method: "post",
						encType: "text/plain",
						toolname: "request_quote",
						tooldescription: "Send a detailing question to Rhino Rides by email.",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "grid gap-1 text-sm font-semibold",
							children: ["Your message", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								name: "message",
								required: true,
								rows: 4,
								className: "rounded-md border border-border bg-surface px-3 py-2 font-normal text-fg"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "inline-flex min-h-12 items-center justify-center rounded-md bg-primary px-6 font-bold tracking-wide text-primary-ink uppercase",
							children: "Email us"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
export { ContactPage as component };
