import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { ADDRESS, EMAIL, EMAIL_MAILTO, HOURS_LINE, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact Rhino Rides | 757.276.1298" },
      {
        name: "description",
        content:
          "Call or email Rhino Rides in Chesapeake, VA. Phone 757.276.1298. Email rhinoridesllc@gmail.com. Calls every day, 8 am to 8 pm.",
      },
    ],
    links: [{ rel: "canonical", href: "https://rhinoridesllc.com/contact" }],
  }),
});

function ContactPage() {
  return (
    <div className="min-h-screen bg-bg text-fg">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-14">
        <p className="text-sm font-semibold tracking-widest text-primary uppercase">Chesapeake, VA</p>
        <h1 className="mt-3 font-display text-4xl tracking-tight uppercase sm:text-5xl">Contact Rhino Rides</h1>
        <ul className="mt-6 space-y-3 text-lg">
          <li>
            Phone:{" "}
            <a href={PHONE_TEL} className="font-semibold text-fg">
              {PHONE_DISPLAY}
            </a>
          </li>
          <li>
            Email:{" "}
            <a href={EMAIL_MAILTO} className="font-semibold text-fg">
              {EMAIL}
            </a>
          </li>
          <li>
            Address: {ADDRESS.street}, {ADDRESS.city}, {ADDRESS.region} {ADDRESS.postal}
          </li>
          <li>Hours: {HOURS_LINE}</li>
        </ul>
        <form
          className="mt-8 grid gap-3"
          action={EMAIL_MAILTO}
          method="post"
          encType="text/plain"
          {...{ toolname: "request_quote", tooldescription: "Send a detailing question to Rhino Rides by email." }}
        >
          <label className="grid gap-1 text-sm font-semibold">
            Your message
            <textarea name="message" required rows={4} className="rounded-md border border-border bg-surface px-3 py-2 font-normal text-fg" />
          </label>
          <button type="submit" className="inline-flex min-h-12 items-center justify-center rounded-md bg-primary px-6 font-bold tracking-wide text-primary-ink uppercase">
            Email us
          </button>
        </form>
      </main>
      <SiteFooter />
    </div>
  );
}
