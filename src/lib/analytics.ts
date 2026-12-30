import { PACKAGES, SIZES, type SizeKey } from "@/lib/site";

/** Live GA4 Measurement ID. */
export const GA4_MEASUREMENT_ID = "G-ZWP5TM5W9D";

/** Live Microsoft Clarity project ID. */
export const CLARITY_PROJECT_ID = "zzwb0qojuj";

const ATTRIBUTION_KEY = "rhino_attribution";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;

export type PackageSlug =
  | "rhino_reset"
  | "armor_shine"
  | "cabin_comfort"
  | "rhino_refresh"
  | "rhino_recharge"
  | "general";

export type VehicleSize = SizeKey | "unspecified";
export type CtaLocation = "hero" | "package_card" | "quick_quote_widget" | "nav" | "footer";
export type ContactMethod = "call" | "sms" | "email";
export type QuickQuoteStep =
  | "1_open"
  | "2_package"
  | "3_size"
  | "4_quote_shown"
  | "faq_view"
  | "5_book_clicked"
  | "closed";

export type Attribution = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  referrer?: string;
};

const PACKAGE_BY_ID: Record<string, { slug: PackageSlug; formId: string }> = {
  reset: { slug: "rhino_reset", formId: "5442766" },
  armor: { slug: "armor_shine", formId: "5442772" },
  cabin: { slug: "cabin_comfort", formId: "5442779" },
  refresh: { slug: "rhino_refresh", formId: "5443180" },
  recharge: { slug: "rhino_recharge", formId: "5442767" },
};

const PACKAGE_BY_FORM_ID: Record<string, { id: string; slug: PackageSlug }> = {
  "5442766": { id: "reset", slug: "rhino_reset" },
  "5442772": { id: "armor", slug: "armor_shine" },
  "5442779": { id: "cabin", slug: "cabin_comfort" },
  "5443180": { id: "refresh", slug: "rhino_refresh" },
  "5442767": { id: "recharge", slug: "rhino_recharge" },
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

export function isAppPath(pathname = typeof window === "undefined" ? "" : window.location.pathname) {
  const stripped = pathname.replace(/^\/hds-[a-z0-9]+-\d+-[a-z0-9]+/i, "") || "/";
  return (
    pathname === "/app" ||
    pathname.startsWith("/app/") ||
    stripped === "/app" ||
    stripped.startsWith("/app/")
  );
}

export function packageSlugFromId(id: string | undefined): PackageSlug {
  if (!id) return "general";
  return PACKAGE_BY_ID[id]?.slug ?? "general";
}

export function jobberFormIdFromUrl(href: string) {
  const match = href.match(/\/requests\/(\d+)\//);
  return match?.[1] ?? "";
}

export function packageFromJobberUrl(href: string) {
  const formId = jobberFormIdFromUrl(href);
  return PACKAGE_BY_FORM_ID[formId] ?? { id: "", slug: "general" as const, formId };
}

function isLiveGaId(id: string) {
  return /^G-[A-Z0-9]+$/i.test(id) && !/X{4,}/i.test(id);
}

function isLiveClarityId(id: string) {
  return Boolean(id) && id !== "CLARITY_PROJECT_ID" && /^[a-z0-9]+$/i.test(id);
}

function readAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  try {
    const raw = sessionStorage.getItem(ATTRIBUTION_KEY);
    return raw ? (JSON.parse(raw) as Attribution) : {};
  } catch {
    return {};
  }
}

export function captureAttribution() {
  if (typeof window === "undefined" || isAppPath()) return;
  try {
    const current = readAttribution();
    const params = new URLSearchParams(window.location.search);
    const next: Attribution = { ...current };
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
  } catch {
    // sessionStorage can be blocked; tracking must never interrupt the page.
  }
}

function attributionParams() {
  const stored = readAttribution();
  const params: Record<string, string> = {};
  for (const key of UTM_KEYS) {
    const value = stored[key];
    if (value) params[key] = value;
  }
  return params;
}

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  try {
    if (typeof window === "undefined" || isAppPath()) return;
    if (typeof window.gtag !== "function") return;
    window.gtag("event", name, params);
  } catch {
    // Never block clicks or navigation if analytics fails.
  }
}

export function trackBookNow(input: {
  package_name: PackageSlug;
  vehicle_size: VehicleSize;
  estimated_price?: number;
  cta_location: CtaLocation;
  jobber_form_id: string;
}) {
  const params: Record<string, unknown> = {
    package_name: input.package_name,
    vehicle_size: input.vehicle_size,
    cta_location: input.cta_location,
    jobber_form_id: input.jobber_form_id,
    ...attributionParams(),
  };
  if (typeof input.estimated_price === "number") params.estimated_price = input.estimated_price;
  trackEvent("book_now_click", params);
}

export function trackQuickQuoteStep(input: {
  step_number: QuickQuoteStep;
  package_name?: PackageSlug;
  vehicle_size?: SizeKey;
  estimated_price?: number;
}) {
  const params: Record<string, unknown> = { step_number: input.step_number };
  if (input.package_name) params.package_name = input.package_name;
  if (input.vehicle_size) params.vehicle_size = input.vehicle_size;
  if (typeof input.estimated_price === "number") params.estimated_price = input.estimated_price;
  trackEvent("quick_quote_step", params);
}

export function trackContactClick(input: { contact_method: ContactMethod; cta_location: CtaLocation }) {
  trackEvent("contact_click", {
    contact_method: input.contact_method,
    cta_location: input.cta_location,
    ...attributionParams(),
  });
}

export function trackFaqPolicyOpen(topic: string) {
  trackEvent("faq_policy_open", { topic });
}

export function trackScrollDepth(percent: 25 | 50 | 75 | 90) {
  trackEvent("scroll_depth", {
    percent_scrolled: percent,
    page_path: window.location.pathname,
  });
}

export function inferCtaLocation(element: Element | null): CtaLocation {
  if (!element) return "footer";
  if (element.closest("[data-quick-quote]")) return "quick_quote_widget";
  if (element.closest("header")) return "nav";
  if (element.closest("footer")) return "footer";
  if (element.closest("article[id]")) return "package_card";
  const hero = document.querySelector("main > section");
  if (hero?.contains(element)) return "hero";
  return "footer";
}

export function homepageVehicleSize(): SizeKey | "unspecified" {
  const selected = document.querySelector('[aria-label="Vehicle size"] [aria-checked="true"]');
  const label = selected?.textContent?.trim().toLowerCase() ?? "";
  if (label === "small") return "small";
  if (label === "medium") return "medium";
  if (label === "large") return "large";
  if (label === "extra large") return "xl";
  return "unspecified";
}

export function estimatedPriceFor(packageId: string, size: SizeKey | "unspecified") {
  if (size === "unspecified") return undefined;
  return PACKAGES.find((pkg) => pkg.id === packageId)?.prices[size];
}

export function sizeLabel(size: SizeKey) {
  return SIZES.find((option) => option.key === size)?.label ?? size;
}

function loadGa4() {
  if (!isLiveGaId(GA4_MEASUREMENT_ID)) return;
  if (document.querySelector("script[data-rhino-ga]")) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA4_MEASUREMENT_ID, { send_page_view: true });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_MEASUREMENT_ID)}`;
  script.dataset.rhinoGa = "true";
  document.head.appendChild(script);
}

function loadClarity() {
  if (!isLiveClarityId(CLARITY_PROJECT_ID)) return;
  if (document.querySelector("script[data-rhino-clarity]")) return;

  type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[] };
  const clarity = ((window.clarity as ClarityFn | undefined) ||
    function clarityFn(...args: unknown[]) {
      const queued = clarityFn as ClarityFn;
      queued.q = queued.q || [];
      queued.q.push(args);
    }) as ClarityFn;
  window.clarity = clarity;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${encodeURIComponent(CLARITY_PROJECT_ID)}`;
  script.dataset.rhinoClarity = "true";
  document.head.appendChild(script);
}

export function initAnalytics() {
  if (typeof window === "undefined" || isAppPath()) return;
  captureAttribution();
  loadGa4();
  loadClarity();
}

export function trackPageView() {
  if (typeof window === "undefined" || isAppPath()) return;
  if (typeof window.gtag !== "function" || !isLiveGaId(GA4_MEASUREMENT_ID)) return;
  window.gtag("event", "page_view", {
    page_path: window.location.pathname,
    page_location: window.location.href,
    page_title: document.title,
  });
}

export function faqTopicFromSummary(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
}
