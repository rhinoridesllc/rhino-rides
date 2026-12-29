import { createFileRoute } from "@tanstack/react-router";
import { LegalPageView } from "@/components/legal-page";
import { LEGAL_PAGES } from "@/lib/legal-pages";

const page = LEGAL_PAGES.terms;

export const Route = createFileRoute("/terms")({
  component: TermsPage,
  head: () => ({
    meta: [
      { title: "Terms of Service | Rhino Rides" },
      {
        name: "description",
        content: page.description,
      },
    ],
    links: [{ rel: "canonical", href: "https://rhinoridesllc.com/terms" }],
  }),
});

function TermsPage() {
  return <LegalPageView page={page} />;
}
