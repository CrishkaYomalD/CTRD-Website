import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { FileText, Download, BookOpen, ArrowRight, Library } from "lucide-react";
import pubsHero from "@/assets/publications-hero.jpg";
import { supabase } from "@/integrations/supabase/client";
import { usePublicContent } from "@/hooks/use-public-content";

export type Pub = { year: string; type: string; title: string; desc: string };
type PublicationEntry = Pub & { filePath?: string; filename?: string };

export function PublicationsView({
  eyebrow = "Publications",
  heading = "Open research for an open transport system.",
  intro = "Our reports, papers and policy briefs are public goods. Browse the latest from the Division below.",
  listTitle = "Latest publications",
  items,
}: { eyebrow?: string; heading?: string; intro?: string; listTitle?: string; items?: Pub[] }) {
  const { publications, publicationsError, loading } = usePublicContent();
  const [downloadError, setDownloadError] = useState("");
  const entries: PublicationEntry[] = items ?? publications.map((publication) => ({
    year: String(publication.publication_year),
    type: publication.publication_type,
    title: publication.title,
    desc: publication.description,
    filePath: publication.file_path,
    filename: publication.original_filename,
  }));

  async function download(filePath: string, filename: string) {
    setDownloadError("");
    const { data, error } = await supabase.storage
      .from("ntc-publications")
      .createSignedUrl(filePath, 60, { download: filename });
    if (error) {
      setDownloadError(`Could not create a secure download link: ${error.message}`);
      return;
    }
    window.open(data.signedUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="bg-secondary">
      {/* Hero */}
      <section className="relative overflow-hidden text-primary-foreground">
        <img
          src={pubsHero}
          alt="Stacks of research reports and academic papers in a dim library"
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
              <span className="h-1.5 w-1.5 rounded-full bg-gold" /> {eyebrow}
            </span>
            <h1 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              {heading}
            </h1>
            <p className="mt-6 text-base sm:text-lg text-primary-foreground/85 max-w-2xl leading-relaxed">
              {intro}
            </p>
          </div>
        </div>
      </section>

      {/* Library */}
      <section className="mx-auto max-w-5xl px-4 py-20">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-maroon-deep/10 px-3 py-1 text-xs font-medium tracking-wider uppercase text-primary">
            <Library size={12} /> Library
          </span>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl text-foreground leading-tight">{listTitle}</h2>
          <div className="mt-4 h-1 w-20 bg-gold" />
          <p className="mt-4 text-muted-foreground">
            Reports, working papers and policy briefs from our researchers — free to read, cite and share.
          </p>
        </div>

        {downloadError && <p role="alert" className="mt-5 text-sm text-destructive">{downloadError}</p>}
        {items === undefined && loading ? (
          <p className="mt-10 rounded-lg border border-border bg-card p-6 text-sm text-muted-foreground">Loading publications…</p>
        ) : items === undefined && publicationsError ? (
          <p role="alert" className="mt-10 rounded-lg border border-destructive/40 bg-card p-6 text-sm text-destructive">Could not load publications: {publicationsError}</p>
        ) : entries.length === 0 ? (
          <p className="mt-10 rounded-lg border border-border bg-card p-6 text-sm text-muted-foreground">No publications have been published yet.</p>
        ) : (
        <ul className="mt-10 space-y-4">
          {entries.map((p) => (
            <li
              key={p.title}
              className="group relative overflow-hidden rounded-lg border border-border bg-card p-6 pl-7 transition-all hover:shadow-elegant hover:-translate-y-0.5"
            >
              <span className="absolute inset-y-3 left-0 w-1 rounded-r bg-gradient-to-b from-gold via-primary to-gold" />
              <div className="flex flex-col sm:flex-row gap-5">
                <div className="flex sm:flex-col items-center sm:items-start gap-3 sm:gap-1 sm:w-24 shrink-0">
                  <div className="font-serif text-2xl text-primary font-bold">{p.year}</div>
                  <div className="text-[10px] uppercase tracking-wider text-gold bg-maroon-deep px-2 py-0.5 rounded font-bold">{p.type}</div>
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-lg text-foreground group-hover:text-primary transition-colors flex items-start gap-2">
                    <FileText size={18} className="mt-1 shrink-0 text-muted-foreground" />
                    {p.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                  {p.filePath && p.filename && (
                    <button
                      type="button"
                      onClick={() => {
                        const { filePath, filename } = p;
                        if (filePath && filename) void download(filePath, filename);
                      }}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-maroon-deep"
                    >
                      <Download size={14} /> Download PDF
                    </button>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
        )}
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground border-y border-maroon-deep">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_right,theme(colors.gold/25),transparent_55%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 grid gap-8 md:grid-cols-[2fr,1fr] items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-maroon-deep/40 px-3 py-1 text-xs font-medium tracking-wider uppercase text-gold">
              <BookOpen size={12} /> Request a publication
            </span>
            <h2 className="mt-4 font-serif text-3xl">Looking for an older study or dataset?</h2>
            <p className="mt-3 text-primary-foreground/80 max-w-xl">
              Our library team can help locate archival reports, raw data and supporting materials on request.
            </p>
          </div>
          <Link
            to="/contact"
            className="justify-self-start md:justify-self-end inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-semibold text-maroon-deep hover:bg-gold/90 transition-colors shadow-elegant"
          >
            Contact the library <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}