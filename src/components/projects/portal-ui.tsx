import type { ReactNode } from "react";
import { Download, CheckCircle2 } from "lucide-react";

export function SectionHero({
  eyebrow,
  title,
  description,
  image,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-primary text-primary-foreground shadow-elegant">
      {image && (
        <img
          src={image}
          alt=""
          loading="lazy"
          width={1280}
          height={720}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div className="absolute inset-0 bg-gradient-hero opacity-90" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,theme(colors.gold/25),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
      <div className="relative px-6 py-10 sm:px-10 sm:py-14">
        <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-maroon-deep/40 px-3 py-1 text-xs font-medium uppercase tracking-wider text-gold">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" /> {eyebrow}
        </span>
        <h2 className="mt-5 font-serif text-3xl leading-tight sm:text-4xl">{title}</h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
          {description}
        </p>
      </div>
    </div>
  );
}

export function Block({
  title,
  children,
  icon,
}: {
  title: string;
  children: ReactNode;
  icon?: ReactNode;
}) {
  return (
    <section className="mt-10">
      <div className="flex items-center gap-3">
        {icon && <span className="text-primary">{icon}</span>}
        <h3 className="font-serif text-xl text-foreground sm:text-2xl">{title}</h3>
      </div>
      <div className="mt-3 h-1 w-14 bg-gold" />
      <div className="mt-5">{children}</div>
    </section>
  );
}

export function InfoCard({
  title,
  desc,
  icon,
}: {
  title: string;
  desc: string;
  icon?: ReactNode;
}) {
  return (
    <article className="group relative overflow-hidden rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-elegant">
      <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold via-primary to-gold opacity-70 transition-opacity group-hover:opacity-100" />
      {icon && (
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-maroon-deep text-gold">
          {icon}
        </div>
      )}
      <h4 className="mt-4 font-serif text-base text-primary">{title}</h4>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
    </article>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((i) => (
        <li key={i} className="flex gap-3 rounded-lg border border-border bg-card px-4 py-3">
          <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-gold" />
          <span className="text-sm leading-relaxed text-muted-foreground">{i}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProcessTimeline({ steps }: { steps: { title: string; desc: string }[] }) {
  return (
    <ol className="relative grid gap-6 md:grid-cols-4">
      <span className="pointer-events-none absolute left-4 top-0 hidden h-px w-full bg-gradient-to-r from-gold/70 via-primary/40 to-transparent md:block md:top-5" />
      {steps.map((s, i) => (
        <li key={s.title} className="relative rounded-xl border border-border bg-card p-5">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-primary font-serif text-sm text-primary-foreground ring-4 ring-secondary">
            {i + 1}
          </span>
          <h4 className="mt-4 font-serif text-base text-primary">{s.title}</h4>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
        </li>
      ))}
    </ol>
  );
}

export function VerticalTimeline({ items }: { items: { when: string; title: string; desc: string }[] }) {
  return (
    <ol className="relative space-y-6 border-l border-gold/50 pl-6">
      {items.map((it) => (
        <li key={it.title} className="relative">
          <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-gold ring-4 ring-secondary" />
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">{it.when}</p>
          <h4 className="mt-1 font-serif text-base text-foreground">{it.title}</h4>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{it.desc}</p>
        </li>
      ))}
    </ol>
  );
}

export function DownloadList({ files }: { files: { name: string; meta: string }[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {files.map((f) => (
        <button
          key={f.name}
          type="button"
          className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-card px-4 py-3 text-left transition-all hover:-translate-y-0.5 hover:border-gold hover:shadow-elegant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span className="min-w-0">
            <span className="block truncate text-sm font-medium text-foreground">{f.name}</span>
            <span className="block text-xs text-muted-foreground">{f.meta}</span>
          </span>
          <Download size={16} className="shrink-0 text-primary transition-transform group-hover:translate-y-0.5" />
        </button>
      ))}
    </div>
  );
}

export function Gallery({ images }: { images: { src: string; alt: string }[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {images.map((im) => (
        <div key={im.alt} className="overflow-hidden rounded-xl border border-border">
          <img
            src={im.src}
            alt={im.alt}
            loading="lazy"
            width={1280}
            height={720}
            className="h-40 w-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
      ))}
    </div>
  );
}