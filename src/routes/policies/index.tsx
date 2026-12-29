import { createFileRoute } from "@tanstack/react-router";
import { LegalPageView } from "@/components/legal-page";
import { LEGAL_PAGES } from "@/lib/legal-pages";

const page = LEGAL_PAGES.policies;

export const Route = createFileRoute("/policies/")({
  component: PoliciesPage,
  head: () => ({
    meta: [
      { title: "Policies | Rhino Rides" },
      {
        name: "description",
        content: page.description,
      },
    ],
    links: [{ rel: "canonical", href: "https://rhinoridesllc.com/policies" }],
  }),
});

function PoliciesPage() {
  return <LegalPageView page={page} />;
}
