import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Clock, MessageSquare, Send } from "lucide-react";
import contactHero from "@/assets/contact-hero.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — R&D Division | NTC Sri Lanka" },
      { name: "description", content: "Get in touch with the Research & Development Division of the National Transport Commission of Sri Lanka." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="bg-secondary">
      {/* Hero */}
      <section className="relative overflow-hidden text-primary-foreground">
        <img
          src={contactHero}
          alt="Colombo skyline at dusk"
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
              <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Get in touch
            </span>
            <h1 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Talk to the R&amp;D Division.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-primary-foreground/85 max-w-2xl leading-relaxed">
              Research collaborations, data requests, media enquiries, or general questions — we'd be glad to
              hear from you.
            </p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,theme(colors.gold/12),transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 grid gap-12 lg:grid-cols-[1fr,1.2fr]">
        <div className="space-y-5">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-maroon-deep/10 px-3 py-1 text-xs font-medium tracking-wider uppercase text-primary">
              <MessageSquare size={12} /> Reach us
            </span>
            <h2 className="mt-4 font-serif text-2xl sm:text-3xl text-foreground">Where to find the Division</h2>
            <div className="mt-3 h-1 w-16 bg-gold" />
          </div>
          {[
            { icon: MapPin, label: "Office", value: "Research & Development Division\nNational Transport Commission\nNo. 320, T.B. Jayah Mawatha, Colombo 10, Sri Lanka" },
            { icon: Phone, label: "Phone", value: "+94 11 258 7370\n+94 11 258 7371" },
            { icon: Mail, label: "Email", value: "research@ntc.gov.lk\ndirector.rnd@ntc.gov.lk" },
            { icon: Clock, label: "Office Hours", value: "Monday – Friday\n8:30 AM – 4:15 PM" },
          ].map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="group relative flex gap-4 overflow-hidden rounded-lg border border-border bg-card p-5 pl-6 transition-all hover:shadow-elegant hover:-translate-y-0.5"
            >
              <span className="absolute inset-y-3 left-0 w-1 rounded-r bg-gradient-to-b from-gold via-primary to-gold" />
              <div className="h-10 w-10 shrink-0 rounded-md bg-maroon-deep text-gold grid place-items-center">
                <Icon size={18} />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{label}</div>
                <div className="mt-1 text-sm text-foreground whitespace-pre-line leading-relaxed">{value}</div>
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thank you. Your message has been received by the R&D Division.");
          }}
          className="relative overflow-hidden rounded-lg border border-border bg-card p-8 pt-9 shadow-elegant"
        >
          <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-gold via-primary to-gold" />
          <h2 className="font-serif text-2xl text-primary">Send us a message</h2>
          <p className="mt-1 text-sm text-muted-foreground">We respond within two working days.</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field label="Full name" name="name" />
            <Field label="Organization" name="org" required={false} />
            <Field label="Email" name="email" type="email" />
            <Field label="Subject" name="subject" />
          </div>
          <div className="mt-4">
            <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Message</label>
            <textarea
              required
              rows={5}
              className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <button
            type="submit"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-semibold text-maroon-deep hover:bg-gold/90 transition-colors shadow-elegant"
          >
            Send message <Send size={16} />
          </button>
        </form>
        </div>
      </section>
    </div>
  );
}

function Field({ label, name, type = "text", required = true }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
      />
    </div>
  );
}