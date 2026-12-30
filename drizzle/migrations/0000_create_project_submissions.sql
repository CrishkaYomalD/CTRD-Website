CREATE TABLE public.project_submissions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  portal TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  objectives TEXT NOT NULL,
  institution TEXT NOT NULL,
  status TEXT NOT NULL,
  start_date DATE,
  end_date DATE,
  contact_name TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  contact_phone TEXT NOT NULL,
  attachment_path TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);
GRANT INSERT ON public.project_submissions TO anon, authenticated;
GRANT ALL ON public.project_submissions TO service_role;
ALTER TABLE public.project_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit projects"
  ON public.project_submissions FOR INSERT TO anon, authenticated
  WITH CHECK (
    portal IN ('collaboration','internal','external')
    AND length(title) BETWEEN 1 AND 200
    AND length(description) BETWEEN 1 AND 3000
    AND length(objectives) BETWEEN 1 AND 2000
    AND length(institution) BETWEEN 1 AND 200
    AND status IN ('Proposed','Ongoing','Completed')
    AND length(contact_name) BETWEEN 1 AND 120
    AND length(contact_email) BETWEEN 3 AND 255
    AND length(contact_phone) BETWEEN 7 AND 30
  );