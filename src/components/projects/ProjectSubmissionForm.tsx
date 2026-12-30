import { useRef, useState, type FormEvent } from "react";
import { Paperclip, Send, UploadCloud, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

type Portal = "collaboration" | "internal" | "external";

const institutionLabel: Record<Portal, string> = {
  collaboration: "Partner Institution / Organisation *",
  internal: "Responsible NTC Division *",
  external: "Responsible Institution / Organisation *",
};

export function ProjectSubmissionForm({ portal }: { portal: Portal }) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const p = `ps-${portal}`;

  function pickFile(f: File | null) {
    if (f && f.type !== "application/pdf") return setError("Please attach a PDF document.");
    if (f && f.size > 10 * 1024 * 1024) return setError("Attachment must be 10MB or smaller.");
    setError(null);
    setFile(f);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const start = get("start_date");
    const end = get("end_date");
    if (start && end && end < start) return setError("End date must be after the start date.");

    setSubmitting(true);
    setError(null);
    try {
      let attachmentPath: string | null = null;
      if (file) {
        const path = `projects/${portal}/${crypto.randomUUID()}-${file.name.replace(/[^\w.\-]/g, "_")}`;
        const { error: upErr } = await supabase.storage
          .from("transport-together-attachments")
          .upload(path, file, { contentType: "application/pdf" });
        if (upErr) throw upErr;
        attachmentPath = path;
      }
      const { error: insErr } = await supabase.from("project_submissions").insert({
        portal,
        title: get("title"),
        description: get("description"),
        objectives: get("objectives"),
        institution: get("institution"),
        status: get("status"),
        start_date: start || null,
        end_date: end || null,
        contact_name: get("contact_name"),
        contact_email: get("contact_email"),
        contact_phone: get("contact_phone"),
        attachment_path: attachmentPath,
      });
      if (insErr) throw insErr;
      setSubmitted(true);
      form.reset();
      setFile(null);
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
    <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-6 shadow-elegant sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor={`${p}-title`} className={label}>Project Title *</label>
          <input id={`${p}-title`} name="title" required maxLength={200} className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${p}-desc`} className={label}>Project Description *</label>
          <textarea id={`${p}-desc`} name="description" required rows={5} maxLength={3000} className={`${field} resize-y`} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${p}-obj`} className={label}>Objectives *</label>
          <textarea id={`${p}-obj`} name="objectives" required rows={3} maxLength={2000} className={`${field} resize-y`} />
        </div>
        <div>
          <label htmlFor={`${p}-inst`} className={label}>{institutionLabel[portal]}</label>
          <input id={`${p}-inst`} name="institution" required maxLength={200} className={field} />
        </div>
        <div>
          <label htmlFor={`${p}-status`} className={label}>Project Status *</label>
          <select id={`${p}-status`} name="status" required defaultValue="Proposed" className={field}>
            <option>Proposed</option>
            <option>Ongoing</option>
            <option>Completed</option>
          </select>
        </div>
        <div>
          <label htmlFor={`${p}-start`} className={label}>Start Date</label>
          <input id={`${p}-start`} name="start_date" type="date" className={field} />
        </div>
        <div>
          <label htmlFor={`${p}-end`} className={label}>End Date</label>
          <input id={`${p}-end`} name="end_date" type="date" className={field} />
        </div>
        <div>
          <label htmlFor={`${p}-name`} className={label}>Contact Person *</label>
          <input id={`${p}-name`} name="contact_name" required maxLength={120} className={field} />
        </div>
        <div>
          <label htmlFor={`${p}-phone`} className={label}>Contact Number *</label>
          <input id={`${p}-phone`} name="contact_phone" type="tel" required maxLength={30} pattern="[0-9+\-\s()]{7,30}" className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${p}-email`} className={label}>Email *</label>
          <input id={`${p}-email`} name="contact_email" type="email" required maxLength={255} className={field} />
        </div>
      </div>

      <div className="mt-6 rounded-xl border-2 border-dashed border-border bg-background p-6 text-center">
        <UploadCloud size={26} className="mx-auto text-primary" />
        <p className="mt-3 text-sm text-foreground">
          Supporting documents (optional){" "}
          <button type="button" onClick={() => inputRef.current?.click()} className="font-semibold text-primary underline underline-offset-2">
            browse files
          </button>
        </p>
        <p className="mt-1 text-xs text-muted-foreground">PDF only, max 10MB</p>
        <input ref={inputRef} type="file" accept="application/pdf" className="sr-only" onChange={(e) => pickFile(e.target.files?.[0] ?? null)} />
        {file && (
          <div className="mx-auto mt-4 inline-flex items-center gap-2 rounded-md border border-gold/60 bg-gold/10 px-3 py-1.5 text-xs text-primary">
            <Paperclip size={12} /> {file.name}
            <button type="button" onClick={() => setFile(null)} aria-label="Remove attachment"><X size={12} /></button>
          </div>
        )}
      </div>

      {submitted && (
        <div className="mt-5 rounded-md border border-gold/60 bg-gold/10 px-4 py-3 text-sm text-primary">
          Thank you — your project has been submitted. Our team will review it and get in touch.
        </div>
      )}
      {error && (
        <div className="mt-5 rounded-md border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm text-destructive">{error}</div>
      )}

      <button type="submit" disabled={submitting} className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-elegant transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60">
        {submitting ? "Submitting..." : "Submit Project"} <Send size={16} />
      </button>
    </form>
  );
}
