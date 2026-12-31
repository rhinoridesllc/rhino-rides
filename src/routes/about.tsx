import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { HOURS_LINE } from "@/lib/site";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About Rhino Rides | Mobile Detailing in Chesapeake, VA" },
      {
        name: "description",
        content:
          "Rhino Rides LLC is a veteran-owned mobile auto detailing company in Chesapeake, Virginia. We come to you across Hampton Roads.",
      },
    ],
    links: [{ rel: "canonical", href: "https://rhinoridesllc.com/about" }],
  }),
});

function AboutPage() {
  return (
    <div className="min-h-screen bg-bg text-fg">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-14">
        <p className="text-sm font-semibold tracking-widest text-primary uppercase">Veteran owned</p>
        <h1 className="mt-3 font-display text-4xl tracking-tight uppercase sm:text-5xl">About Rhino Rides</h1>
        <p className="mt-5 text-lg text-muted">
          Rhino Rides LLC is a veteran-owned mobile auto detailing and ceramic coating company in Chesapeake, Virginia. We are local, not a franchise.
        </p>
        <p className="mt-4 text-muted">
          We come to the driveway, the work lot, or an apartment while you are on shift, at the yard, or home with the kids. You can also drop the car at our garage in Chesapeake. We shuttle both ways.
        </p>
        <p className="mt-4 text-muted">
          Service covers Chesapeake, Virginia Beach, Norfolk, Portsmouth, Hampton, Suffolk, and portions of North Carolina. {HOURS_LINE}
        </p>
        <p className="mt-6 text-sm font-semibold tracking-widest text-muted uppercase">Detailed. Convenient. Professional.</p>
      </main>
      <SiteFooter />
    </div>
  );
}
