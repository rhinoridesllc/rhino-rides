import { createFileRoute } from "@tanstack/react-router";
import { LegalPageView } from "@/components/legal-page";
import { LEGAL_PAGES } from "@/lib/legal-pages";

const page = LEGAL_PAGES["ceramic-coating"];

export const Route = createFileRoute("/policies/ceramic-coating")({
  component: CeramicCoatingPage,
  head: () => ({
    meta: [
      { title: "Ceramic Coating Warranty & Aftercare | Rhino Rides" },
      {
        name: "description",
        content: page.description,
      },
    ],
    links: [{ rel: "canonical", href: "https://rhinoridesllc.com/policies/ceramic-coating" }],
  }),
});

function CeramicCoatingPage() {
  return <LegalPageView page={page} />;
}
