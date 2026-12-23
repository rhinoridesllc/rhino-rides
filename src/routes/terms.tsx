import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { POLICIES } from "@/lib/site";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
  head: () => ({
    meta: [
      { title: "Terms | Rhino Rides" },
      {
        name: "description",
        content:
          "Booking terms for Rhino Rides mobile detailing. 24-hour cancellation notice, payment when the job is done, and a 48-hour window to make it right.",
      },
    ],
    links: [{ rel: "canonical", href: "https://rhinoridesllc.com/terms" }],
  }),
});

function TermsPage() {
  return (
    <div className="min-h-screen bg-bg text-fg">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-14">
        <p className="text-sm font-semibold tracking-widest text-primary uppercase">Booking</p>
        <h1 className="mt-3 font-display text-4xl tracking-tight uppercase sm:text-5xl">Terms</h1>
        <ul className="mt-6 list-disc space-y-3 pl-5 text-muted">
          {POLICIES.map((policy) => (
            <li key={policy}>{policy}</li>
          ))}
          <li>Rhino Refresh is available for vehicles serviced with a Rhino Reset, Rhino Recharge, or Rhino Refresh within the last 90 days, or newer vehicles in maintained condition. Steam cleaning and leather conditioning are available as add-ons or included in Rhino Reset. Pet hair and sand may incur an additional charge.</li>
        </ul>
      </main>
      <SiteFooter />
    </div>
  );
}
