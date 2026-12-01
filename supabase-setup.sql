-- Create case_studies table
CREATE TABLE case_studies (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  type TEXT NOT NULL,
  summary TEXT NOT NULL,
  accent TEXT NOT NULL DEFAULT 'blue',
  metrics TEXT[] DEFAULT '{}',
  hook TEXT NOT NULL,
  problem TEXT NOT NULL,
  exploration TEXT NOT NULL,
  solution TEXT NOT NULL,
  results TEXT[] DEFAULT '{}',
  published BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on slug for faster lookups
CREATE INDEX idx_case_studies_slug ON case_studies(slug);

-- Create index on published status
CREATE INDEX idx_case_studies_published ON case_studies(published);

-- Enable Row Level Security
ALTER TABLE case_studies ENABLE ROW LEVEL SECURITY;

-- Create policies
-- Allow public read access to published case studies
CREATE POLICY "Public published case studies are viewable by everyone"
  ON case_studies FOR SELECT
  USING (published = true);

-- Allow full access to authenticated users (for admin panel)
CREATE POLICY "Authenticated users can manage case studies"
  ON case_studies FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to automatically update updated_at
CREATE TRIGGER update_case_studies_updated_at
  BEFORE UPDATE ON case_studies
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
