import { createFileRoute, Link } from "@tanstack/react-router";
import { Calendar, Newspaper, ArrowRight, Bell } from "lucide-react";
import newsHero from "@/assets/news-hero.jpg";
import { usePublicContent, type PublishedNews } from "@/hooks/use-public-content";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News & Updates — R&D Division | NTC Sri Lanka" },
      { name: "description", content: "Latest announcements, events, and tenders from the NTC R&D Division." },
    ],
  }),
  component: NewsPage,
});

function NewsPage() {
  const { news, newsError, loading } = usePublicContent();
  return (
    <div className="bg-secondary">
      {/* Hero */}
      <section className="relative overflow-hidden text-primary-foreground">
        <img
          src={newsHero}
          alt="Newsroom desk with stacks of newspapers"
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero opacity-90" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,theme(colors.gold/25),transparent_55%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-20 sm:pt-20 sm:pb-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-maroon-deep/40 px-3 py-1 text-xs font-medium tracking-wider uppercase text-gold">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" /> News &amp; Updates
            </span>
            <h1 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              What's happening at R&amp;D.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-primary-foreground/85 max-w-2xl leading-relaxed">
              Announcements, events, tenders, and updates from the Division — refreshed as our work moves.
            </p>
          </div>
        </div>
      </section>

      {/* Feed */}
      <section className="mx-auto max-w-4xl px-4 py-20">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-maroon-deep/10 px-3 py-1 text-xs font-medium tracking-wider uppercase text-primary">
            <Newspaper size={12} /> Latest
          </span>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl text-foreground leading-tight">Recent announcements</h2>
          <div className="mt-4 h-1 w-20 bg-gold" />
        </div>

        {loading ? (
          <p className="mt-10 rounded-lg border border-border bg-card p-6 text-sm text-muted-foreground">Loading news…</p>
        ) : newsError ? (
          <p role="alert" className="mt-10 rounded-lg border border-destructive/40 bg-card p-6 text-sm text-destructive">Could not load news: {newsError}</p>
        ) : news.length === 0 ? (
          <p className="mt-10 rounded-lg border border-border bg-card p-6 text-sm text-muted-foreground">There are no published news items yet.</p>
        ) : (
        <div className="mt-10 space-y-6">
          {news.map((n) => (
            <article
              key={n.id}
              className="group relative overflow-hidden rounded-lg border border-border bg-card p-6 pt-7 transition-all hover:shadow-elegant hover:-translate-y-0.5"
            >
              <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-gold via-primary to-gold" />
              <span className="absolute left-6 top-0 -translate-y-1/2 h-3 w-12 rounded-sm bg-gold shadow-[0_0_12px_2px_theme(colors.gold)]" />
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                  <Calendar size={13} /> {new Date(n.published_at ?? n.created_at).toLocaleDateString("en-LK", { day: "2-digit", month: "short", year: "numeric" })}
                </span>
                <span className="uppercase tracking-wider font-bold text-gold bg-maroon-deep px-2 py-0.5 rounded">{n.category}</span>
              </div>
              {n.cover_image_path && <NewsCover item={n} />}
              <h3 className="mt-3 font-serif text-xl text-primary">{n.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{n.summary}</p>
              {n.content && <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-foreground/90">{n.content}</p>}
            </article>
          ))}
        </div>
        )}
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground border-y border-maroon-deep">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_right,theme(colors.gold/25),transparent_55%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 grid gap-8 md:grid-cols-[2fr,1fr] items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-maroon-deep/40 px-3 py-1 text-xs font-medium tracking-wider uppercase text-gold">
              <Bell size={12} /> Stay informed
            </span>
            <h2 className="mt-4 font-serif text-3xl">Don't miss a tender or event.</h2>
            <p className="mt-3 text-primary-foreground/80 max-w-xl">
              Reach out to subscribe to bulletins or follow the Division's announcements directly.
            </p>
          </div>
          <Link
            to="/contact"
            className="justify-self-start md:justify-self-end inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-semibold text-maroon-deep hover:bg-gold/90 transition-colors shadow-elegant"
          >
            Get updates <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}

function NewsCover({ item }: { item: PublishedNews }) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    if (!item.cover_image_path) return;
    void supabase.storage
      .from("ntc-news-covers")
      .createSignedUrl(item.cover_image_path, 60)
      .then(({ data, error: resultError }) => {
        if (!active) return;
        if (resultError) setError(resultError.message);
        else setUrl(data.signedUrl);
      })
      .catch((resultError: unknown) => {
        if (active) setError(resultError instanceof Error ? resultError.message : "The image request failed.");
      });
    return () => { active = false; };
  }, [item.cover_image_path]);

  if (error) return <p className="mt-4 text-xs text-muted-foreground">Cover image is temporarily unavailable.</p>;
  if (!url) return <div className="mt-4 h-48 animate-pulse rounded-md bg-secondary" aria-label="Loading cover image" />;
  return <img src={url} alt="" className="mt-4 max-h-80 w-full rounded-md object-cover" loading="lazy" />;
}