import { createFileRoute } from "@tanstack/react-router";
import { LegalPageView } from "@/components/legal-page";
import { LEGAL_PAGES } from "@/lib/legal-pages";

const page = LEGAL_PAGES.privacy;

export const Route = createFileRoute("/policies/privacy")({
  component: PrivacyPage,
  head: () => ({
    meta: [
      { title: "Privacy Policy | Rhino Rides" },
      {
        name: "description",
        content: page.description,
      },
    ],
    links: [{ rel: "canonical", href: "https://rhinoridesllc.com/policies/privacy" }],
  }),
});

function PrivacyPage() {
  return <LegalPageView page={page} />;
}
