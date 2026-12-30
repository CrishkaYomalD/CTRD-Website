CREATE OR REPLACE FUNCTION public.is_ntc_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SET search_path = ''
AS $$
  SELECT coalesce(
    auth.jwt() -> 'app_metadata' ->> 'role' = 'admin'
    OR (auth.jwt() -> 'app_metadata' -> 'roles') ? 'admin',
    false
  );
$$;

GRANT EXECUTE ON FUNCTION public.is_ntc_admin() TO anon, authenticated;

CREATE TABLE IF NOT EXISTS public.ntc_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT 'General',
  file_path text NOT NULL UNIQUE,
  original_filename text NOT NULL,
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.ntc_publications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  publication_type text NOT NULL DEFAULT 'Report',
  publication_year integer NOT NULL,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  file_path text NOT NULL UNIQUE,
  original_filename text NOT NULL,
  published_at timestamptz,
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.ntc_news (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  summary text NOT NULL DEFAULT '',
  content text NOT NULL DEFAULT '',
  category text NOT NULL CHECK (category IN ('announcement', 'event', 'tender', 'publication', 'notice')),
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  cover_image_path text,
  original_cover_filename text,
  published_at timestamptz,
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.ntc_site_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  content_type text NOT NULL CHECK (content_type IN (
    'homepage_announcement',
    'important_notice',
    'featured_publication',
    'featured_research_project'
  )),
  title text NOT NULL,
  body text NOT NULL DEFAULT '',
  link_url text,
  related_id text,
  sort_order integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.ntc_documents TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ntc_publications TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ntc_news TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ntc_site_content TO authenticated;
GRANT SELECT ON public.ntc_publications, public.ntc_news, public.ntc_site_content TO anon;

CREATE INDEX IF NOT EXISTS ntc_publications_published_idx
  ON public.ntc_publications (published_at DESC)
  WHERE status = 'published';
CREATE INDEX IF NOT EXISTS ntc_news_published_idx
  ON public.ntc_news (published_at DESC)
  WHERE status = 'published';
CREATE INDEX IF NOT EXISTS ntc_site_content_active_idx
  ON public.ntc_site_content (content_type, sort_order)
  WHERE is_active;

ALTER TABLE public.ntc_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ntc_publications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ntc_news ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ntc_site_content ENABLE ROW LEVEL SECURITY;

CREATE POLICY ntc_documents_admin_all
  ON public.ntc_documents FOR ALL TO authenticated
  USING (public.is_ntc_admin())
  WITH CHECK (public.is_ntc_admin());

CREATE POLICY ntc_publications_public_read
  ON public.ntc_publications FOR SELECT TO anon, authenticated
  USING (status = 'published' OR public.is_ntc_admin());
CREATE POLICY ntc_publications_admin_write
  ON public.ntc_publications FOR ALL TO authenticated
  USING (public.is_ntc_admin())
  WITH CHECK (public.is_ntc_admin());

CREATE POLICY ntc_news_public_read
  ON public.ntc_news FOR SELECT TO anon, authenticated
  USING (status = 'published' OR public.is_ntc_admin());
CREATE POLICY ntc_news_admin_write
  ON public.ntc_news FOR ALL TO authenticated
  USING (public.is_ntc_admin())
  WITH CHECK (public.is_ntc_admin());

CREATE POLICY ntc_site_content_public_read
  ON public.ntc_site_content FOR SELECT TO anon, authenticated
  USING (is_active OR public.is_ntc_admin());
CREATE POLICY ntc_site_content_admin_write
  ON public.ntc_site_content FOR ALL TO authenticated
  USING (public.is_ntc_admin())
  WITH CHECK (public.is_ntc_admin());

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('ntc-internal-documents', 'ntc-internal-documents', false, 20971520, ARRAY['application/pdf']),
  ('ntc-publications', 'ntc-publications', false, 20971520, ARRAY['application/pdf']),
  ('ntc-news-covers', 'ntc-news-covers', false, 8388608, ARRAY['image/jpeg', 'image/png', 'image/webp'])
ON CONFLICT (id) DO UPDATE SET public = false;

CREATE POLICY ntc_internal_documents_admin_select
  ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'ntc-internal-documents' AND public.is_ntc_admin());
CREATE POLICY ntc_internal_documents_admin_insert
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'ntc-internal-documents' AND public.is_ntc_admin());
CREATE POLICY ntc_internal_documents_admin_update
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'ntc-internal-documents' AND public.is_ntc_admin())
  WITH CHECK (bucket_id = 'ntc-internal-documents' AND public.is_ntc_admin());
CREATE POLICY ntc_internal_documents_admin_delete
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'ntc-internal-documents' AND public.is_ntc_admin());

CREATE POLICY ntc_publications_public_published_select
  ON storage.objects FOR SELECT TO anon, authenticated
  USING (
    bucket_id = 'ntc-publications'
    AND (
      public.is_ntc_admin()
      OR EXISTS (
        SELECT 1 FROM public.ntc_publications AS publication
        WHERE publication.file_path = name AND publication.status = 'published'
      )
    )
  );
CREATE POLICY ntc_publications_admin_insert
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'ntc-publications' AND public.is_ntc_admin());
CREATE POLICY ntc_publications_admin_update
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'ntc-publications' AND public.is_ntc_admin())
  WITH CHECK (bucket_id = 'ntc-publications' AND public.is_ntc_admin());
CREATE POLICY ntc_publications_admin_delete
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'ntc-publications' AND public.is_ntc_admin());

CREATE POLICY ntc_news_covers_public_published_select
  ON storage.objects FOR SELECT TO anon, authenticated
  USING (
    bucket_id = 'ntc-news-covers'
    AND (
      public.is_ntc_admin()
      OR EXISTS (
        SELECT 1 FROM public.ntc_news AS news
        WHERE news.cover_image_path = name AND news.status = 'published'
      )
    )
  );
CREATE POLICY ntc_news_covers_admin_insert
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'ntc-news-covers' AND public.is_ntc_admin());
CREATE POLICY ntc_news_covers_admin_update
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'ntc-news-covers' AND public.is_ntc_admin())
  WITH CHECK (bucket_id = 'ntc-news-covers' AND public.is_ntc_admin());
CREATE POLICY ntc_news_covers_admin_delete
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'ntc-news-covers' AND public.is_ntc_admin());
