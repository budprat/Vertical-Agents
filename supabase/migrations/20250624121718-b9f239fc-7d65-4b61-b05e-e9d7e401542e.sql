
-- Create storage buckets for different file types
INSERT INTO storage.buckets (id, name, public) VALUES 
  ('agent-documents', 'agent-documents', true),
  ('agent-logos', 'agent-logos', true),
  ('generated-content', 'generated-content', true);

-- Create policies for agent-documents bucket
CREATE POLICY "Users can view their own agent documents" 
  ON storage.objects FOR SELECT 
  USING (bucket_id = 'agent-documents' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can upload their own agent documents" 
  ON storage.objects FOR INSERT 
  WITH CHECK (bucket_id = 'agent-documents' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can update their own agent documents" 
  ON storage.objects FOR UPDATE 
  USING (bucket_id = 'agent-documents' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete their own agent documents" 
  ON storage.objects FOR DELETE 
  USING (bucket_id = 'agent-documents' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Create policies for agent-logos bucket
CREATE POLICY "Users can view their own agent logos" 
  ON storage.objects FOR SELECT 
  USING (bucket_id = 'agent-logos' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can upload their own agent logos" 
  ON storage.objects FOR INSERT 
  WITH CHECK (bucket_id = 'agent-logos' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can update their own agent logos" 
  ON storage.objects FOR UPDATE 
  USING (bucket_id = 'agent-logos' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete their own agent logos" 
  ON storage.objects FOR DELETE 
  USING (bucket_id = 'agent-logos' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Create policies for generated-content bucket
CREATE POLICY "Users can view their own generated content" 
  ON storage.objects FOR SELECT 
  USING (bucket_id = 'generated-content' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can upload their own generated content" 
  ON storage.objects FOR INSERT 
  WITH CHECK (bucket_id = 'generated-content' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can update their own generated content" 
  ON storage.objects FOR UPDATE 
  USING (bucket_id = 'generated-content' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete their own generated content" 
  ON storage.objects FOR DELETE 
  USING (bucket_id = 'generated-content' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Create a table to track file metadata
CREATE TABLE public.file_uploads (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  agent_id UUID REFERENCES agents(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_size BIGINT NOT NULL,
  mime_type TEXT NOT NULL,
  bucket_name TEXT NOT NULL,
  file_type TEXT NOT NULL CHECK (file_type IN ('document', 'logo', 'generated')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on file_uploads table
ALTER TABLE public.file_uploads ENABLE ROW LEVEL SECURITY;

-- Create policies for file_uploads table
CREATE POLICY "Users can view their own file uploads" 
  ON public.file_uploads 
  FOR SELECT 
  USING (user_id = auth.uid());

CREATE POLICY "Users can create their own file uploads" 
  ON public.file_uploads 
  FOR INSERT 
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update their own file uploads" 
  ON public.file_uploads 
  FOR UPDATE 
  USING (user_id = auth.uid());

CREATE POLICY "Users can delete their own file uploads" 
  ON public.file_uploads 
  FOR DELETE 
  USING (user_id = auth.uid());

-- Create trigger to update updated_at timestamp
CREATE TRIGGER update_file_uploads_updated_at 
  BEFORE UPDATE ON public.file_uploads 
  FOR EACH ROW 
  EXECUTE FUNCTION update_updated_at_column();
