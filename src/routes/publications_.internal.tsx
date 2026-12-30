import { createFileRoute } from "@tanstack/react-router";
import { PublicationsView } from "@/components/publications/PublicationsView";

export const Route = createFileRoute("/publications_/internal")({
  head: () => ({
    meta: [
      { title: "Internal Publications — R&D Division | NTC Sri Lanka" },
      { name: "description", content: "Reports, working papers and policy briefs produced by the NTC R&D Division." },
      { property: "og:title", content: "Internal Publications — NTC Sri Lanka" },
      { property: "og:description", content: "Reports, working papers and policy briefs produced by the NTC R&D Division." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: InternalPubsPage,
});

function InternalPubsPage() {
  return <PublicationsView eyebrow="Publications" heading="Internal Publications" intro="Reports, working papers and policy briefs produced by the NTC R&D Division." listTitle="Internal Publications" />;
}
