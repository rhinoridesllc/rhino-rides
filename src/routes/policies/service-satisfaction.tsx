import { createFileRoute } from "@tanstack/react-router";
import { LegalPageView } from "@/components/legal-page";
import { LEGAL_PAGES } from "@/lib/legal-pages";

const page = LEGAL_PAGES["service-satisfaction"];

export const Route = createFileRoute("/policies/service-satisfaction")({
  component: ServiceSatisfactionPage,
  head: () => ({
    meta: [
      { title: "Service & Satisfaction Policy | Rhino Rides" },
      {
        name: "description",
        content: page.description,
      },
    ],
    links: [{ rel: "canonical", href: "https://rhinoridesllc.com/policies/service-satisfaction" }],
  }),
});

function ServiceSatisfactionPage() {
  return <LegalPageView page={page} />;
}
