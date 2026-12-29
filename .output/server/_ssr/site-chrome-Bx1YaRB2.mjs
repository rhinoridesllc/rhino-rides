import { i as __toESM } from "../_runtime.mjs";
import { C as SOCIALS, f as EMAIL, g as HOURS_LINE, p as EMAIL_MAILTO, v as PHONE_DISPLAY, y as PHONE_TEL } from "./router-DwWSVjew.mjs";
import { qt as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Phone, s as Menu, t as X } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/site-chrome-Bx1YaRB2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var LINKS = [
	{
		href: "#packages",
		label: "Packages"
	},
	{
		href: "#work",
		label: "Work"
	},
	{
		href: "#ceramic",
		label: "Ceramic"
	},
	{
		href: "#reviews",
		label: "Reviews"
	},
	{
		href: "#area",
		label: "Service areas"
	},
	{
		href: "#faq",
		label: "FAQs"
	}
];
function SiteHeader({ overlay = false }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!overlay) return;
		const onScroll = () => setScrolled(window.scrollY > 24);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, [overlay]);
	const solid = !overlay || scrolled || open;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: overlay ? `fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${solid ? "border-b border-border bg-bg/95 backdrop-blur" : "border-b border-transparent bg-black/25 backdrop-blur-[2px]"}` : "sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#top",
					className: "flex items-center gap-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/brand/logo-mark.png",
						alt: "Rhino Rides",
						className: "h-[6.75rem] w-auto"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "hidden items-center gap-4 text-sm font-semibold lg:flex",
					children: [
						LINKS.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: link.href,
							className: overlay && !solid ? "text-white hover:text-white" : "text-muted hover:text-fg",
							children: link.label
						}, link.href)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: PHONE_TEL,
							className: "inline-flex items-center gap-2 text-fg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
								className: "size-4 text-primary",
								"aria-hidden": "true"
							}), PHONE_DISPLAY]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#packages",
							className: "inline-flex min-h-11 items-center rounded-md bg-primary px-4 font-bold tracking-wide text-primary-ink uppercase",
							children: "Book now"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: `inline-flex size-11 items-center justify-center rounded-md border lg:hidden ${overlay && !solid ? "border-white/40 text-white" : "border-border"}`,
					"aria-expanded": open,
					"aria-label": open ? "Close menu" : "Open menu",
					onClick: () => setOpen((value) => !value),
					children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
				})
			]
		}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			className: "flex flex-col gap-1 border-t border-border px-4 py-3 lg:hidden",
			children: [
				LINKS.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: link.href,
					className: "min-h-11 py-2 font-semibold",
					onClick: () => setOpen(false),
					children: link.label
				}, link.href)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: PHONE_TEL,
					className: "min-h-11 py-2 font-semibold",
					children: PHONE_DISPLAY
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#packages",
					className: "mt-2 inline-flex min-h-12 items-center justify-center rounded-md bg-primary font-bold tracking-wide text-primary-ink uppercase",
					onClick: () => setOpen(false),
					children: "Book now"
				})
			]
		}) : null]
	});
}
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		id: "contact",
		className: "scroll-mt-20 border-t border-border",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/brand/logo-mark.png",
						alt: "Rhino Rides",
						className: "mb-3 h-[7.875rem] w-auto"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold tracking-widest text-muted uppercase",
						children: "Mobile auto detailing · Hampton Roads"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 flex flex-wrap gap-x-4 gap-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: PHONE_TEL,
							className: "text-fg",
							children: PHONE_DISPLAY
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: EMAIL_MAILTO,
							className: "text-fg",
							children: EMAIL
						})]
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold tracking-wide uppercase",
						children: "Hours of operation"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted",
						children: HOURS_LINE
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/policies",
						className: "mt-4 inline-flex text-sm font-semibold text-fg",
						children: "Policies"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						"aria-label": "Company",
						className: "mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/about",
								className: "text-fg",
								children: "About"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/contact",
								className: "text-fg",
								children: "Contact"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/terms",
								className: "text-fg",
								children: "Terms"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/policies/privacy",
								className: "text-fg",
								children: "Privacy"
							})
						]
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold tracking-wide uppercase",
					children: "Find us"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 space-y-1 text-sm",
					children: SOCIALS.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: link.href,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "text-muted hover:text-fg",
						children: link.label
					}) }, link.label))
				})] })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "border-t border-border px-4 py-4 text-center text-xs text-muted",
			children: "Copyright © 2026 Rhino Rides - Auto Detailing Services. All rights reserved."
		})]
	});
}
export { SiteHeader as n, SiteFooter as t };
