import { i as __toESM } from "../_runtime.mjs";
import { n as SiteHeader, t as SiteFooter } from "./site-chrome-bqtDCG_d.mjs";
import { E as parseLegalSource } from "./router-CrNPoZob.mjs";
import { qt as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/legal-page-ZgXG0-Y2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var LINK_PATTERN = /<a href="([^"]+)">([^<]+)<\/a>/g;
function renderInline(text) {
	const nodes = [];
	let lastIndex = 0;
	let match;
	const pattern = new RegExp(LINK_PATTERN);
	while (match = pattern.exec(text)) {
		if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index));
		nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			href: match[1],
			className: "font-semibold text-fg underline-offset-4 hover:underline",
			children: match[2]
		}, `${match[1]}-${match.index}`));
		lastIndex = match.index + match[0].length;
	}
	if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
	return nodes;
}
function LegalPageView({ page }) {
	const { title, blocks } = parseLegalSource(page.source);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto max-w-3xl px-4 py-14",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold tracking-widest text-primary uppercase",
						children: page.eyebrow
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 font-display text-4xl tracking-tight uppercase sm:text-5xl",
						children: title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 space-y-4 text-muted",
						children: blocks.map((block, index) => {
							if (block.type === "updated") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm italic",
								children: block.text
							}, index);
							if (block.type === "h2") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "pt-4 font-display text-2xl tracking-tight text-fg uppercase sm:text-3xl",
								children: block.text
							}, index);
							if (block.type === "ul") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "list-disc space-y-3 pl-5",
								children: block.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: renderInline(item) }, item))
							}, index);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: renderInline(block.text).map((node, nodeIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: node }, nodeIndex)) }, index);
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
export { LegalPageView as t };
