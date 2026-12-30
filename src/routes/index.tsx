import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, BookOpen, Lightbulb, Users, ShieldCheck, Leaf, Target, Calendar } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import focusEconomics from "@/assets/focus-economics.jpg";
import focusSafety from "@/assets/focus-safety.jpg";
import focusSustainable from "@/assets/focus-sustainable.jpg";
import focusService from "@/assets/focus-service.jpg";
import focusInnovation from "@/assets/focus-innovation.jpg";
import focusPolicy from "@/assets/focus-policy.jpg";
import { usePublicContent } from "@/hooks/use-public-content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "R&D Division — National Transport Commission of Sri Lanka" },
      { name: "description", content: "Research, data, and innovation for Sri Lanka's public transport system — the R&D Division of the NTC." },
    ],
  }),
  component: Index,
});

function Index() {
  const { news, publications, siteContent, newsError, publicationsError, siteContentError, loading } = usePublicContent();
  const announcements = siteContent.filter((item) => item.content_type === "homepage_announcement");
  const notices = siteContent.filter((item) => item.content_type === "important_notice");
  const featuredPublications = siteContent.filter((item) => item.content_type === "featured_publication");
  const featuredProjects = siteContent.filter((item) => item.content_type === "featured_research_project");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <img
          src={heroImg}
          alt="Sri Lanka transport network at golden hour"
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero opacity-90" />
        <div className="relative mx-auto max-w-7xl px-4 pt-8 pb-10 sm:pt-10 sm:pb-12 lg:pt-12 lg:pb-14 text-primary-foreground">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-maroon-deep/40 px-3 py-1 text-xs font-medium tracking-wider uppercase text-gold">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Research & Development Division
            </span>
            <h1 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Evidence for a smarter, safer Sri Lankan transport system.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-primary-foreground/85 max-w-2xl leading-relaxed">
              We conduct rigorous research, develop data‑driven policy, and pilot innovations that improve
              public transport for every citizen — from urban commuters to rural communities.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-semibold text-maroon-deep hover:bg-gold/90 transition-colors shadow-elegant"
              >
                Explore Research <ArrowRight size={16} />
              </Link>
              <Link
                to="/publications"
                className="inline-flex items-center gap-2 rounded-md border border-primary-foreground/40 bg-transparent px-5 py-3 text-sm font-semibold hover:bg-primary-foreground/10 transition-colors"
              >
                Read Publications
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Announcements and notices */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        {siteContentError ? (
          <p role="alert" className="rounded-lg border border-destructive/40 bg-card p-4 text-sm text-destructive">Could not load homepage content: {siteContentError}</p>
        ) : loading ? (
          <p className="rounded-lg border border-border bg-card p-4 text-sm text-muted-foreground">Loading announcements and notices…</p>
        ) : announcements.length + notices.length === 0 ? (
          <p className="rounded-lg border border-border bg-card p-4 text-sm text-muted-foreground">There are no current announcements or important notices.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {[...announcements, ...notices].map((item) => (
              <article key={item.id} className="rounded-lg border border-gold/40 bg-card p-5 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-wider text-primary">
                  {item.content_type === "important_notice" ? "Important notice" : "Announcement"}
                </p>
                <h2 className="mt-2 font-serif text-lg font-bold text-foreground">{item.title}</h2>
                {item.body && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>}
                {item.link_url && isSafeContentLink(item.link_url) && (
                  <a href={item.link_url} className="mt-3 inline-flex text-sm font-semibold text-primary hover:underline">
                    Read more <ArrowRight size={14} className="ml-1" />
                  </a>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Mission */}
      <section className="bg-secondary border-y border-border">
        <div className="mx-auto max-w-7xl px-4 py-24 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-maroon-deep/40 px-4 py-1.5 text-sm font-semibold tracking-wider uppercase text-gold">
            <span className="h-2 w-2 rounded-full bg-gold" /> Our Mission
          </span>
          <h2 className="mt-6 font-serif text-3xl sm:text-4xl text-foreground font-light leading-tight max-w-4xl mx-auto">
            Research that moves a nation forward.
          </h2>
          <div className="mt-5 mx-auto h-1 w-20 bg-gold" />
          <div className="mt-10 max-w-3xl mx-auto">
            <div className="flex items-start gap-4 text-left">
            <div className="hidden sm:flex shrink-0 items-start pt-1">
              <Target size={52} className="text-primary" />
            </div>
              <div>
                <p className="text-lg sm:text-xl text-foreground leading-relaxed">
                  To advance Sri Lanka's public transport through{" "}
                  <span className="text-primary font-semibold">rigorous research</span>,{" "}
                  <span className="text-primary font-semibold">evidence‑based policy</span>, and{" "}
                  <span className="text-primary font-semibold">practical innovation</span> — building a
                  system that is safer, smarter, more sustainable, and accessible to every citizen.
                </p>
                <p className="mt-5 text-muted-foreground leading-relaxed">
                  We partner with universities, public agencies, and industry to translate data and
                  field study into reforms that improve everyday journeys for commuters across the
                  country.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Focus Theme */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-4 py-20">
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="grid lg:grid-cols-[1fr,1.2fr]">
              <div className="bg-primary p-8 sm:p-12 text-primary-foreground flex flex-col justify-center">
                <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-maroon-deep/40 px-3 py-1 text-xs font-medium tracking-wider uppercase text-gold w-fit">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Current Focus
                </span>
                <h2 className="mt-5 font-serif text-3xl sm:text-4xl font-bold leading-tight">
                  Bus Modernization & Fleet Transition
                </h2>
                <p className="mt-4 text-primary-foreground/85 leading-relaxed">
                  Sri Lanka's bus fleet is aging rapidly. We are leading a comprehensive study on fleet modernization pathways — from diesel to hybrid and electric buses — analyzing cost, infrastructure, and environmental impact.
                </p>
                <Link
                  to="/projects"
                  className="mt-6 inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-semibold text-maroon-deep hover:bg-gold/90 transition-colors shadow-elegant w-fit"
                >
                  Read the Study <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Focus areas */}
      <section className="mx-auto max-w-7xl px-4 pb-20">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-xs uppercase tracking-wider text-primary font-semibold">Focus Areas</span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-foreground">What we research</h2>
          <div className="mt-4 mx-auto h-1 w-20 bg-gold" />
          <p className="mt-4 text-muted-foreground">
            Our work spans the systems that move Sri Lanka — buses, infrastructure, safety, environment,
            and the people who depend on them every day.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: BarChart3, title: "Transport Economics", body: "Fare structures, ridership modelling, and operator viability studies.", img: focusEconomics },
            { icon: ShieldCheck, title: "Road & Passenger Safety", body: "Accident analysis, driver behavior research, and safety standards.", img: focusSafety },
            { icon: Leaf, title: "Sustainable Mobility", body: "Emissions, EV transition pathways, and green fleet pilots.", img: focusSustainable },
            { icon: Users, title: "Public Service Quality", body: "Commuter surveys, accessibility audits, and service benchmarking.", img: focusService },
            { icon: Lightbulb, title: "Innovation & Pilots", body: "ITS, smart ticketing, and route optimization prototypes.", img: focusInnovation },
            { icon: BookOpen, title: "Policy Research", body: "Regulatory impact studies advising national transport policy.", img: focusPolicy },
          ].map(({ icon: Icon, title, body, img }) => (
            <article
              key={title}
              className="group relative overflow-hidden rounded-lg border border-border p-6 min-h-[220px] flex flex-col justify-end transition-all hover:shadow-elegant hover:-translate-y-0.5"
            >
              <img
                src={img}
                alt=""
                loading="lazy"
                width={800}
                height={512}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon-deep/95 via-maroon-deep/80 to-maroon-deep/40" />
              <div className="relative">
                <div className="h-11 w-11 rounded-md bg-gold/90 text-maroon-deep grid place-items-center">
                  <Icon size={22} />
                </div>
                <h3 className="mt-4 font-serif text-lg text-primary-foreground">{title}</h3>
                <p className="mt-2 text-sm text-primary-foreground/85 leading-relaxed">{body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Latest News */}
      <section className="relative bg-secondary border-y border-border overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,theme(colors.gold/15),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-20">
          <div className="max-w-2xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-maroon-deep/40 px-3 py-1 text-xs font-medium tracking-wider uppercase text-gold">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Latest News
            </span>
            <h2 className="mt-5 font-serif text-3xl sm:text-4xl text-foreground">From the Division</h2>
            <div className="mt-4 mx-auto h-1 w-20 bg-gold" />
            <p className="mt-4 text-muted-foreground">
              Announcements, events, tenders, and updates from our research teams.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {loading ? (
              <p className="col-span-full rounded-lg border border-border bg-card p-6 text-sm text-muted-foreground">Loading latest news…</p>
            ) : newsError ? (
              <p role="alert" className="col-span-full rounded-lg border border-destructive/40 bg-card p-6 text-sm text-destructive">Could not load news: {newsError}</p>
            ) : news.length === 0 ? (
              <p className="col-span-full rounded-lg border border-border bg-card p-6 text-sm text-muted-foreground">There are no published news items yet.</p>
            ) : news.slice(0, 3).map((n) => (
              <article
                key={n.id}
                className="group relative rounded-lg border border-border bg-card p-6 pt-8 hover:shadow-elegant hover:-translate-y-1 transition-all flex flex-col overflow-hidden"
              >
                <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-gold via-primary to-gold" />
                <span className="absolute left-6 top-0 h-1.5 w-12 bg-gold shadow-[0_0_12px_2px_theme(colors.gold)]" />
                <span className="pointer-events-none absolute -top-px inset-x-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent opacity-60" />
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                    <Calendar size={13} /> {new Date(n.published_at ?? n.created_at).toLocaleDateString("en-LK", { day: "2-digit", month: "short", year: "numeric" })}
                  </span>
                  <span className="uppercase tracking-wider font-bold text-gold bg-maroon-deep px-2 py-0.5 rounded">{n.category}</span>
                </div>
                <h3 className="mt-3 font-serif text-lg text-primary leading-snug group-hover:text-maroon-deep transition-colors">{n.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">{n.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                  Read more <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                </span>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/news"
              className="inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-semibold text-maroon-deep hover:bg-gold/90 transition-colors shadow-elegant"
            >
              View all news <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured research and publications */}
      <section className="mx-auto max-w-7xl px-4 pb-20">
        {siteContentError || publicationsError ? (
          <p role="alert" className="rounded-lg border border-destructive/40 bg-card p-5 text-sm text-destructive">
            Could not load featured content: {siteContentError || publicationsError}
          </p>
        ) : loading ? (
          <p className="rounded-lg border border-border bg-card p-5 text-sm text-muted-foreground">Loading featured content…</p>
        ) : (
          <div className="grid gap-8 lg:grid-cols-2">
            <section className="rounded-lg border border-border bg-card p-6">
              <h2 className="font-serif text-2xl font-bold text-foreground">Featured publications</h2>
              <div className="mt-3 h-1 w-16 bg-gold" />
              {featuredPublications.length === 0 ? (
                <p className="mt-4 text-sm text-muted-foreground">No publications are featured right now.</p>
              ) : (
                <ul className="mt-4 space-y-4">
                  {featuredPublications.map((item) => {
                    const publication = publications.find((candidate) => candidate.id === item.related_id);
                    return (
                      <li key={item.id}>
                        <Link to="/publications" className="font-semibold text-primary hover:underline">
                          {publication?.title ?? item.title}
                        </Link>
                        <p className="mt-1 text-sm text-muted-foreground">{publication?.description ?? item.body}</p>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
            <section className="rounded-lg border border-border bg-card p-6">
              <h2 className="font-serif text-2xl font-bold text-foreground">Featured research projects</h2>
              <div className="mt-3 h-1 w-16 bg-gold" />
              {featuredProjects.length === 0 ? (
                <p className="mt-4 text-sm text-muted-foreground">No research projects are featured right now.</p>
              ) : (
                <ul className="mt-4 space-y-4">
                  {featuredProjects.map((item) => (
                    <li key={item.id}>
                      {item.link_url && isSafeContentLink(item.link_url) ? (
                        <a href={item.link_url} className="font-semibold text-primary hover:underline">{item.title}</a>
                      ) : (
                        <Link to="/projects" className="font-semibold text-primary hover:underline">{item.title}</Link>
                      )}
                      {item.body && <p className="mt-1 text-sm text-muted-foreground">{item.body}</p>}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground border-y border-maroon-deep">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_right,theme(colors.gold/25),transparent_55%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 grid gap-8 md:grid-cols-[2fr,1fr] items-center">
          <div>
            <h2 className="font-serif text-3xl">Collaborate with our researchers</h2>
            <p className="mt-3 text-primary-foreground/80 max-w-xl">
              Universities, agencies, and industry partners can propose joint studies, data sharing,
              and pilots. We welcome rigorous, public‑interest collaboration.
            </p>
          </div>
          <Link
            to="/contact"
            className="justify-self-start md:justify-self-end inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-semibold text-maroon-deep hover:bg-gold/90 transition-colors shadow-elegant"
          >
            Get in touch <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}

function isSafeContentLink(value: string) {
  return (value.startsWith("/") && !value.startsWith("//")) || /^https?:\/\//i.test(value);
}
