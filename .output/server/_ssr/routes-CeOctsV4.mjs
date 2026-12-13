import { i as __toESM } from "../_runtime.mjs";
import { _ as SOCIALS, a as CERAMIC_POINTS, c as FAQS, d as PACKAGES, f as PHONE_DISPLAY, g as SIZES, h as REVIEWS, i as BOOK_URL, l as GOOGLE_REVIEWS, m as POLICIES, n as ADDONS, o as EMAIL, p as PHONE_TEL, r as AREAS, s as EMAIL_MAILTO, u as HOURS_LINE, v as WORK, y as formatPrice } from "./router-CSWGrcaQ.mjs";
import { Ht as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Phone, c as ChevronLeft, i as Sparkles, o as Menu, r as Star, s as ChevronRight, t as X } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-CeOctsV4.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SizePicker({ size, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "radiogroup",
		"aria-label": "Vehicle size",
		className: "grid grid-cols-2 gap-2 sm:grid-cols-4",
		children: SIZES.map((option) => {
			const selected = option.key === size;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				role: "radio",
				"aria-checked": selected,
				onClick: () => onChange(option.key),
				className: "min-h-12 rounded-md border px-3 text-sm font-semibold transition-colors duration-200 " + (selected ? "border-primary bg-primary text-primary-ink" : "border-border bg-surface text-fg hover:border-primary"),
				children: option.label
			}, option.key);
		})
	});
}
function PricingCard({ pkg, size }) {
	const price = pkg.prices[size];
	const sizeLabel = SIZES.find((option) => option.key === size)?.label ?? "Small";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		id: pkg.id,
		className: "relative flex scroll-mt-24 flex-col overflow-hidden rounded-[var(--radius-card)] border bg-surface transition-colors duration-200 hover:border-primary " + (pkg.ribbon ? "border-primary" : "border-border"),
		children: [pkg.ribbon ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "bg-primary px-4 py-2 text-center text-xs font-bold tracking-widest text-primary-ink uppercase",
			children: ["Our pick · ", pkg.ribbon]
		}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-1 flex-col gap-4 p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-3xl tracking-wide uppercase",
					children: pkg.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold tracking-wide text-primary uppercase",
					children: pkg.subtitle
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: pkg.blurb
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold tracking-widest text-muted uppercase",
					children: "Starting at"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-6xl leading-none text-primary",
					children: formatPrice(price)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						"for a ",
						sizeLabel.toLowerCase(),
						" vehicle"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: pkg.image,
					alt: `${pkg.name}: what’s included`,
					className: "w-full rounded-md border border-border"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: BOOK_URL,
					target: "_blank",
					rel: "noopener noreferrer",
					className: "mt-auto inline-flex min-h-12 items-center justify-center rounded-md bg-primary px-4 text-sm font-bold tracking-wide text-primary-ink uppercase transition-transform duration-200 hover:-translate-y-0.5",
					children: ["Book ", pkg.name]
				})
			]
		})]
	});
}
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
function SiteHeader() {
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur",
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
							className: "text-muted hover:text-fg",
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
							href: BOOK_URL,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "inline-flex min-h-11 items-center rounded-md bg-primary px-4 font-bold tracking-wide text-primary-ink uppercase",
							children: "Book now"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "inline-flex size-11 items-center justify-center rounded-md border border-border lg:hidden",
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
					href: BOOK_URL,
					target: "_blank",
					rel: "noopener noreferrer",
					className: "mt-2 inline-flex min-h-12 items-center justify-center rounded-md bg-primary font-bold tracking-wide text-primary-ink uppercase",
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
						href: "#policies",
						className: "mt-4 inline-flex text-sm font-semibold text-fg",
						children: "Policies"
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
function WorkGallery() {
	const [index, setIndex] = (0, import_react.useState)(0);
	const [paused, setPaused] = (0, import_react.useState)(false);
	const [hovering, setHovering] = (0, import_react.useState)(false);
	const slide = WORK[index];
	const hold = paused || hovering;
	(0, import_react.useEffect)(() => {
		if (hold) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const id = window.setInterval(() => {
			setIndex((current) => (current + 1) % WORK.length);
		}, 5e3);
		return () => window.clearInterval(id);
	}, [hold, index]);
	function step(direction) {
		setIndex((current) => (current + direction + WORK.length) % WORK.length);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "work",
		className: "scroll-mt-20 border-b border-border py-16",
		"aria-roledescription": "carousel",
		"aria-label": "Previous work",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-end justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold tracking-widest text-primary uppercase",
						children: "The work"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 font-display text-4xl tracking-tight uppercase sm:text-5xl",
						children: "Cars we have already finished"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: GOOGLE_REVIEWS,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "text-sm font-semibold underline decoration-primary",
						children: "See them on Google"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mt-8 overflow-hidden rounded-[var(--radius-card)] border border-border",
					onMouseEnter: () => setHovering(true),
					onMouseLeave: () => setHovering(false),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: slide.src,
							alt: slide.alt,
							className: "aspect-[16/10] w-full object-cover"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "absolute bottom-0 left-0 bg-bg/80 px-3 py-2 text-sm font-semibold",
							children: slide.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => step(-1),
							"aria-label": "Previous photo",
							className: "absolute top-1/2 left-3 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-md bg-bg/80",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => step(1),
							"aria-label": "Next photo",
							className: "absolute top-1/2 right-3 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-md bg-bg/80",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-5" })
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex gap-2",
						role: "tablist",
						"aria-label": "Photos",
						children: WORK.map((photo, photoIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							role: "tab",
							"aria-selected": photoIndex === index,
							"aria-label": photo.label,
							onClick: () => setIndex(photoIndex),
							className: "size-2.5 rounded-full " + (photoIndex === index ? "bg-primary" : "bg-border")
						}, photo.src))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setPaused((value) => !value),
						className: "text-sm font-semibold text-muted",
						children: paused ? "Play" : "Pause"
					})]
				})
			]
		})
	});
}
var STEPS = [
	{
		title: "See the price, then book",
		body: "Pick the package and the vehicle size. The number on the card is the number. No tunnel-wash menu, no surprise at the end."
	},
	{
		title: "We come to the car",
		body: "Driveway, work lot, or apartment. You can be on shift, at the yard, or inside with the kids. Leave the keys where we can get them."
	},
	{
		title: "Handed back finished",
		body: "Washed, clayed, and sealed by hand. Interiors get the sand, the vents, and the glass. Ceramic is a longer day, and we say so up front."
	}
];
var LOCAL = [
	{
		title: "Salt film",
		body: "If you cross the bridge-tunnels or park near the water, the paint hazes. A hand wash and a sealant take that film off before it etches."
	},
	{
		title: "Pine pollen",
		body: "Every spring the cars in Chesapeake and Virginia Beach turn yellow. It is acidic. Waiting until it rains is how it stains."
	},
	{
		title: "Beach sand",
		body: "Oceanfront, Sandbridge, the Outer Banks. It ends up in the carpet and the seat rails. Tell us if it is a beach week so we block enough time."
	},
	{
		title: "A hot cabin",
		body: "July in a closed car holds crumbs, dog hair, and that smell. Cabin Comfort is the interior. Rhino Reset does the whole vehicle."
	}
];
function Home() {
	const [size, setSize] = (0, import_react.useState)("small");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		id: "top",
		className: "min-h-screen bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "border-b border-border",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold tracking-widest text-primary uppercase",
									children: "Veteran owned · Hampton Roads"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "mt-3 max-w-xl font-display text-4xl leading-none tracking-tight uppercase sm:text-6xl",
									children: "Mobile car detailing in Hampton Roads"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-5 max-w-md text-lg text-muted",
									children: "Salt air, pine pollen, and beach sand do not wait for your day off. We come to the driveway while you are on shift, at the yard, or home with the kids."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-8 flex flex-col gap-3 sm:flex-row",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: BOOK_URL,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "inline-flex min-h-12 items-center justify-center rounded-md bg-primary px-6 font-bold tracking-wide text-primary-ink uppercase",
										children: "Book now"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "#packages",
										className: "inline-flex min-h-12 items-center justify-center rounded-md border border-border px-6 font-semibold",
										children: "See the prices"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 text-sm text-muted",
									children: "Detailed. Convenient. Professional."
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/media/cybertruck.jpg",
							alt: "Rhino Rides red Cybertruck",
							className: "min-w-0 aspect-[16/10] w-full rounded-[var(--radius-card)] border border-border object-cover"
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "border-b border-border",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mx-auto grid max-w-6xl gap-px bg-border sm:grid-cols-3",
						children: [
							{
								k: "Excellent",
								v: "162 Google reviews"
							},
							{
								k: "Veteran owned",
								v: "Local, not a franchise"
							},
							{
								k: "Hours",
								v: HOURS_LINE
							}
						].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "bg-bg px-4 py-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-2xl tracking-wide uppercase",
								children: item.k
							}), item.k === "Excellent" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 flex items-center gap-2 text-sm text-muted",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-flex gap-0.5 text-primary",
									"aria-label": "5 stars",
									children: Array.from({ length: 5 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
										className: "size-4 fill-primary",
										"aria-hidden": "true"
									}, index))
								}), item.v]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: item.v
							})]
						}, item.k))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "process",
					className: "scroll-mt-20 py-16",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-6xl px-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-4xl tracking-tight uppercase sm:text-5xl",
								children: "How it works"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 max-w-xl text-muted",
								children: "No wash line. No waiting room. No guessing what it costs."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
								className: "mt-8 grid gap-4 md:grid-cols-3",
								children: STEPS.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "rounded-[var(--radius-card)] border border-border bg-surface p-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-display text-3xl text-primary",
											children: ["0", index + 1]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-2 font-semibold",
											children: step.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-sm text-muted",
											children: step.body
										})
									]
								}, step.title))
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "border-y border-border bg-surface py-16",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-6xl px-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-4xl tracking-tight uppercase sm:text-5xl",
							children: "This climate is hard on a car"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-8 grid gap-4 sm:grid-cols-2",
							children: LOCAL.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-[var(--radius-card)] border border-border bg-bg p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-semibold",
									children: item.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-muted",
									children: item.body
								})]
							}, item.title))
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "packages",
					className: "scroll-mt-20 py-16 md:py-20",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-6xl px-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold tracking-widest text-primary uppercase",
								children: "Upfront pricing"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-2 font-display text-4xl tracking-tight uppercase sm:text-5xl",
								children: "Pick the size. See the price."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 max-w-xl text-muted",
								children: "One size for every package. Small is a sedan. Medium is most crossovers. Large is a three-row, a full-size truck, or a minivan. Extra large is a big van or heavy truck."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SizePicker, {
									size,
									onChange: setSize
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-10 grid gap-6 lg:grid-cols-2",
								children: PACKAGES.map((pkg) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PricingCard, {
									pkg,
									size
								}, pkg.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-12",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-3xl tracking-tight uppercase",
										children: "Add-ons"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-4 divide-y divide-border border-y border-border",
										children: ADDONS.map((addon) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: addon.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-primary",
												children: addon.price
											})]
										}, addon.name))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-4 flex items-center gap-2 text-sm text-muted",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
											viewBox: "0 0 19 10",
											className: "h-3.5 w-[1.66rem] shrink-0",
											"aria-hidden": "true",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
													width: "19",
													height: "10",
													fill: "#fff"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
													width: "19",
													height: "0.77",
													y: "0",
													fill: "#B22234"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
													width: "19",
													height: "0.77",
													y: "1.54",
													fill: "#B22234"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
													width: "19",
													height: "0.77",
													y: "3.08",
													fill: "#B22234"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
													width: "19",
													height: "0.77",
													y: "4.62",
													fill: "#B22234"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
													width: "19",
													height: "0.77",
													y: "6.15",
													fill: "#B22234"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
													width: "19",
													height: "0.77",
													y: "7.69",
													fill: "#B22234"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
													width: "19",
													height: "0.77",
													y: "9.23",
													fill: "#B22234"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
													width: "7.6",
													height: "5.38",
													fill: "#3C3B6E"
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Military discount available. Mention it when you book." })]
									})
								]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "ceramic",
					className: "scroll-mt-20 border-y border-border bg-surface py-16",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto grid max-w-6xl items-center gap-8 px-4 md:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold tracking-widest text-primary uppercase",
									children: "If the car lives outside"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-2 font-display text-4xl tracking-tight uppercase sm:text-5xl",
									children: "What is ceramic coating?"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 text-muted",
									children: "A hard layer on the paint. Around here it earns its keep against salt, UV, and the yellow dust that sticks every April."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-6 space-y-3 text-sm",
									children: CERAMIC_POINTS.map((point) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
											className: "mt-0.5 size-4 shrink-0 text-primary",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: point })]
									}, point))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#recharge",
									className: "mt-6 inline-flex min-h-12 items-center justify-center rounded-md bg-primary px-5 font-bold tracking-wide text-primary-ink uppercase",
									children: "See Rhino Recharge"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/media/ceramic.jpg",
							alt: "Ceramic coating being applied by hand",
							className: "min-w-0 w-full rounded-[var(--radius-card)] border border-border object-cover"
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "area",
					className: "scroll-mt-20 py-16",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-6xl px-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold tracking-widest text-primary uppercase",
								children: "Service areas"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-2 font-display text-4xl tracking-tight uppercase sm:text-5xl",
								children: "We roll across the water"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 max-w-xl text-muted",
								children: "From Greenbrier and Great Bridge to the Oceanfront, Ghent, Olde Towne, and Phoebus. If you are over the line in North Carolina, ask. We already go."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-8 grid grid-cols-2 gap-4 md:grid-cols-3",
								children: AREAS.map((area) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: area.image,
										alt: area.name,
										className: "aspect-[4/3] w-full rounded-[var(--radius-card)] border border-border object-cover"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm font-semibold",
										children: area.name
									})]
								}, area.name))
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkGallery, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "reviews",
					className: "scroll-mt-20 border-t border-border bg-surface py-16",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-6xl px-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-end justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "inline-flex items-center gap-2 text-sm font-semibold tracking-widest text-primary uppercase",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
										className: "size-4 fill-primary",
										"aria-hidden": "true"
									}), "Neighbors, not a script"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-2 font-display text-4xl tracking-tight uppercase sm:text-5xl",
									children: "Excellent on Google"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2 flex items-center gap-2 text-sm text-muted",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "inline-flex gap-0.5 text-primary",
										"aria-label": "5 stars",
										children: Array.from({ length: 5 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
											className: "size-4 fill-primary",
											"aria-hidden": "true"
										}, index))
									}), "Based on 162 reviews"]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: GOOGLE_REVIEWS,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "text-sm font-semibold underline decoration-primary",
								children: "Read them on Google"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-8 grid gap-4 md:grid-cols-2",
							children: REVIEWS.map((review) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-[var(--radius-card)] border border-border bg-bg p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm",
									children: review.quote
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm font-semibold",
									children: review.name
								})]
							}, review.name))
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "faq",
					className: "scroll-mt-20 py-16",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-3xl px-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-4xl tracking-tight uppercase sm:text-5xl",
								children: "FAQs"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-8 divide-y divide-border border-y border-border",
								children: FAQS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
									className: "group py-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
										className: "cursor-pointer list-none font-semibold [&::-webkit-details-marker]:hidden",
										children: item.q
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "pt-2 text-sm text-muted",
										children: item.a
									})]
								}, item.q))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: BOOK_URL,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "mt-8 inline-flex min-h-12 items-center justify-center rounded-md bg-primary px-6 font-bold tracking-wide text-primary-ink uppercase",
								children: "Book now"
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "policies",
					className: "scroll-mt-20 border-t border-border py-16",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-3xl px-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-4xl tracking-tight uppercase sm:text-5xl",
							children: "Booking policies"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-8 space-y-3 text-sm",
							children: POLICIES.map((policy) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "border-b border-border pb-3",
								children: policy
							}, policy))
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "story",
					className: "scroll-mt-20 border-t border-border bg-surface py-16",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto grid max-w-6xl items-center gap-8 px-4 md:grid-cols-[1fr_180px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-4xl tracking-tight uppercase sm:text-5xl",
									children: "Our story"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 text-muted",
									children: "Rhino Rides emerged during the 2019-2020 pandemic threat, evolving from adversity into a mobile detailing experience – now serving Hampton Roads."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 text-muted",
									children: "With quality as our foundation, we remain steadfast in delivering exceptional detailing services, educating our customers on proper vehicle upkeep, and continuing to provide top-notch experiences."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-6 font-display text-4xl tracking-wide text-primary uppercase",
									children: "Charge!"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/media/areas/vet-owned.png",
							alt: "Veteran Owned Small Business",
							className: "mx-auto w-36"
						})]
					})
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
export { Home as component };
