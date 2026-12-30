import { createFileRoute } from "@tanstack/react-router";
import { PublicationsView, type Pub } from "@/components/publications/PublicationsView";

export const Route = createFileRoute("/publications_/archive")({
  head: () => ({
    meta: [
      { title: "National Transport Study Archive — R&D Division | NTC Sri Lanka" },
      { name: "description", content: "Historic national transport studies, surveys and planning documents preserved for reference." },
      { property: "og:title", content: "National Transport Study Archive — NTC Sri Lanka" },
      { property: "og:description", content: "Historic national transport studies, surveys and planning documents preserved for reference." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ArchivePubsPage,
});

const items: Pub[] = [
  { year: "2023", type: "Study", title: "National Passenger Transport Demand Survey", desc: "Nationwide origin–destination survey of inter-provincial bus travel." },
  { year: "2021", type: "Study", title: "Bus Route Rationalisation Study", desc: "Review of the national route network and service overlaps." },
  { year: "2018", type: "Study", title: "Public Transport Service Quality Baseline", desc: "Baseline indicators for comfort, punctuality and safety across operators." },
];

function ArchivePubsPage() {
  return <PublicationsView eyebrow="Publications" heading="National Transport Study Archive" intro="Historic national transport studies, surveys and planning documents preserved for reference." listTitle="National Transport Study Archive" items={items} />;
}
