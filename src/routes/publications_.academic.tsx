import { createFileRoute } from "@tanstack/react-router";
import { PublicationsView, type Pub } from "@/components/publications/PublicationsView";

export const Route = createFileRoute("/publications_/academic")({
  head: () => ({
    meta: [
      { title: "Selected Academic Publications — R&D Division | NTC Sri Lanka" },
      { name: "description", content: "Peer-reviewed papers and conference contributions by Division researchers and partners." },
      { property: "og:title", content: "Selected Academic Publications — NTC Sri Lanka" },
      { property: "og:description", content: "Peer-reviewed papers and conference contributions by Division researchers and partners." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AcademicPubsPage,
});

const items: Pub[] = [
  { year: "2024", type: "Journal Article", title: "Determinants of Passenger Satisfaction on Long‑Distance Bus Routes", desc: "Survey of 4,200 commuters across nine provinces." },
  { year: "2025", type: "Conference Paper", title: "Pathways for Electric Bus Adoption in Sri Lanka", desc: "Phased deployment framework with financial and grid‑capacity considerations." },
  { year: "2023", type: "Journal Article", title: "Integrating School Bus Services with General Public Transport", desc: "Lessons from the Sisu Seriya programme." },
];

function AcademicPubsPage() {
  return <PublicationsView eyebrow="Publications" heading="Selected Academic Publications" intro="Peer-reviewed papers and conference contributions by Division researchers and partners." listTitle="Selected Academic Publications" items={items} />;
}
