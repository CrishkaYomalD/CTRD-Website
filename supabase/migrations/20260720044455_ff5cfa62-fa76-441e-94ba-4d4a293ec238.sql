CREATE POLICY "Anyone can upload transport-together attachments"
  ON storage.objects
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (bucket_id = 'transport-together-attachments');