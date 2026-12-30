import { useRef, useState, type FormEvent } from "react";
import { Paperclip, Send, UploadCloud, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export function TransportTogetherForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function pickFile(f: File | null) {
    if (f && f.type !== "application/pdf") {
      setError("Please attach a PDF document.");
      return;
    }
    if (f && f.size > 10 * 1024 * 1024) {
      setError("Attachment must be 10MB or smaller.");
      return;
    }
    setError(null);
    setFile(f);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const contact = String(fd.get("contact") ?? "").trim();
    const address = String(fd.get("address") ?? "").trim();
    const organisation = String(fd.get("organisation") ?? "").trim();
    const title = String(fd.get("title") ?? "").trim();
    const description = String(fd.get("description") ?? "").trim();

    if (!name || !email || !contact || !address || !title || !description) {
      setError("Please fill in all required fields.");
      return;
    }

    const message = [
      `Concept paper: ${title}`,
      organisation ? `Organisation: ${organisation}` : null,
      `Address: ${address}`,
      "",
      description,
    ]
      .filter(Boolean)
      .join("\n")
      .slice(0, 2000);

    setSubmitting(true);
    setError(null);
    try {
      let attachmentPath: string | null = null;
      if (file && file.size > 0) {
        const path = `${crypto.randomUUID()}-${file.name.replace(/[^\w.\-]/g, "_")}`;
        const { error: upErr } = await supabase.storage
          .from("transport-together-attachments")
          .upload(path, file, { contentType: file.type || "application/pdf" });
        if (upErr) throw upErr;
        attachmentPath = path;
      }
      const { error: insErr } = await supabase
        .from("transport_together_submissions")
        .insert({ name, email, contact, message, attachment_path: attachmentPath });
      if (insErr) throw insErr;

      setSubmitted(true);
      form.reset();
      setFile(null);
      setTimeout(() => setSubmitted(false), 8000);
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const field =
    "mt-2 block w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none transition-shadow focus:ring-2 focus:ring-primary";
  const label = "block text-sm font-medium text-foreground";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-card p-6 shadow-elegant sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="tt-name" className={label}>Full Name *</label>
          <input id="tt-name" name="name" required maxLength={120} className={field} />
        </div>
        <div>
          <label htmlFor="tt-contact" className={label}>Contact Number *</label>
          <input id="tt-contact" name="contact" type="tel" required maxLength={30} pattern="[0-9+\-\s()]{7,30}" className={field} />
        </div>
        <div>
          <label htmlFor="tt-email" className={label}>Email *</label>
          <input id="tt-email" name="email" type="email" required maxLength={255} className={field} />
        </div>
        <div>
          <label htmlFor="tt-org" className={label}>Organisation (optional)</label>
          <input id="tt-org" name="organisation" maxLength={160} className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="tt-address" className={label}>Address *</label>
          <input id="tt-address" name="address" required maxLength={240} className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="tt-title" className={label}>Concept Paper Title *</label>
          <input id="tt-title" name="title" required maxLength={180} className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="tt-desc" className={label}>Concept Description *</label>
          <textarea
            id="tt-desc"
            name="description"
            required
            rows={6}
            maxLength={1600}
            placeholder="Describe your transport innovation idea, the problem it solves and the expected impact..."
            className={`${field} resize-y`}
          />
        </div>
      </div>

      {/* Drag & drop upload */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); pickFile(e.dataTransfer.files?.[0] ?? null); }}
        className={`mt-6 rounded-xl border-2 border-dashed p-6 text-center transition-colors ${
          dragging ? "border-gold bg-secondary" : "border-border bg-background"
        }`}
      >
        <UploadCloud size={26} className="mx-auto text-primary" />
        <p className="mt-3 text-sm text-foreground">
          Drag & drop your concept paper here, or{" "}
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="font-semibold text-primary underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            browse files
          </button>
        </p>
        <p className="mt-1 text-xs text-muted-foreground">PDF only, max 10MB</p>
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf"
          className="sr-only"
          onChange={(e) => pickFile(e.target.files?.[0] ?? null)}
        />
        {file && (
          <div className="mx-auto mt-4 inline-flex items-center gap-2 rounded-md border border-gold/60 bg-gold/10 px-3 py-1.5 text-xs text-primary">
            <Paperclip size={12} /> {file.name}
            <button type="button" onClick={() => setFile(null)} aria-label="Remove attachment">
              <X size={12} />
            </button>
          </div>
        )}
      </div>

      <label className="mt-6 flex items-start gap-3 text-sm text-muted-foreground">
        <input type="checkbox" required className="mt-0.5 h-4 w-4 accent-[var(--primary)]" />
        <span>
          I consent to the National Transport Commission storing and reviewing the information and
          documents I have submitted for research and evaluation purposes.
        </span>
      </label>

      {submitted && (
        <div className="mt-5 rounded-md border border-gold/60 bg-gold/10 px-4 py-3 text-sm text-primary">
          Thank you — your concept has been received. Our team will review it and get in touch.
        </div>
      )}
      {error && (
        <div className="mt-5 rounded-md border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-elegant transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Submitting..." : "Submit Concept"} <Send size={16} />
      </button>
    </form>
  );
}