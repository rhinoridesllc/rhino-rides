import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { scrollToHash } from "@/lib/hash-nav";
import { Sparkles, Star } from "lucide-react";
import { HeroBackground } from "@/components/hero-background";
import { PricingCard, SizePicker } from "@/components/pricing-card";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { WorkGallery } from "@/components/work-gallery";
import { ADDONS, AREAS, CERAMIC_POINTS, FAQS, GOOGLE_REVIEWS, HOURS_LINE, PACKAGES, POLICIES, REVIEWS, type SizeKey } from "@/lib/site";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Mobile Auto Detailing & Ceramic Coating in Chesapeake, VA | Rhino Rides" },
      {
        name: "description",
        content:
          "Veteran-owned mobile auto detailing and ceramic coating in Chesapeake, VA and across Hampton Roads. We come to your driveway or work lot. Call 757.276.1298.",
      },
      { property: "og:title", content: "Mobile Auto Detailing & Ceramic Coating in Chesapeake, VA | Rhino Rides" },
      {
        property: "og:description",
        content:
          "Veteran-owned mobile detailing and ceramic coating in Chesapeake, Virginia Beach, Norfolk, Portsmouth, Hampton, and Suffolk.",
      },
      { property: "og:url", content: "https://rhinoridesllc.com/" },
      { property: "og:image", content: "https://rhinoridesllc.com/brand/logo-og.png" },
    ],
    links: [
      { rel: "canonical", href: "https://rhinoridesllc.com/" },
      { rel: "preload", as: "image", href: "/media/hero-poster.jpg" },
    ],
  }),
});

const STEPS = [
  {
    title: "See the price, then book",
    body: "Pick the package and the vehicle size. The number on the card is the number. No tunnel-wash menu, no surprise at the end.",
  },
  {
    title: "We come to the car",
    body: "Driveway, work lot, or apartment. You can be on shift, at the yard, or inside with the kids. Leave the keys where we can get them.",
  },
  {
    title: "Handed back finished",
    body: "Washed, clayed, and sealed by hand. Interiors get the sand, the vents, and the glass. Ceramic is a longer day, and we say so up front.",
  },
];

const LOCAL = [
  {
    title: "Salt film",
    body: "If you cross the bridge-tunnels or park near the water, the paint hazes. A hand wash and a sealant take that film off before it etches.",
  },
  {
    title: "Pine pollen",
    body: "Every spring the cars in Chesapeake and Virginia Beach turn yellow. It is acidic. Waiting until it rains is how it stains.",
  },
  {
    title: "Beach sand",
    body: "Oceanfront, Sandbridge, the Outer Banks. It ends up in the carpet and the seat rails. Tell us if it is a beach week so we block enough time.",
  },
  {
    title: "A hot cabin",
    body: "July in a closed car holds crumbs, dog hair, and that smell. Cabin Comfort is the interior. Rhino Reset does the whole vehicle.",
  },
];

function Home() {
  const [size, setSize] = useState<SizeKey>("small");

  useEffect(() => {
    const align = () => {
      if (!window.location.hash) return;
      scrollToHash(window.location.hash);
    };
    const frame = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(align);
    });
    window.addEventListener("hashchange", align);
    window.addEventListener("popstate", align);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", align);
      window.removeEventListener("popstate", align);
    };
  }, []);

  return (
    <div id="top" className="min-h-screen bg-bg text-fg">
      <SiteHeader overlay />
      <main>
        <section className="relative flex min-h-svh items-center overflow-hidden border-b border-border bg-[#0a0a0a]">
          <HeroBackground />
          <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-16 pt-40 md:pb-24 md:pt-44">
            <div className="max-w-xl">
              <p className="text-sm font-semibold tracking-widest text-primary uppercase drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)]">
                Veteran owned · Hampton Roads
              </p>
              <h1 className="mt-3 max-w-xl font-display text-4xl leading-none tracking-tight text-white uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)] sm:text-6xl">
                Mobile car detailing in Hampton Roads
              </h1>
              <p className="mt-5 max-w-md text-lg text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.7)]">
                Salt air, pine pollen, and beach sand do not wait for your day off. We come to the driveway while you are on shift, at the yard, or home with the kids.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="/#packages"
                  className="inline-flex min-h-12 items-center justify-center rounded-md bg-primary px-6 font-bold tracking-wide text-primary-ink uppercase"
                >
                  Book now
                </a>
                <a
                  href="/#packages"
                  className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/30 bg-[#0a0a0a]/70 px-6 font-semibold text-white backdrop-blur-sm hover:bg-[#0a0a0a]/90"
                >
                  See the prices
                </a>
              </div>
              <p className="mt-4 text-sm text-white/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.7)]">Detailed. Convenient. Professional.</p>
            </div>
          </div>
        </section>

        <section className="border-b border-border">
          <ul className="mx-auto grid max-w-6xl gap-px bg-border sm:grid-cols-3">
            {[
              { k: "Excellent", v: "162 Google reviews" },
              { k: "Veteran owned", v: "Local, not a franchise" },
              { k: "Hours", v: HOURS_LINE },
            ].map((item) => (
              <li key={item.k} className="bg-bg px-4 py-5">
                <p className="font-display text-2xl tracking-wide uppercase">{item.k}</p>
                {item.k === "Excellent" ? (
                  <p className="mt-1 flex items-center gap-2 text-sm text-muted">
                    <span className="inline-flex gap-0.5 text-primary" aria-label="5 stars">
                      {Array.from({ length: 5 }, (_, index) => (
                        <Star key={index} className="size-4 fill-primary" aria-hidden="true" />
                      ))}
                    </span>
                    {item.v}
                  </p>
                ) : (
                  <p className="text-sm text-muted">{item.v}</p>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section id="process" className="scroll-mt-20 py-16">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="font-display text-4xl tracking-tight uppercase sm:text-5xl">How it works</h2>
            <p className="mt-3 max-w-xl text-muted">No wash line. No waiting room. No guessing what it costs.</p>
            <ol className="mt-8 grid gap-4 md:grid-cols-3">
              {STEPS.map((step, index) => (
                <li key={step.title} className="rounded-[var(--radius-card)] border border-border bg-surface p-5">
                  <p className="font-display text-3xl text-primary">0{index + 1}</p>
                  <h3 className="mt-2 font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm text-muted">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="packages" className="scroll-mt-20 border-t border-border py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4">
            <p className="text-sm font-semibold tracking-widest text-primary uppercase">Upfront pricing</p>
            <h2 className="mt-2 font-display text-4xl tracking-tight uppercase sm:text-5xl">Pick the size. See the price.</h2>
            <p className="mt-3 max-w-xl text-muted">
              One size for every package. Small is a sedan. Medium is most crossovers. Large is a three-row, a full-size truck, or a minivan. Extra large is a big van or heavy truck.
            </p>
            <div className="mt-6">
              <SizePicker size={size} onChange={setSize} />
            </div>
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {PACKAGES.map((pkg) => (
                <PricingCard key={pkg.id} pkg={pkg} size={size} />
              ))}
            </div>
            <div className="mt-12">
              <h3 className="font-display text-3xl tracking-tight uppercase">Add-ons</h3>
              <ul className="mt-4 divide-y divide-border border-y border-border">
                {ADDONS.map((addon) => (
                  <li key={addon.name} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
                    <span>{addon.name}</span>
                    <span className="font-semibold text-primary">{addon.price}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 flex items-center gap-2 text-sm text-muted">
                <svg viewBox="0 0 19 10" className="h-3.5 w-[1.66rem] shrink-0" aria-hidden="true">
                  <rect width="19" height="10" fill="#fff" />
                  <rect width="19" height="0.77" y="0" fill="#B22234" />
                  <rect width="19" height="0.77" y="1.54" fill="#B22234" />
                  <rect width="19" height="0.77" y="3.08" fill="#B22234" />
                  <rect width="19" height="0.77" y="4.62" fill="#B22234" />
                  <rect width="19" height="0.77" y="6.15" fill="#B22234" />
                  <rect width="19" height="0.77" y="7.69" fill="#B22234" />
                  <rect width="19" height="0.77" y="9.23" fill="#B22234" />
                  <rect width="7.6" height="5.38" fill="#3C3B6E" />
                </svg>
                <span>Military discount available. Mention it when you book.</span>
              </p>
            </div>
          </div>
        </section>

        <section id="ceramic" className="scroll-mt-20 border-y border-border bg-surface py-16">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 md:grid-cols-2">
            <div className="min-w-0">
              <p className="text-sm font-semibold tracking-widest text-primary uppercase">If the car lives outside</p>
              <h2 className="mt-2 font-display text-4xl tracking-tight uppercase sm:text-5xl">What is ceramic coating?</h2>
              <p className="mt-4 text-muted">
                A hard layer on the paint. Around here it earns its keep against salt, UV, and the yellow dust that sticks every April.
              </p>
              <p className="mt-2 text-sm text-muted">
                25% non-refundable deposit to reserve. Balance due when the work is done.
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                {CERAMIC_POINTS.map((point) => (
                  <li key={point} className="flex gap-2">
                    <Sparkles className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <a
                href="/#recharge"
                className="mt-6 inline-flex min-h-12 items-center justify-center rounded-md bg-primary px-5 font-bold tracking-wide text-primary-ink uppercase"
              >
                See Rhino Recharge
              </a>
            </div>
            <img
              src="/media/ceramic.jpg"
              alt="Ceramic coating being applied by hand"
              className="min-w-0 w-full rounded-[var(--radius-card)] border border-border object-cover"
            />
          </div>
        </section>

        <section id="area" className="scroll-mt-20 py-16">
          <div className="mx-auto max-w-6xl px-4">
            <p className="text-sm font-semibold tracking-widest text-primary uppercase">Service areas</p>
            <h2 className="mt-2 font-display text-4xl tracking-tight uppercase sm:text-5xl">We roll across the water</h2>
            <p className="mt-3 max-w-xl text-muted">
              From Greenbrier and Great Bridge to the Oceanfront, Ghent, Olde Towne, and Phoebus. If you are over the line in North Carolina, ask. We already go.
            </p>
            <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
              {AREAS.map((area) => (
                <li key={area.name} className="min-w-0">
                  <img
                    src={area.image}
                    alt={area.name}
                    className="aspect-[4/3] w-full rounded-[var(--radius-card)] border border-border object-cover"
                  />
                  <p className="mt-2 text-sm font-semibold">{area.name}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <WorkGallery />

        <section className="border-y border-border bg-surface py-16">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="font-display text-4xl tracking-tight uppercase sm:text-5xl">This climate is hard on a car</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {LOCAL.map((item) => (
                <li key={item.title} className="rounded-[var(--radius-card)] border border-border bg-bg p-5">
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="reviews" className="scroll-mt-20 border-t border-border bg-surface py-16">
          <div className="mx-auto max-w-6xl px-4">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-2 text-sm font-semibold tracking-widest text-primary uppercase">
                  <Star className="size-4 fill-primary" aria-hidden="true" />
                  Neighbors, not a script
                </p>
                <h2 className="mt-2 font-display text-4xl tracking-tight uppercase sm:text-5xl">Excellent on Google</h2>
                <p className="mt-2 flex items-center gap-2 text-sm text-muted">
                  <span className="inline-flex gap-0.5 text-primary" aria-label="5 stars">
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star key={index} className="size-4 fill-primary" aria-hidden="true" />
                    ))}
                  </span>
                  Based on 162 reviews
                </p>
              </div>
              <a
                href={GOOGLE_REVIEWS}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold underline decoration-primary"
              >
                Read them on Google
              </a>
            </div>
            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {REVIEWS.map((review) => (
                <li key={review.name} className="rounded-[var(--radius-card)] border border-border bg-bg p-5">
                  <p className="text-sm">{review.quote}</p>
                  <p className="mt-3 text-sm font-semibold">{review.name}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="faq" className="scroll-mt-20 py-16">
          <div className="mx-auto max-w-3xl px-4">
            <h2 className="font-display text-4xl tracking-tight uppercase sm:text-5xl">FAQs</h2>
            <div className="mt-8 divide-y divide-border border-y border-border">
              {FAQS.map((item) => (
                <details key={item.q} className="group py-4">
                  <summary className="cursor-pointer list-none font-semibold [&::-webkit-details-marker]:hidden">
                    {item.q}
                  </summary>
                  <p className="pt-2 text-sm text-muted">{item.a}</p>
                </details>
              ))}
            </div>
            <a
              href="/#packages"
              className="mt-8 inline-flex min-h-12 items-center justify-center rounded-md bg-primary px-6 font-bold tracking-wide text-primary-ink uppercase"
            >
              Book now
            </a>
          </div>
        </section>

        <section id="policies" className="scroll-mt-20 border-t border-border py-16">
          <div className="mx-auto max-w-3xl px-4">
            <h2 className="font-display text-4xl tracking-tight uppercase sm:text-5xl">Booking policies</h2>
            <ul className="mt-8 space-y-3 text-sm">
              {POLICIES.map((policy) => (
                <li key={policy} className="border-b border-border pb-3">
                  {policy}
                </li>
              ))}
            </ul>
            <a href="/policies" className="mt-6 inline-flex text-sm font-semibold text-fg">
              Read all policies
            </a>
          </div>
        </section>

        <section id="story" className="scroll-mt-20 border-t border-border bg-surface py-16">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 md:grid-cols-[1fr_180px]">
            <div className="min-w-0">
              <h2 className="font-display text-4xl tracking-tight uppercase sm:text-5xl">Our story</h2>
              <p className="mt-4 text-muted">
                Rhino Rides started in December 2021 as a veteran-owned mobile detailing business. Five years later, we're proud to serve drivers across Hampton Roads, right in their driveway or at our garage in Chesapeake.
              </p>
              <p className="mt-4 text-muted">
                With quality as our foundation, we remain steadfast in delivering exceptional detailing services,
                educating our customers on proper vehicle upkeep, and continuing to provide top-notch experiences.
              </p>
              <p className="mt-6 font-display text-4xl tracking-wide text-primary uppercase">Charge!</p>
            </div>
            <img src="/media/areas/vet-owned.png" alt="Veteran Owned Small Business" className="mx-auto w-36" />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
