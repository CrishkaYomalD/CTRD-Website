import { createFileRoute, Link } from "@tanstack/react-router";
import { Target, Eye, Award, ArrowRight, Users } from "lucide-react";
import aboutHero from "@/assets/about-hero.jpg";
import aboutHistory from "@/assets/about-history.jpg";
import aboutTeam from "@/assets/about-team.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — R&D Division | NTC Sri Lanka" },
      { name: "description", content: "About the Research & Development Division of the National Transport Commission of Sri Lanka — mandate, mission, and leadership." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <img
          src={aboutHero}
          alt="Transport research team at work overlooking Colombo at dusk"
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero opacity-90" />
        <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-20 sm:pt-16 sm:pb-28 text-primary-foreground">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-maroon-deep/40 px-3 py-1 text-xs font-medium tracking-wider uppercase text-gold">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" /> About the Division
            </span>
            <h1 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Informing policy. Improving lives.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-primary-foreground/85 max-w-2xl leading-relaxed">
              The R&amp;D Division is the analytical backbone of the National Transport Commission,
              providing evidence to shape Sri Lanka's transport future.
            </p>
          </div>
        </div>
      </section>

      {/* Mandate / Vision / Values */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-xs uppercase tracking-wider text-primary font-semibold">Who we are</span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-foreground">Mandate, vision &amp; values</h2>
          <div className="mt-4 mx-auto h-1 w-20 bg-gold" />
          <p className="mt-4 text-muted-foreground">
            The principles that guide every study, dataset, and recommendation we deliver.
          </p>
        </div>
        <div className="mt-12 grid gap-10 md:gap-8 md:grid-cols-3">
          {[
            { icon: Target, title: "Our Mandate", body: "To conduct, commission, and disseminate research that supports the NTC's regulatory and policy functions across passenger transport." },
            { icon: Eye, title: "Our Vision", body: "A transport system in Sri Lanka that is safe, accessible, efficient, and environmentally responsible — guided by world-class research." },
            { icon: Award, title: "Our Values", body: "Scientific integrity, public service, transparency in evidence, and collaboration with academia and industry." },
          ].map(({ icon: Icon, title, body }, i) => (
            <div
              key={title}
              className={`relative flex items-start gap-4 text-left ${
                i > 0
                  ? "md:pl-8 md:before:content-[''] md:before:absolute md:before:left-0 md:before:top-1/2 md:before:-translate-y-1/2 md:before:h-16 md:before:w-px md:before:bg-[hsl(30_25%_60%/0.55)]"
                  : ""
              }`}
            >
              <div className="hidden sm:flex shrink-0 items-start pt-1">
                <Icon size={44} className="text-primary" />
              </div>
              <div>
                <h3 className="font-serif text-lg text-foreground">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* History feature panel */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-4 pb-20">
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="grid lg:grid-cols-[1.1fr,1fr]">
              <div className="relative min-h-[280px] lg:min-h-full">
                <img
                  src={aboutHistory}
                  alt="Archival photograph of Sri Lankan public buses"
                  loading="lazy"
                  width={1600}
                  height={1200}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-maroon-deep/70 via-maroon-deep/30 to-transparent" />
              </div>
              <div className="bg-primary p-8 sm:p-12 text-primary-foreground flex flex-col justify-center">
                <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-maroon-deep/40 px-3 py-1 text-xs font-medium tracking-wider uppercase text-gold w-fit">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" /> History
                </span>
                <h2 className="mt-5 font-serif text-3xl sm:text-4xl font-bold leading-tight">
                  Four decades of transport research
                </h2>
                <p className="mt-4 text-primary-foreground/85 leading-relaxed">
                  Established alongside the NTC in 1985, the Research &amp; Development Division has supported every
                  major reform of Sri Lanka's passenger transport sector — from the deregulation of private bus
                  services to the modernization of fare structures and the rollout of intelligent transport systems.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Today / multidisciplinary team */}
      <section className="relative bg-secondary border-y border-border overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,theme(colors.gold/15),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-maroon-deep/40 px-3 py-1 text-xs font-medium tracking-wider uppercase text-gold">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Today
            </span>
            <h2 className="mt-5 font-serif text-3xl sm:text-4xl text-foreground leading-tight">
              A multidisciplinary team
            </h2>
            <div className="mt-4 h-1 w-20 bg-gold" />
            <p className="mt-5 text-muted-foreground leading-relaxed">
              The Division brings together transport economists, civil engineers, data scientists, and
              public-policy researchers. We collaborate with Sri Lankan universities, the World Bank, ADB, and
              international research partners to deliver high-quality, applicable findings to government.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 max-w-md">
              {["Transport Economics", "Civil Engineering", "Data Science", "Policy Research"].map((t) => (
                <div key={t} className="rounded-md bg-card border border-border px-3 py-2 text-sm text-foreground">
                  {t}
                </div>
              ))}
            </div>
          </div>
          <div className="relative rounded-xl overflow-hidden border border-border shadow-elegant min-h-[320px]">
            <img
              src={aboutTeam}
              alt="Research team materials"
              loading="lazy"
              width={1600}
              height={1200}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-maroon-deep/60 via-transparent to-gold/20" />
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-maroon-deep/40 px-3 py-1 text-xs font-medium tracking-wider uppercase text-gold">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Leadership
          </span>
          <h2 className="mt-5 font-serif text-3xl sm:text-4xl text-foreground">Division leadership</h2>
          <div className="mt-4 mx-auto h-1 w-20 bg-gold" />
          <p className="mt-4 text-muted-foreground">
            The people guiding our research agenda and partnerships.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { name: "Director — Research & Development", role: "Strategic oversight & policy liaison" },
            { name: "Deputy Director — Studies", role: "Project pipeline & academic partnerships" },
            { name: "Head — Data & Analytics", role: "Ridership data, modelling & dashboards" },
          ].map((p) => (
            <article
              key={p.name}
              className="group relative rounded-lg border border-border bg-card p-6 pt-8 hover:shadow-elegant hover:-translate-y-1 transition-all overflow-hidden"
            >
              <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-gold via-primary to-gold" />
              <div className="h-16 w-16 rounded-full bg-gradient-hero ring-2 ring-gold/40 grid place-items-center text-primary-foreground">
                <Users size={24} />
              </div>
              <div className="mt-4 font-serif text-base text-primary">{p.name}</div>
              <div className="text-sm text-muted-foreground">{p.role}</div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground border-y border-maroon-deep">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_right,theme(colors.gold/25),transparent_55%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 grid gap-8 md:grid-cols-[2fr,1fr] items-center">
          <div>
            <h2 className="font-serif text-3xl">Work with our researchers</h2>
            <p className="mt-3 text-primary-foreground/80 max-w-xl">
              Explore our active studies, datasets, and publications — or get in touch about a collaboration.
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

export function PageHero({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return (
    <section className="bg-gradient-hero text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:py-24">
        <span className="text-xs uppercase tracking-wider text-gold font-semibold">{eyebrow}</span>
        <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-bold max-w-3xl leading-tight">{title}</h1>
        <p className="mt-5 text-primary-foreground/85 max-w-2xl leading-relaxed">{subtitle}</p>
      </div>
    </section>
  );
}