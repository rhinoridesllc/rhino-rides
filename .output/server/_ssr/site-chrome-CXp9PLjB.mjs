import { i as __toESM } from "../_runtime.mjs";
import { C as SOCIALS, f as EMAIL, g as HOURS_LINE, p as EMAIL_MAILTO, v as PHONE_DISPLAY, y as PHONE_TEL } from "./router-BiDtXUI1.mjs";
import { qt as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as Menu, l as Instagram, n as X, o as Phone, t as Youtube, u as Facebook } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/site-chrome-CXp9PLjB.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function isHomePath(pathname = window.location.pathname) {
	return (pathname.replace(/\/+$/, "") || "/") === "/";
}
function prefersReducedMotion() {
	return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function headerOffset() {
	const header = document.querySelector("header");
	return header ? Math.ceil(header.getBoundingClientRect().height) : 0;
}
function scrollToSection(target) {
	const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset());
	window.scrollTo({
		top,
		behavior: prefersReducedMotion() ? "auto" : "smooth"
	});
}
function scrollToHash(hash) {
	const id = decodeURIComponent(hash.replace(/^#/, ""));
	if (!id || id === "top") {
		window.scrollTo({
			top: 0,
			behavior: prefersReducedMotion() ? "auto" : "smooth"
		});
		return true;
	}
	const target = document.getElementById(id);
	if (!target) return false;
	scrollToSection(target);
	return true;
}
/** Homepage section links only. Real pages such as /policies stay untouched. */
function homeSectionId(href) {
	let url;
	try {
		url = new URL(href, window.location.origin);
	} catch {
		return null;
	}
	if (url.origin !== window.location.origin) return null;
	if ((url.pathname.replace(/\/+$/, "") || "/") !== "/") return null;
	if (!url.hash) return null;
	return decodeURIComponent(url.hash.slice(1));
}
var FOOTER_ICON_ORDER = [
	"Facebook",
	"Instagram",
	"YouTube",
	"Yelp"
];
function YelpIcon({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		className,
		fill: "currentColor",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m7.6885 15.1415-3.6715.8483c-.3769.0871-.755.183-1.1452.155-.2611-.0188-.5122-.0414-.7606-.213a1.179 1.179 0 0 1-.331-.3594c-.3486-.5519-.3656-1.3661-.3697-2.0004a6.2874 6.2874 0 0 1 .3314-2.0642 1.857 1.857 0 0 1 .1073-.2474 2.3426 2.3426 0 0 1 .1255-.2165 2.4572 2.4572 0 0 1 .1563-.1975 1.1736 1.1736 0 0 1 .399-.2831 1.082 1.082 0 0 1 .4592-.0837c.2355.0016.5139.052.91.1734.0555.0191.1237.0382.1856.0572.3277.1013.7048.2404 1.1499.3987.6863.2404 1.3663.487 2.0463.7397l1.2117.4423c.2217.0807.4363.18.6412.297.174.0984.3273.2298.4512.387a1.217 1.217 0 0 1 .192.4309 1.2205 1.2205 0 0 1-.872 1.4522c-.0468.0151-.0852.0239-.1085.0293l-1.105.2553-.0031-.001zM18.8208 7.565a1.8506 1.8506 0 0 0-.2042-.1754 2.4082 2.4082 0 0 0-.2077-.1394 2.3607 2.3607 0 0 0-.2269-.109 1.1705 1.1705 0 0 0-.482-.0796 1.0862 1.0862 0 0 0-.4498.1263c-.2107.1048-.4388.2732-.742.5551-.042.0417-.0947.0886-.142.133-.2502.2351-.5286.5252-.8599.863a114.6363 114.6363 0 0 0-1.5166 1.5629l-.8962.9293a4.1897 4.1897 0 0 0-.4466.5483 1.541 1.541 0 0 0-.2364.5459 1.2199 1.2199 0 0 0 .0107.4518l.0046.02a1.218 1.218 0 0 0 1.4184.923 1.162 1.162 0 0 0 .1105-.0213l4.7781-1.104c.3766-.087.7587-.1667 1.097-.3631.2269-.1316.4428-.262.5909-.5252a1.1793 1.1793 0 0 0 .1405-.4683c.0733-.6512-.2668-1.3908-.5403-1.963a6.2792 6.2792 0 0 0-1.2001-1.7103zM8.9703.0754a8.6724 8.6724 0 0 0-.83.1564c-.2754.066-.548.1383-.8146.2236-.868.2844-2.0884.8063-2.295 1.8065-.1165.5655.1595 1.1439.3737 1.66.2595.6254.614 1.1889.9373 1.7777.8543 1.5545 1.7245 3.0993 2.5922 4.6457.259.4617.5416 1.0464 1.043 1.2856a1.058 1.058 0 0 0 .1013.0383c.2248.0851.4699.1016.7041.0471a4.3015 4.3015 0 0 0 .0418-.0097 1.2136 1.2136 0 0 0 .5658-.3397 1.1033 1.1033 0 0 0 .079-.0822c.3463-.435.3454-1.0833.3764-1.6134.1042-1.771.2139-3.5423.3009-5.3142.0332-.6712.1055-1.3333.0655-2.0096-.0328-.5579-.0368-1.1984-.3891-1.6563-.6218-.8073-1.9476-.741-2.8523-.6158zm2.084 15.9505a1.1053 1.1053 0 0 0-1.2306-.4145 1.1398 1.1398 0 0 0-.1526.0633 1.4806 1.4806 0 0 0-.2171.1354c-.1992.1475-.3668.3392-.5196.5315-.0386.049-.074.1143-.12.1562l-.7686 1.0573a113.9168 113.9168 0 0 0-1.2913 1.789c-.278.3895-.5184.7184-.7083 1.0094-.036.0547-.0734.116-.1075.1647-.2277.3522-.3566.6092-.4228.8381a1.0945 1.0945 0 0 0-.046.4721c.0211.1655.0768.3246.1635.467.046.0715.0957.1406.1487.207a2.334 2.334 0 0 0 .1754.1825 1.843 1.843 0 0 0 .2108.1732c.5304.369 1.1112.6342 1.722.8391a6.0958 6.0958 0 0 0 1.5716.3004c.091.0046.1821.0025.2728-.006a2.3878 2.3878 0 0 0 .2506-.0351 2.3862 2.3862 0 0 0 .2447-.071 1.1927 1.1927 0 0 0 .4175-.2658c.1127-.113.1994-.249.2541-.3989.0889-.2214.1473-.5026.1857-.92.0034-.0593.0118-.1305.0177-.1958.0304-.3463.0443-.7531.0666-1.2315.0375-.7357.067-1.4681.0903-2.2026 0 0 .0495-1.3053.0494-1.306.0113-.3008.002-.6342-.0814-.9336a1.396 1.396 0 0 0-.1756-.4054zm8.6754 2.0439c-.1605-.176-.3878-.3514-.7462-.5682-.0518-.0288-.1124-.0674-.1684-.1009-.2985-.1795-.658-.3684-1.078-.5965a120.7615 120.7615 0 0 0-1.9427-1.042l-1.1515-.6107c-.0597-.0175-.1203-.0607-.1766-.0878-.2212-.1058-.4558-.2045-.6992-.2498a1.4915 1.4915 0 0 0-.2545-.0265 1.1527 1.1527 0 0 0-.1648.01 1.1077 1.1077 0 0 0-.9227.9133 1.4186 1.4186 0 0 0 .0159.439c.0563.3065.1932.6096.3346.875l.615 1.1526c.3422.65.6884 1.2963 1.0435 1.9406.229.4202.4196.7799.5982 1.078.0338.056.0721.1163.1011.1682.2173.3584.392.584.569.7458.1146.1107.252.195.4026.247.1583.0525.326.071.4919.0546a2.368 2.368 0 0 0 .251-.0435c.0817-.022.1622-.048.241-.0784a1.863 1.863 0 0 0 .2475-.1143 6.1018 6.1018 0 0 0 1.2818-.9597c.4596-.4522.8659-.9454 1.182-1.51.044-.08.0819-.163.1138-.2483a2.49 2.49 0 0 0 .0773-.2411c.0186-.083.033-.1669.0429-.2513a1.188 1.188 0 0 0-.0565-.491 1.0933 1.0933 0 0 0-.248-.4041" })
	});
}
function footerIcon(label) {
	if (label === "Facebook") return Facebook;
	if (label === "Instagram") return Instagram;
	if (label === "YouTube") return Youtube;
	return null;
}
var LINKS = [
	{
		href: "/#packages",
		label: "Packages"
	},
	{
		href: "/#work",
		label: "Work"
	},
	{
		href: "/#ceramic",
		label: "Ceramic"
	},
	{
		href: "/#reviews",
		label: "Reviews"
	},
	{
		href: "/#area",
		label: "Service areas"
	},
	{
		href: "/#faq",
		label: "FAQs"
	}
];
function onHomeSectionClick(event) {
	if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
	const id = homeSectionId(event.currentTarget.getAttribute("href") ?? "");
	if (!id || !isHomePath() || !document.getElementById(id)) return;
	event.preventDefault();
	if (window.location.hash !== `#${id}`) history.pushState(null, "", `/#${id}`);
	scrollToHash(id);
}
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
	(0, import_react.useEffect)(() => {
		const onClick = (event) => {
			if (event.defaultPrevented || event.button !== 0) return;
			if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
			const node = event.target;
			if (!(node instanceof Element)) return;
			const link = node.closest("a");
			if (!link || link.target === "_blank" || !isHomePath()) return;
			const href = link.getAttribute("href") ?? "";
			if (href === "/") {
				event.preventDefault();
				if (window.location.hash) history.pushState(null, "", "/");
				window.scrollTo({
					top: 0,
					behavior: prefersReducedMotion() ? "auto" : "smooth"
				});
				return;
			}
			const id = homeSectionId(href);
			if (!id || !document.getElementById(id)) return;
			event.preventDefault();
			if (window.location.hash !== `#${id}`) history.pushState(null, "", `/#${id}`);
			scrollToHash(id);
		};
		document.addEventListener("click", onClick);
		return () => document.removeEventListener("click", onClick);
	}, []);
	const solid = !overlay || scrolled || open;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: overlay ? `fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${solid ? "border-b border-border bg-bg/95 backdrop-blur" : "border-b border-transparent bg-black/25 backdrop-blur-[2px]"}` : "sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "/",
					className: "flex items-center gap-2",
					onClick: () => setOpen(false),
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
							onClick: onHomeSectionClick,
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
							href: "/#packages",
							onClick: onHomeSectionClick,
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
					onClick: (event) => {
						setOpen(false);
						onHomeSectionClick(event);
					},
					children: link.label
				}, link.href)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: PHONE_TEL,
					className: "min-h-11 py-2 font-semibold",
					onClick: () => setOpen(false),
					children: PHONE_DISPLAY
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "/#packages",
					className: "mt-2 inline-flex min-h-12 items-center justify-center rounded-md bg-primary font-bold tracking-wide text-primary-ink uppercase",
					onClick: (event) => {
						setOpen(false);
						onHomeSectionClick(event);
					},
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "mb-3 inline-flex",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/brand/logo-mark.png",
							alt: "Rhino Rides",
							className: "h-[7.875rem] w-auto"
						})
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
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold tracking-wide uppercase",
						children: "Find us"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 flex flex-wrap items-center gap-3",
						children: FOOTER_ICON_ORDER.map((label) => {
							const link = SOCIALS.find((item) => item.label === label);
							if (!link) return null;
							const Icon = footerIcon(label);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: link.href,
								target: "_blank",
								rel: "noopener noreferrer",
								"aria-label": `Rhino Rides on ${link.label}`,
								className: "inline-flex size-8 items-center justify-center text-muted hover:text-fg",
								children: Icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									className: "size-5",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(YelpIcon, { className: "size-5" })
							}) }, link.label);
						})
					}),
					SOCIALS.filter((link) => link.label === "Google").map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: link.href,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "mt-3 inline-flex text-sm text-muted hover:text-fg",
						children: link.label
					}, link.label))
				] })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "border-t border-border px-4 py-4 text-center text-xs text-muted",
			children: "Copyright © 2026 Rhino Rides - Auto Detailing Services. All rights reserved."
		})]
	});
}
export { SiteHeader as n, scrollToHash as r, SiteFooter as t };
