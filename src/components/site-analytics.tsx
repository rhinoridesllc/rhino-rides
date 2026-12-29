import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import {
  captureAttribution,
  estimatedPriceFor,
  faqTopicFromSummary,
  homepageVehicleSize,
  inferCtaLocation,
  initAnalytics,
  isAppPath,
  jobberFormIdFromUrl,
  packageFromJobberUrl,
  trackBookNow,
  trackContactClick,
  trackFaqPolicyOpen,
  trackPageView,
  trackScrollDepth,
} from "@/lib/analytics";

const SCROLL_MARKS = [25, 50, 75, 90] as const;

function maybeTrackPoliciesOrTerms(pathname: string) {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/terms" || path.endsWith("/terms")) {
    trackFaqPolicyOpen("/terms");
    return;
  }
  if (
    path === "/policies" ||
    path.startsWith("/policies/") ||
    path.endsWith("/policies") ||
    window.location.hash === "#policies"
  ) {
    trackFaqPolicyOpen("/policies");
  }
}

export function SiteAnalytics() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const seenPath = useRef<string | null>(null);
  const firedScroll = useRef(new Set<number>());

  useEffect(() => {
    if (isAppPath()) return;
    initAnalytics();

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest("[data-quick-quote]")) return;

      const link = target.closest("a");
      if (link) {
        const href = link.getAttribute("href") ?? "";
        if (href.includes("getjobber.com")) {
          const pkg = packageFromJobberUrl(href);
          const article = link.closest("article[id]");
          const packageId = article?.id || pkg.id;
          const size = homepageVehicleSize();
          trackBookNow({
            package_name: pkg.slug,
            vehicle_size: size,
            estimated_price: estimatedPriceFor(packageId, size),
            cta_location: inferCtaLocation(link),
            jobber_form_id: jobberFormIdFromUrl(href),
          });
          return;
        }

        if (href.startsWith("tel:")) {
          trackContactClick({ contact_method: "call", cta_location: inferCtaLocation(link) });
          return;
        }
        if (href.startsWith("sms:")) {
          trackContactClick({ contact_method: "sms", cta_location: inferCtaLocation(link) });
          return;
        }
        if (href.startsWith("mailto:")) {
          trackContactClick({ contact_method: "email", cta_location: inferCtaLocation(link) });
          return;
        }
        if (
          href === "#policies" ||
          href.endsWith("#policies") ||
          href === "/policies" ||
          href.startsWith("/policies/")
        ) {
          trackFaqPolicyOpen("/policies");
        }
        if (href === "/terms" || href.endsWith("/terms")) {
          trackFaqPolicyOpen("/terms");
        }
      }

      const form = target.closest("form");
      if (form?.getAttribute("action")?.startsWith("mailto:") && target.closest("button[type='submit'], input[type='submit']")) {
        trackContactClick({ contact_method: "email", cta_location: inferCtaLocation(form) });
      }
    };

    const onToggle = (event: Event) => {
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

  useEffect(() => {
    if (isAppPath(pathname)) return;
    captureAttribution();
    firedScroll.current = new Set();

    if (seenPath.current && seenPath.current !== pathname) trackPageView();
    seenPath.current = pathname;
    maybeTrackPoliciesOrTerms(pathname);

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      const percent = (window.scrollY / max) * 100;
      for (const mark of SCROLL_MARKS) {
        if (percent >= mark && !firedScroll.current.has(mark)) {
          firedScroll.current.add(mark);
          trackScrollDepth(mark);
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return null;
}
