import { useEffect, useId, useRef, useState } from "react";
import { MessageCircle, Phone, X } from "lucide-react";
import {
  isAppPath,
  packageSlugFromId,
  trackBookNow,
  trackContactClick,
  trackFaqPolicyOpen,
  trackQuickQuoteStep,
} from "@/lib/analytics";
import { formatPrice, PACKAGES, PHONE_DISPLAY, PHONE_TEL, type SizeKey } from "@/lib/site";

const SMS_HREF = "sms:+17572761298";

const PACKAGE_CHOICES = [
  {
    id: "reset",
    title: "Full Detail — Rhino Reset",
    detail: "Complete inside & out — most popular",
  },
  {
    id: "armor",
    title: "Exterior Only — Armor Shine",
    detail: "Wash, decon & exterior protection",
  },
  {
    id: "cabin",
    title: "Interior Only — Cabin Comfort",
    detail: "Deep interior clean & refresh",
  },
  {
    id: "refresh",
    title: "Maintenance Detail — Rhino Refresh",
    detail: "Back by popular demand · every 60–90 days",
  },
  {
    id: "recharge",
    title: "Ceramic Coating — Rhino Recharge",
    detail: "3–7 yr protection · 25% non-refundable deposit",
  },
] as const;

const SIZE_CHOICES: { key: SizeKey; label: string }[] = [
  { key: "small", label: "Small (Sedan / Coupe)" },
  { key: "medium", label: "Medium (2-Row Crossover / Small Truck)" },
  { key: "large", label: "Large (3-Row SUV / Full-Size Truck / Minivan)" },
  { key: "xl", label: "Extra Large (Large Van / Heavy-Duty Truck)" },
];

const SCOPE_NOTES: Record<string, string> = {
  reset: "Complete inside and out, including the sand, the pollen, and the daily mess.",
  armor: "Wash, decontamination, and exterior protection.",
  cabin: "Deep interior clean and refresh. Sand and heavy pet hair may cost extra.",
  refresh:
    "Back by popular demand — recommended every 60–90 days (eligible within 90 days of a Rhino Reset, Rhino Recharge, or Rhino Refresh). Includes thorough vacuum, rubber floor mats cleaned, wet dust of hard surfaces, and interior windows & mirrors cleaned (does not include steam cleaning or leather conditioning).",
  recharge:
    "A 25% non-refundable deposit is required to reserve ceramic coating appointments. The balance is due when the service is complete. Warranty matches package rating (3–7 years, excluding accidents, rock chips, brush washes, and neglect). Cure time: 24–48 hours dry and 7 days before first wash.",
};

const QUICK_ANSWERS = [
  {
    topic: "mobile_water_restroom",
    title: "Mobile Service",
    body: "We come to you across Hampton Roads. Water spigot and restroom access. We can bring our own water if notified in advance.",
  },
  {
    topic: "garage_chesapeake_shuttle",
    title: "Garage Drop-Off",
    body: "Prefer to drop off? Bring your vehicle to our garage in Chesapeake — two-way shuttle service is available.",
  },
  {
    topic: "hours",
    title: "Hours",
    body: "Calls every day, 8 AM–8 PM. Detailing Saturday & Sunday, 8 AM–8 PM.",
  },
  {
    topic: "payments",
    title: "Accepted Payments",
    body: "Credit/debit card, Cash, Zelle, Venmo, Cash App, and Checks.",
  },
  {
    topic: "ceramic_cure_time",
    title: "Ceramic Coating Cure Time",
    body: "24–48 hours dry cure time and 7 days before your first wash. Warranty matches package rating (3–7 years, excluding accidents, rock chips, brush washes, and neglect).",
  },
] as const;

type View = "packages" | "sizes" | "quote" | "answers";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function QuickQuoteWidget() {
  const titleId = useId();
  const launcherRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<View>("packages");
  const [packageId, setPackageId] = useState<string | null>(null);
  const [size, setSize] = useState<SizeKey | null>(null);
  const [openAnswer, setOpenAnswer] = useState<string | null>(null);
  const [launcherLift, setLauncherLift] = useState(0);

  const pkg = PACKAGES.find((item) => item.id === packageId) ?? null;
  const slug = packageSlugFromId(packageId ?? undefined);
  const price = pkg && size ? pkg.prices[size] : undefined;

  useEffect(() => {
    setReady(!isAppPath());
  }, []);

  useEffect(() => {
    if (!ready) return;
    const previousPadding = document.body.style.paddingBottom;
    document.body.style.paddingBottom = "5.5rem";
    return () => {
      document.body.style.paddingBottom = previousPadding;
    };
  }, [ready]);

  useEffect(() => {
    if (!ready || open) {
      setLauncherLift(0);
      return;
    }

    const updateLift = () => {
      const launcher = launcherRef.current;
      if (!launcher) return;
      const previousBottom = launcher.style.bottom;
      launcher.style.bottom = "";
      const launcherRect = launcher.getBoundingClientRect();
      launcher.style.bottom = previousBottom;

      let lift = 0;
      document
        .querySelectorAll('a[href="#packages"], a[href="/#packages"], a[href*="getjobber.com"], header button[aria-label]')
        .forEach((cta) => {
          const rect = cta.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) return;
          const overlaps = !(
            rect.right < launcherRect.left ||
            rect.left > launcherRect.right ||
            rect.bottom < launcherRect.top ||
            rect.top > launcherRect.bottom
          );
          if (overlaps) lift = Math.max(lift, Math.ceil(window.innerHeight - rect.top + 12));
        });
      setLauncherLift(lift);
    };

    updateLift();
    window.addEventListener("scroll", updateLift, { passive: true });
    window.addEventListener("resize", updateLift);
    return () => {
      window.removeEventListener("scroll", updateLift);
      window.removeEventListener("resize", updateLift);
    };
  }, [ready, open]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeWidget();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = [
        ...panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ].filter((node) => !node.hasAttribute("disabled") && node.tabIndex !== -1);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function resetFlow() {
    setView("packages");
    setPackageId(null);
    setSize(null);
    setOpenAnswer(null);
  }

  function openWidget() {
    resetFlow();
    setOpen(true);
    trackQuickQuoteStep({ step_number: "1_open" });
  }

  function closeWidget() {
    if (!open) return;
    setOpen(false);
    trackQuickQuoteStep({
      step_number: "closed",
      package_name: packageId ? slug : undefined,
      vehicle_size: size ?? undefined,
      estimated_price: price,
    });
    window.setTimeout(() => launcherRef.current?.focus(), 0);
  }

  function choosePackage(id: string) {
    setPackageId(id);
    setSize(null);
    setView("sizes");
    trackQuickQuoteStep({ step_number: "2_package", package_name: packageSlugFromId(id) });
  }

  function chooseSize(next: SizeKey) {
    if (!pkg) return;
    setSize(next);
    setView("quote");
    const nextPrice = pkg.prices[next];
    trackQuickQuoteStep({
      step_number: "3_size",
      package_name: slug,
      vehicle_size: next,
      estimated_price: nextPrice,
    });
    trackQuickQuoteStep({
      step_number: "4_quote_shown",
      package_name: slug,
      vehicle_size: next,
      estimated_price: nextPrice,
    });
  }

  function openAnswers() {
    setView("answers");
    setOpenAnswer(null);
    trackQuickQuoteStep({ step_number: "faq_view" });
  }

  function toggleAnswer(topic: string) {
    setOpenAnswer((current) => {
      const next = current === topic ? null : topic;
      if (next) trackFaqPolicyOpen(topic);
      return next;
    });
  }

  function goToPackages() {
    closeWidget();
    const target = document.getElementById("packages");
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
      return;
    }
    window.location.assign("/#packages");
  }

  function onBookClick() {
    if (!pkg || !size || typeof price !== "number") return;
    trackQuickQuoteStep({
      step_number: "5_book_clicked",
      package_name: slug,
      vehicle_size: size,
      estimated_price: price,
    });
    trackBookNow({
      package_name: slug,
      vehicle_size: size,
      estimated_price: price,
      cta_location: "quick_quote_widget",
      jobber_form_id: pkg.bookUrl.match(/\/requests\/(\d+)\//)?.[1] ?? "",
    });
  }

  if (!ready) return null;

  return (
    <div data-quick-quote="true">
      {open ? (
        <button
          type="button"
          className="fixed inset-0 z-50 bg-bg/70 motion-reduce:transition-none"
          aria-label="Close Quick Quote and Book"
          onClick={closeWidget}
        />
      ) : null}

      {open ? (
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="fixed inset-x-0 bottom-0 z-50 flex max-h-screen flex-col overflow-hidden rounded-t-[var(--radius-card)] border border-border bg-bg text-fg shadow-lg transition-transform duration-200 motion-reduce:transition-none md:inset-auto md:right-5 md:bottom-5 md:w-full md:max-w-sm md:rounded-[var(--radius-card)]"
        >
          <div className="flex items-start justify-between gap-3 border-b border-border px-4 py-4">
            <div>
              <h2 id={titleId} className="font-display text-2xl tracking-wide uppercase">
                Quick Quote & Book
              </h2>
              <p className="mt-1 text-sm text-muted">
                Pick a service and vehicle size for instant pricing and direct booking.
              </p>
            </div>
            <button
              ref={closeRef}
              type="button"
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-md border border-border"
              aria-label="Close Quick Quote and Book"
              onClick={closeWidget}
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div className="overflow-y-auto px-4 py-4">
            {view === "packages" ? (
              <div>
                <p className="text-sm font-semibold tracking-wide uppercase">What does your vehicle need?</p>
                <div className="mt-3 grid gap-2">
                  {PACKAGE_CHOICES.map((choice) => (
                    <button
                      key={choice.id}
                      type="button"
                      className="min-h-12 rounded-md border border-border bg-surface px-3 py-3 text-left transition-colors duration-200 hover:border-primary"
                      onClick={() => choosePackage(choice.id)}
                    >
                      <span className="block font-semibold">{choice.title}</span>
                      <span className="mt-1 block text-sm text-muted">{choice.detail}</span>
                    </button>
                  ))}
                  <button
                    type="button"
                    className="min-h-12 rounded-md border border-border bg-surface px-3 py-3 text-left transition-colors duration-200 hover:border-primary"
                    onClick={openAnswers}
                  >
                    <span className="block font-semibold">Mobile vs. Garage, Hours & FAQs</span>
                  </button>
                </div>
              </div>
            ) : null}

            {view === "sizes" && pkg ? (
              <div>
                <button
                  type="button"
                  className="text-sm font-semibold text-primary"
                  onClick={() => {
                    setView("packages");
                    setPackageId(null);
                  }}
                >
                  Back
                </button>
                <p className="mt-3 text-sm font-semibold tracking-wide uppercase">Select your vehicle size</p>
                <p className="mt-1 text-sm text-muted">{pkg.name}</p>
                <div className="mt-3 grid gap-2">
                  {SIZE_CHOICES.map((choice) => (
                    <button
                      key={choice.key}
                      type="button"
                      className="min-h-12 rounded-md border border-border bg-surface px-3 py-3 text-left font-semibold transition-colors duration-200 hover:border-primary"
                      onClick={() => chooseSize(choice.key)}
                    >
                      {choice.label}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {view === "quote" && pkg && size && typeof price === "number" ? (
              <div>
                <button
                  type="button"
                  className="text-sm font-semibold text-primary"
                  onClick={() => {
                    setView("packages");
                    setSize(null);
                  }}
                >
                  Back / Change package
                </button>
                <p className="mt-3 font-display text-3xl tracking-wide uppercase">{pkg.name}</p>
                <p className="mt-1 text-sm text-muted">
                  {SIZE_CHOICES.find((choice) => choice.key === size)?.label}
                </p>
                <p className="mt-3 font-display text-5xl leading-none text-primary">{formatPrice(price)}</p>
                <p className="mt-3 text-sm text-muted">{SCOPE_NOTES[pkg.id]}</p>
                <a
                  href={pkg.bookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-bold tracking-wide text-primary-ink uppercase"
                  onClick={onBookClick}
                >
                  Book {pkg.name} Now
                </a>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <a
                    href={PHONE_TEL}
                    className="inline-flex min-h-12 items-center justify-center rounded-md border border-border px-3 text-sm font-semibold"
                    onClick={() =>
                      trackContactClick({ contact_method: "call", cta_location: "quick_quote_widget" })
                    }
                  >
                    Call {PHONE_DISPLAY}
                  </a>
                  <a
                    href={SMS_HREF}
                    className="inline-flex min-h-12 items-center justify-center rounded-md border border-border px-3 text-sm font-semibold"
                    onClick={() =>
                      trackContactClick({ contact_method: "sms", cta_location: "quick_quote_widget" })
                    }
                  >
                    Text Us
                  </a>
                </div>
              </div>
            ) : null}

            {view === "answers" ? (
              <div>
                <button
                  type="button"
                  className="text-sm font-semibold text-primary"
                  onClick={() => setView("packages")}
                >
                  Back
                </button>
                <p className="mt-3 text-sm font-semibold tracking-wide uppercase">Quick answers</p>
                <div className="mt-3 divide-y divide-border border-y border-border">
                  {QUICK_ANSWERS.map((item) => {
                    const expanded = openAnswer === item.topic;
                    return (
                      <div key={item.topic}>
                        <button
                          type="button"
                          className="flex min-h-12 w-full items-center justify-between gap-3 py-3 text-left font-semibold"
                          aria-expanded={expanded}
                          onClick={() => toggleAnswer(item.topic)}
                        >
                          {item.title}
                          <span className="text-primary" aria-hidden="true">
                            {expanded ? "–" : "+"}
                          </span>
                        </button>
                        {expanded ? <p className="pb-3 text-sm text-muted">{item.body}</p> : null}
                      </div>
                    );
                  })}
                </div>
                <div className="mt-4 grid gap-2">
                  <button
                    type="button"
                    className="inline-flex min-h-12 items-center justify-center rounded-md bg-primary px-4 text-sm font-bold tracking-wide text-primary-ink uppercase"
                    onClick={goToPackages}
                  >
                    Compare All Packages
                  </button>
                  <a
                    href={PHONE_TEL}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-border px-4 text-sm font-semibold"
                    onClick={() =>
                      trackContactClick({ contact_method: "call", cta_location: "quick_quote_widget" })
                    }
                  >
                    <Phone className="size-4 text-primary" aria-hidden="true" />
                    Call {PHONE_DISPLAY}
                  </a>
                </div>
              </div>
            ) : null}
          </div>

          <p className="border-t border-border px-4 py-3 text-center text-xs font-semibold tracking-widest text-muted uppercase">
            Detailed. Convenient. Professional.
          </p>
        </div>
      ) : (
        <button
          ref={launcherRef}
          type="button"
          className="fixed right-5 bottom-5 z-50 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-bold text-primary-ink shadow-lg"
          style={launcherLift ? { bottom: launcherLift } : undefined}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-label="Open Quick Quote and Book"
          onClick={openWidget}
        >
          <MessageCircle className="size-5" aria-hidden="true" />
          Quick Quote & Book
        </button>
      )}
    </div>
  );
}
