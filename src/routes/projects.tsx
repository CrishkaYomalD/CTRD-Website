import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronRight, Search, SlidersHorizontal, Menu } from "lucide-react";
import projectsHero from "@/assets/projects-hero.jpg";
import { PortalSidebar } from "@/components/projects/PortalSidebar";
import { PortalContent } from "@/components/projects/portal-content";
import { parentOf } from "@/components/projects/portal-nav";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Research & Development Portal — Projects | NTC Sri Lanka" },
      { name: "description", content: "Explore NTC research programmes: NITMP, Haritha Sariya, Transport Together, grants, workshops and the National Transport Conference." },
      { property: "og:title", content: "Research & Development Portal — NTC Sri Lanka" },
      { property: "og:description", content: "Innovation, research, transport policy and collaboration across Sri Lanka's transport sector." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const [active, setActive] = useState("nitmp");
  const [openId, setOpenId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  function handleSelect(id: string) {
    setActive(id);
    setOpenId(parentOf(id));
    setMobileNavOpen(false);
  }

  function handleToggle(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <div className="bg-secondary">
      {/* Hero */}
      <section className="relative overflow-hidden text-primary-foreground">
        <img
          src={projectsHero}
          alt="Sri Lankan urban transport corridor at dusk"
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero opacity-90" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,theme(colors.gold/25),transparent_55%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-10 sm:pb-16 sm:pt-12">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-primary-foreground/80">
            <Link to="/" className="hover:text-gold">Home</Link>
            <ChevronRight size={12} />
            <span className="text-gold">Projects</span>
          </nav>
          <h1 className="mt-5 font-serif text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Research &amp; Development
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
            The National Transport Commission promotes innovation, research, transport policy and
            collaboration to strengthen Sri Lanka's transport sector — connecting evidence with
            practical improvements for every traveller.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <label htmlFor="project-search" className="sr-only">Search projects</label>
            <div className="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-gold/40 bg-card px-3 py-2.5 focus-within:ring-2 focus-within:ring-gold sm:max-w-md">
              <Search size={16} className="shrink-0 text-primary" />
              <input
                id="project-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects and programmes..."
                className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
            </div>
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-gold/50 bg-maroon-deep/40 px-4 py-2.5 text-sm font-semibold text-gold transition-colors hover:bg-maroon-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <SlidersHorizontal size={15} /> Filter
            </button>
          </div>
        </div>
      </section>

      {/* Portal layout */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
        <button
          type="button"
          onClick={() => setMobileNavOpen((v) => !v)}
          aria-expanded={mobileNavOpen}
          className="mb-4 inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2.5 text-sm font-semibold text-primary lg:hidden"
        >
          <Menu size={16} /> Browse research areas
        </button>

        <div className="grid gap-8 lg:grid-cols-[300px_minmax(0,1fr)]">
          <aside className={`${mobileNavOpen ? "block" : "hidden"} lg:block`}>
            <div className="lg:sticky lg:top-6">
              <PortalSidebar
                active={active}
                openId={openId}
                query={query}
                onSelect={handleSelect}
                onToggle={handleToggle}
              />
            </div>
          </aside>

          <div key={active} className="min-w-0 animate-fade-in">
            <PortalContent id={active} />
          </div>
        </div>
      </section>
    </div>
  );
}