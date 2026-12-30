CREATE TABLE public.transport_together_submissions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  contact TEXT NOT NULL,
  message TEXT NOT NULL,
  attachment_path TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

GRANT INSERT ON public.transport_together_submissions TO anon, authenticated;
GRANT ALL ON public.transport_together_submissions TO service_role;

ALTER TABLE public.transport_together_submissions ENABLE ROW LEVEL SECURITY;

-- Anyone (including anonymous visitors) may submit a contribution.
CREATE POLICY "Anyone can submit"
  ON public.transport_together_submissions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    length(name) BETWEEN 1 AND 120
    AND length(email) BETWEEN 3 AND 255
    AND length(contact) BETWEEN 7 AND 30
    AND length(message) BETWEEN 1 AND 2000
  );

-- No SELECT policy: submissions are only readable via service_role (Cloud dashboard / admin).