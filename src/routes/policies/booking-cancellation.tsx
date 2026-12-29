import { createFileRoute } from "@tanstack/react-router";
import { LegalPageView } from "@/components/legal-page";
import { LEGAL_PAGES } from "@/lib/legal-pages";

const page = LEGAL_PAGES["booking-cancellation"];

export const Route = createFileRoute("/policies/booking-cancellation")({
  component: BookingCancellationPage,
  head: () => ({
    meta: [
      { title: "Booking & Cancellation Policy | Rhino Rides" },
      {
        name: "description",
        content: page.description,
      },
    ],
    links: [{ rel: "canonical", href: "https://rhinoridesllc.com/policies/booking-cancellation" }],
  }),
});

function BookingCancellationPage() {
  return <LegalPageView page={page} />;
}
