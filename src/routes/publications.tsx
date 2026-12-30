import { createFileRoute } from "@tanstack/react-router";
import { PublicationsView } from "@/components/publications/PublicationsView";

export const Route = createFileRoute("/publications")({
  head: () => ({
    meta: [
      { title: "Publications — R&D Division | NTC Sri Lanka" },
      { name: "description", content: "Research papers, reports and policy briefs from the NTC R&D Division." },
    ],
  }),
  component: PubsPage,
});

function PubsPage() {
  return <PublicationsView />;
}
