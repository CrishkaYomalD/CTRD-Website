import { useEffect, useState, type FormEvent } from "react";
import type { User } from "@supabase/supabase-js";
import { Check, Download, FileText, LogOut, Pencil, Plus, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

type Section = "documents" | "publications" | "news" | "site-content";
type CmsRecord =
  | Tables<"ntc_documents">
  | Tables<"ntc_publications">
  | Tables<"ntc_news">
  | Tables<"ntc_site_content">;

type Draft = {
  title: string;
  description: string;
  category: string;
  content: string;
  publicationType: string;
  publicationYear: string;
  status: "draft" | "published";
  contentType: string;
  linkUrl: string;
  relatedId: string;
  sortOrder: string;
  active: boolean;
  file: File | null;
};

const initialDraft: Draft = {
  title: "",
  description: "",
  category: "announcement",
  content: "",
  publicationType: "Report",
  publicationYear: String(new Date().getFullYear()),
  status: "draft",
  contentType: "homepage_announcement",
  linkUrl: "",
  relatedId: "",
  sortOrder: "0",
  active: true,
  file: null,
};

const sectionTitles: Record<Section, string> = {
  documents: "Internal documents",
  publications: "Publications",
  news: "News",
  "site-content": "Website content",
};

const siteContentTypes = [
  ["homepage_announcement", "Homepage announcement"],
  ["important_notice", "Important notice"],
  ["featured_publication", "Featured publication"],
  ["featured_research_project", "Featured research project"],
] as const;

function isAdmin(user: User) {
  const { role, roles } = user.app_metadata;
  return role === "admin" || (Array.isArray(roles) && roles.includes("admin"));
}

function getErrorMessage(error: { message: string } | Error) {
  return error.message;
}

function rowTitle(record: CmsRecord) {
  return record.title;
}

function rowDetails(section: Section, record: CmsRecord) {
  if (section === "documents") {
    const item = record as Tables<"ntc_documents">;
    return `${item.category} · ${item.original_filename}`;
  }
  if (section === "publications") {
    const item = record as Tables<"ntc_publications">;
    return `${item.publication_type} · ${item.publication_year} · ${item.status}`;
  }
  if (section === "news") {
    const item = record as Tables<"ntc_news">;
    return `${item.category} · ${item.status}`;
  }
  const item = record as Tables<"ntc_site_content">;
  const typeLabel =
    siteContentTypes.find(([value]) => value === item.content_type)?.[1] ?? item.content_type;
  return `${typeLabel} · ${item.is_active ? "Active" : "Inactive"}`;
}

function draftFromRecord(section: Section, record: CmsRecord): Draft {
  const draft = { ...initialDraft, title: record.title };
  if (section === "documents") {
    const item = record as Tables<"ntc_documents">;
    return { ...draft, description: item.description, category: item.category };
  }
  if (section === "publications") {
    const item = record as Tables<"ntc_publications">;
    return {
      ...draft,
      description: item.description,
      publicationType: item.publication_type,
      publicationYear: String(item.publication_year),
      status: item.status as Draft["status"],
    };
  }
  if (section === "news") {
    const item = record as Tables<"ntc_news">;
    return {
      ...draft,
      description: item.summary,
      content: item.content,
      category: item.category,
      status: item.status as Draft["status"],
    };
  }
  const item = record as Tables<"ntc_site_content">;
  return {
    ...draft,
    description: item.body,
    contentType: item.content_type,
    linkUrl: item.link_url ?? "",
    relatedId: item.related_id ?? "",
    sortOrder: String(item.sort_order),
    active: item.is_active,
  };
}

function filePathFor(section: Section, record: CmsRecord) {
  if (section === "documents" || section === "publications") {
    return (record as Tables<"ntc_documents"> | Tables<"ntc_publications">).file_path;
  }
  if (section === "news") return (record as Tables<"ntc_news">).cover_image_path;
  return null;
}

function fileNameFor(section: Section, record: CmsRecord) {
  if (section === "documents" || section === "publications") {
    return (record as Tables<"ntc_documents"> | Tables<"ntc_publications">).original_filename;
  }
  if (section === "news") return (record as Tables<"ntc_news">).original_cover_filename;
  return null;
}

function bucketFor(section: Section) {
  if (section === "documents") return "ntc-internal-documents";
  if (section === "publications") return "ntc-publications";
  if (section === "news") return "ntc-news-covers";
  return null;
}

function safeFilename(filename: string) {
  return filename.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-120) || "upload";
}

function checkUpload(section: Section, file: File) {
  if (section === "documents" || section === "publications") {
    if (file.type !== "application/pdf" || !file.name.toLowerCase().endsWith(".pdf")) {
      return "Choose a PDF file.";
    }
    if (file.size > 20 * 1024 * 1024) return "PDF files must be 20 MB or smaller.";
  } else if (section === "news") {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      return "Choose a JPG, PNG, or WebP image.";
    }
    if (file.size > 8 * 1024 * 1024) return "Cover images must be 8 MB or smaller.";
  }
  return null;
}

export function AdminContentManager() {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [section, setSection] = useState<Section>("documents");
  const [records, setRecords] = useState<CmsRecord[]>([]);
  const [availablePublications, setAvailablePublications] = useState<Tables<"ntc_publications">[]>(
    [],
  );
  const [recordsLoading, setRecordsLoading] = useState(false);
  const [recordsError, setRecordsError] = useState("");
  const [editing, setEditing] = useState<CmsRecord | null>(null);
  const [draft, setDraft] = useState<Draft>(initialDraft);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let active = true;
    const resolveUser = async () => {
      const { data, error } = await supabase.auth.getUser();
      if (!active) return;
      if (error && error.name !== "AuthSessionMissingError") setAuthError(getErrorMessage(error));
      setUser(data.user);
      setAuthLoading(false);
    };
    void resolveUser();
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setAuthLoading(false);
    });
    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!user || !isAdmin(user)) return;
    let active = true;
    const load = async () => {
      setRecordsLoading(true);
      setRecordsError("");
      let rows: CmsRecord[] = [];
      let error: { message: string } | null = null;
      if (section === "documents") {
        const result = await supabase
          .from("ntc_documents")
          .select("*")
          .order("updated_at", { ascending: false });
        rows = result.data ?? [];
        error = result.error;
      } else if (section === "publications") {
        const result = await supabase
          .from("ntc_publications")
          .select("*")
          .order("updated_at", { ascending: false });
        rows = result.data ?? [];
        error = result.error;
      } else if (section === "news") {
        const result = await supabase
          .from("ntc_news")
          .select("*")
          .order("updated_at", { ascending: false });
        rows = result.data ?? [];
        error = result.error;
      } else {
        const result = await supabase.from("ntc_site_content").select("*").order("sort_order");
        rows = result.data ?? [];
        error = result.error;
      }
      if (!active) return;
      if (error) setRecordsError(error.message);
      else setRecords(rows);
      setRecordsLoading(false);
    };
    void load();
    return () => {
      active = false;
    };
  }, [section, user]);

  useEffect(() => {
    if (!user || !isAdmin(user) || section !== "site-content") return;
    let active = true;
    void supabase
      .from("ntc_publications")
      .select("*")
      .eq("status", "published")
      .order("publication_year", { ascending: false })
      .then(({ data, error }) => {
        if (!active) return;
        if (error) setRecordsError(`Could not load publications for featuring: ${error.message}`);
        else setAvailablePublications(data ?? []);
      });
    return () => {
      active = false;
    };
  }, [section, user]);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAuthError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setAuthError(error.message);
    setPassword("");
  }

  function startCreate() {
    setEditing(null);
    setDraft({ ...initialDraft, publicationYear: String(new Date().getFullYear()) });
    setMessage("");
    setErrorMessage("");
  }

  function startEdit(record: CmsRecord) {
    setEditing(record);
    setDraft(draftFromRecord(section, record));
    setMessage("");
    setErrorMessage("");
  }

  async function saveRecord(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user || !isAdmin(user)) return;
    setSaving(true);
    setMessage("");
    setErrorMessage("");

    let uploadedPath: string | null = null;
    const existingPath = editing ? filePathFor(section, editing) : null;
    let existingName = editing ? fileNameFor(section, editing) : null;
    const bucket = bucketFor(section);

    if (draft.file) {
      const validationError = checkUpload(section, draft.file);
      if (validationError) {
        setErrorMessage(validationError);
        setSaving(false);
        return;
      }
      if (bucket) {
        uploadedPath = `${user.id}/${crypto.randomUUID()}-${safeFilename(draft.file.name)}`;
        const { error } = await supabase.storage.from(bucket).upload(uploadedPath, draft.file, {
          contentType: draft.file.type,
          upsert: false,
        });
        if (error) {
          setErrorMessage(`Upload failed: ${error.message}`);
          setSaving(false);
          return;
        }
        existingName = draft.file.name;
      }
    } else if (!editing && (section === "documents" || section === "publications")) {
      setErrorMessage("A PDF file is required.");
      setSaving(false);
      return;
    }

    const filePath = uploadedPath ?? existingPath;
    const now = new Date().toISOString();
    let saveError: { message: string } | null = null;

    if (section === "documents") {
      if (!filePath || !existingName) {
        saveError = { message: "The document file is missing." };
      } else {
        const values = {
          title: draft.title.trim(),
          description: draft.description.trim(),
          category: draft.category.trim() || "General",
          file_path: filePath,
          original_filename: existingName,
          updated_at: now,
        };
        if (editing) {
          const result = await supabase.from("ntc_documents").update(values).eq("id", editing.id);
          saveError = result.error;
        } else {
          const result = await supabase
            .from("ntc_documents")
            .insert({ ...values, created_by: user.id });
          saveError = result.error;
        }
      }
    } else if (section === "publications") {
      if (!filePath || !existingName) {
        saveError = { message: "The publication PDF is missing." };
      } else {
        const values = {
          title: draft.title.trim(),
          description: draft.description.trim(),
          publication_type: draft.publicationType.trim() || "Report",
          publication_year: Number(draft.publicationYear),
          status: draft.status,
          published_at:
            draft.status === "published"
              ? ((editing as Tables<"ntc_publications"> | null)?.published_at ?? now)
              : null,
          file_path: filePath,
          original_filename: existingName,
          updated_at: now,
        };
        if (editing) {
          const result = await supabase
            .from("ntc_publications")
            .update(values)
            .eq("id", editing.id);
          saveError = result.error;
        } else {
          const result = await supabase
            .from("ntc_publications")
            .insert({ ...values, created_by: user.id });
          saveError = result.error;
        }
      }
    } else if (section === "news") {
      const oldNews = editing as Tables<"ntc_news"> | null;
      const values = {
        title: draft.title.trim(),
        summary: draft.description.trim(),
        content: draft.content.trim(),
        category: draft.category,
        status: draft.status,
        cover_image_path: uploadedPath ?? oldNews?.cover_image_path ?? null,
        original_cover_filename: uploadedPath
          ? existingName
          : (oldNews?.original_cover_filename ?? null),
        published_at: draft.status === "published" ? (oldNews?.published_at ?? now) : null,
        updated_at: now,
      };
      if (editing) {
        const result = await supabase.from("ntc_news").update(values).eq("id", editing.id);
        saveError = result.error;
      } else {
        const result = await supabase.from("ntc_news").insert({ ...values, created_by: user.id });
        saveError = result.error;
      }
    } else {
      const values = {
        title: draft.title.trim(),
        body: draft.description.trim(),
        content_type: draft.contentType,
        link_url: draft.linkUrl.trim() || null,
        related_id: draft.relatedId.trim() || null,
        sort_order: Number(draft.sortOrder) || 0,
        is_active: draft.active,
        updated_at: now,
      };
      if (editing) {
        const result = await supabase.from("ntc_site_content").update(values).eq("id", editing.id);
        saveError = result.error;
      } else {
        const result = await supabase
          .from("ntc_site_content")
          .insert({ ...values, created_by: user.id });
        saveError = result.error;
      }
    }

    if (saveError) {
      let cleanupMessage = "";
      if (uploadedPath && bucket) {
        const cleanup = await supabase.storage.from(bucket).remove([uploadedPath]);
        if (cleanup.error)
          cleanupMessage = ` The uploaded file could not be cleaned up: ${cleanup.error.message}`;
      }
      setErrorMessage(
        `Could not save ${sectionTitles[section].toLowerCase()}: ${saveError.message}.${cleanupMessage}`,
      );
      setSaving(false);
      return;
    }

    let cleanupWarning = "";
    if (uploadedPath && existingPath && bucket) {
      const cleanup = await supabase.storage.from(bucket).remove([existingPath]);
      if (cleanup.error)
        cleanupWarning = ` Saved, but the previous file could not be removed: ${cleanup.error.message}`;
    }
    setMessage(editing ? "Changes saved." : "Content created.");
    setErrorMessage(cleanupWarning);
    setEditing(null);
    setDraft(initialDraft);
    setSaving(false);
    const { data, error } = await loadSection(section);
    if (error) setRecordsError(error.message);
    else setRecords(data);
  }

  async function loadSection(current: Section) {
    if (current === "documents") {
      const result = await supabase
        .from("ntc_documents")
        .select("*")
        .order("updated_at", { ascending: false });
      return { data: result.data ?? [], error: result.error };
    }
    if (current === "publications") {
      const result = await supabase
        .from("ntc_publications")
        .select("*")
        .order("updated_at", { ascending: false });
      return { data: result.data ?? [], error: result.error };
    }
    if (current === "news") {
      const result = await supabase
        .from("ntc_news")
        .select("*")
        .order("updated_at", { ascending: false });
      return { data: result.data ?? [], error: result.error };
    }
    const result = await supabase.from("ntc_site_content").select("*").order("sort_order");
    return { data: result.data ?? [], error: result.error };
  }

  async function downloadRecord(record: CmsRecord) {
    const path = filePathFor(section, record);
    const bucket = bucketFor(section);
    if (!path || !bucket) return;
    setErrorMessage("");
    const filename = fileNameFor(section, record) ?? undefined;
    const { data, error } = await supabase.storage.from(bucket).createSignedUrl(path, 60, {
      download: filename,
    });
    if (error) {
      setErrorMessage(`Could not create a secure download link: ${error.message}`);
      return;
    }
    window.open(data.signedUrl, "_blank", "noopener,noreferrer");
  }

  async function deleteRecord(record: CmsRecord) {
    const confirmed = window.confirm(`Delete "${record.title}"? This cannot be undone.`);
    if (!confirmed) return;
    setMessage("");
    setErrorMessage("");
    let error: { message: string } | null = null;
    if (section === "documents") {
      const result = await supabase.from("ntc_documents").delete().eq("id", record.id);
      error = result.error;
    } else if (section === "publications") {
      const result = await supabase.from("ntc_publications").delete().eq("id", record.id);
      error = result.error;
    } else if (section === "news") {
      const result = await supabase.from("ntc_news").delete().eq("id", record.id);
      error = result.error;
    } else {
      const result = await supabase.from("ntc_site_content").delete().eq("id", record.id);
      error = result.error;
    }
    if (error) {
      setErrorMessage(`Could not delete the record: ${error.message}`);
      return;
    }

    let cleanupWarning = "";
    const path = filePathFor(section, record);
    const bucket = bucketFor(section);
    if (path && bucket) {
      const cleanup = await supabase.storage.from(bucket).remove([path]);
      if (cleanup.error)
        cleanupWarning = ` The record was deleted, but its stored file could not be removed: ${cleanup.error.message}`;
    }
    setMessage(`Deleted "${record.title}".${cleanupWarning}`);
    const { data, error: loadError } = await loadSection(section);
    if (loadError) setRecordsError(loadError.message);
    else setRecords(data);
  }

  async function toggleActive(record: Tables<"ntc_site_content">) {
    const { error } = await supabase
      .from("ntc_site_content")
      .update({ is_active: !record.is_active, updated_at: new Date().toISOString() })
      .eq("id", record.id);
    if (error) {
      setErrorMessage(`Could not update website content: ${error.message}`);
      return;
    }
    const { data, error: loadError } = await loadSection("site-content");
    if (loadError) setRecordsError(loadError.message);
    else setRecords(data);
  }

  if (authLoading) {
    return (
      <p className="mx-auto max-w-7xl px-4 py-16 text-muted-foreground">
        Checking administrator access…
      </p>
    );
  }

  if (!user) {
    return (
      <section className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
          <h1 className="font-serif text-2xl font-bold text-primary">Administrator sign in</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Use your NTC administrator account to manage website content.
          </p>
          {authError && (
            <p role="alert" className="mt-4 text-sm text-destructive">
              {authError}
            </p>
          )}
          <form onSubmit={signIn} className="mt-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="admin-email">Email</Label>
              <Input
                id="admin-email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="admin-password">Password</Label>
              <Input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>
            <Button className="w-full" type="submit">
              Sign in
            </Button>
          </form>
        </div>
      </section>
    );
  }

  if (!isAdmin(user)) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-16">
        <Alert variant="destructive">
          <AlertTitle>Administrator access required</AlertTitle>
          <AlertDescription>
            Your account is signed in, but it does not have the NTC administrator role.
          </AlertDescription>
        </Alert>
        <Button className="mt-4" variant="outline" onClick={() => void supabase.auth.signOut()}>
          <LogOut className="mr-2 h-4 w-4" /> Sign out
        </Button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            NTC R&amp;D Hub
          </span>
          <h1 className="mt-2 font-serif text-3xl font-bold text-foreground">Content management</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Manage documents, publications, news, and homepage content.
          </p>
        </div>
        <Button variant="outline" onClick={() => void supabase.auth.signOut()}>
          <LogOut className="mr-2 h-4 w-4" /> Sign out
        </Button>
      </div>

      {message && (
        <p role="status" className="mt-5 text-sm text-green-700">
          {message}
        </p>
      )}
      {errorMessage && (
        <p role="alert" className="mt-5 text-sm text-destructive">
          {errorMessage}
        </p>
      )}

      <Tabs
        value={section}
        onValueChange={(value) => {
          setSection(value as Section);
          setEditing(null);
          setDraft(initialDraft);
          setMessage("");
          setErrorMessage("");
        }}
        className="mt-7"
      >
        <TabsList className="h-auto flex-wrap justify-start">
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="publications">Publications</TabsTrigger>
          <TabsTrigger value="news">News</TabsTrigger>
          <TabsTrigger value="site-content">Website content</TabsTrigger>
        </TabsList>
        {(["documents", "publications", "news", "site-content"] as Section[]).map((current) => (
          <TabsContent value={current} key={current}>
            {section === current && (
              <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]">
                <div className="rounded-lg border border-border bg-card p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="font-serif text-xl font-bold">{sectionTitles[current]}</h2>
                    <Button size="sm" onClick={startCreate}>
                      <Plus className="mr-1 h-4 w-4" /> Add new
                    </Button>
                  </div>
                  {recordsLoading ? (
                    <p className="py-10 text-sm text-muted-foreground">
                      Loading {sectionTitles[current].toLowerCase()}…
                    </p>
                  ) : recordsError ? (
                    <p role="alert" className="py-10 text-sm text-destructive">
                      Could not load content: {recordsError}
                    </p>
                  ) : records.length === 0 ? (
                    <p className="py-10 text-sm text-muted-foreground">
                      No content has been added yet.
                    </p>
                  ) : (
                    <ul className="mt-5 divide-y divide-border">
                      {records.map((record) => (
                        <li
                          key={record.id}
                          className="flex flex-wrap items-center justify-between gap-3 py-4"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-medium text-foreground">
                              {rowTitle(record)}
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">
                              {rowDetails(current, record)}
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center gap-1">
                            {bucketFor(current) && filePathFor(current, record) && (
                              <Button
                                aria-label={`Download ${record.title}`}
                                title="Download"
                                size="icon"
                                variant="ghost"
                                onClick={() => void downloadRecord(record)}
                              >
                                <Download className="h-4 w-4" />
                              </Button>
                            )}
                            {current === "site-content" && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() =>
                                  void toggleActive(record as Tables<"ntc_site_content">)
                                }
                              >
                                {(record as Tables<"ntc_site_content">).is_active
                                  ? "Deactivate"
                                  : "Activate"}
                              </Button>
                            )}
                            <Button
                              aria-label={`Edit ${record.title}`}
                              title="Edit"
                              size="icon"
                              variant="ghost"
                              onClick={() => startEdit(record)}
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              aria-label={`Delete ${record.title}`}
                              title="Delete"
                              size="icon"
                              variant="ghost"
                              onClick={() => void deleteRecord(record)}
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="rounded-lg border border-border bg-card p-5 sm:p-6">
                  <h2 className="font-serif text-xl font-bold">
                    {editing ? "Edit content" : "Add content"}
                  </h2>
                  {current === "site-content" ? (
                    <form onSubmit={saveRecord} className="mt-5 space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="content-type">Content type</Label>
                        <select
                          id="content-type"
                          className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                          value={draft.contentType}
                          onChange={(event) =>
                            setDraft({ ...draft, contentType: event.target.value })
                          }
                        >
                          {siteContentTypes.map(([value, label]) => (
                            <option key={value} value={value}>
                              {label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <Field
                        label="Title"
                        value={draft.title}
                        onChange={(title) => setDraft({ ...draft, title })}
                        required
                      />
                      <TextField
                        label="Text"
                        value={draft.description}
                        onChange={(description) => setDraft({ ...draft, description })}
                      />
                      <Field
                        label="Link URL (optional)"
                        type="url"
                        value={draft.linkUrl}
                        onChange={(linkUrl) => setDraft({ ...draft, linkUrl })}
                      />
                      {draft.contentType === "featured_publication" && (
                        <div className="space-y-2">
                          <Label htmlFor="featured-publication">
                            Published publication (optional)
                          </Label>
                          <select
                            id="featured-publication"
                            className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                            value={draft.relatedId}
                            onChange={(event) =>
                              setDraft({ ...draft, relatedId: event.target.value })
                            }
                          >
                            <option value="">Use the title and text above</option>
                            {availablePublications.map((publication) => (
                              <option key={publication.id} value={publication.id}>
                                {publication.title} ({publication.publication_year})
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                      <Field
                        label="Display order"
                        type="number"
                        value={draft.sortOrder}
                        onChange={(sortOrder) => setDraft({ ...draft, sortOrder })}
                      />
                      <label className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={draft.active}
                          onChange={(event) => setDraft({ ...draft, active: event.target.checked })}
                        />
                        Active on the public website
                      </label>
                      <FormActions saving={saving} onCancel={startCreate} />
                    </form>
                  ) : (
                    <form onSubmit={saveRecord} className="mt-5 space-y-4">
                      <Field
                        label="Title"
                        value={draft.title}
                        onChange={(title) => setDraft({ ...draft, title })}
                        required
                      />
                      {current === "documents" && (
                        <>
                          <Field
                            label="Category"
                            value={draft.category}
                            onChange={(category) => setDraft({ ...draft, category })}
                          />
                          <TextField
                            label="Description"
                            value={draft.description}
                            onChange={(description) => setDraft({ ...draft, description })}
                          />
                        </>
                      )}
                      {current === "publications" && (
                        <>
                          <Field
                            label="Type"
                            value={draft.publicationType}
                            onChange={(publicationType) => setDraft({ ...draft, publicationType })}
                            required
                          />
                          <Field
                            label="Year"
                            type="number"
                            min="1900"
                            max="2200"
                            value={draft.publicationYear}
                            onChange={(publicationYear) => setDraft({ ...draft, publicationYear })}
                            required
                          />
                          <TextField
                            label="Description"
                            value={draft.description}
                            onChange={(description) => setDraft({ ...draft, description })}
                          />
                          <StatusSelect
                            value={draft.status}
                            onChange={(status) => setDraft({ ...draft, status })}
                          />
                        </>
                      )}
                      {current === "news" && (
                        <>
                          <div className="space-y-2">
                            <Label htmlFor="news-category">Category</Label>
                            <select
                              id="news-category"
                              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                              value={draft.category}
                              onChange={(event) =>
                                setDraft({ ...draft, category: event.target.value })
                              }
                            >
                              <option value="announcement">Announcement</option>
                              <option value="event">Event</option>
                              <option value="tender">Tender</option>
                              <option value="publication">Publication</option>
                              <option value="notice">Notice</option>
                            </select>
                          </div>
                          <TextField
                            label="Summary"
                            value={draft.description}
                            onChange={(description) => setDraft({ ...draft, description })}
                          />
                          <TextField
                            label="Full content"
                            value={draft.content}
                            onChange={(content) => setDraft({ ...draft, content })}
                          />
                          <StatusSelect
                            value={draft.status}
                            onChange={(status) => setDraft({ ...draft, status })}
                          />
                        </>
                      )}
                      <div className="space-y-2">
                        <Label htmlFor="content-file">
                          {current === "news" ? "Cover image" : "PDF file"}
                        </Label>
                        <Input
                          id="content-file"
                          type="file"
                          accept={
                            current === "news"
                              ? "image/jpeg,image/png,image/webp"
                              : "application/pdf,.pdf"
                          }
                          required={!editing && current !== "news"}
                          onChange={(event) =>
                            setDraft({ ...draft, file: event.target.files?.[0] ?? null })
                          }
                        />
                        {editing && (
                          <p className="text-xs text-muted-foreground">
                            Leave empty to keep the current file.
                          </p>
                        )}
                      </div>
                      <FormActions saving={saving} onCancel={startCreate} />
                    </form>
                  )}
                </div>
              </div>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  required = false,
  type = "text",
  min,
  max,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  type?: string;
  min?: string;
  max?: string;
}) {
  const id = `field-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        min={min}
        max={max}
        required={required}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}

function TextField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const id = `field-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Textarea id={id} value={value} onChange={(event) => onChange(event.target.value)} rows={4} />
    </div>
  );
}

function StatusSelect({
  value,
  onChange,
}: {
  value: Draft["status"];
  onChange: (value: Draft["status"]) => void;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor="content-status">Status</Label>
      <select
        id="content-status"
        className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
        value={value}
        onChange={(event) => onChange(event.target.value as Draft["status"])}
      >
        <option value="draft">Draft</option>
        <option value="published">Published</option>
      </select>
    </div>
  );
}

function FormActions({ saving, onCancel }: { saving: boolean; onCancel: () => void }) {
  return (
    <div className="flex flex-wrap gap-2 pt-2">
      <Button type="submit" disabled={saving}>
        <Check className="mr-2 h-4 w-4" />
        {saving ? "Saving…" : "Save"}
      </Button>
      <Button type="button" variant="outline" onClick={onCancel} disabled={saving}>
        <FileText className="mr-2 h-4 w-4" />
        Clear
      </Button>
    </div>
  );
}
