
-- Expand articles table with E-E-A-T and rich content fields
ALTER TABLE public.articles
  ADD COLUMN IF NOT EXISTS tags text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS reviewer text,
  ADD COLUMN IF NOT EXISTS reviewer_credentials text,
  ADD COLUMN IF NOT EXISTS author_slug text NOT NULL DEFAULT 'wellme-editorial',
  ADD COLUMN IF NOT EXISTS key_takeaways text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS faqs jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS sources jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS seo_title text,
  ADD COLUMN IF NOT EXISTS seo_description text,
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'published';

CREATE INDEX IF NOT EXISTS articles_category_idx ON public.articles (category);
CREATE INDEX IF NOT EXISTS articles_status_idx ON public.articles (status);
CREATE INDEX IF NOT EXISTS articles_tags_idx ON public.articles USING GIN (tags);

-- Authors table (E-E-A-T)
CREATE TABLE IF NOT EXISTS public.authors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  bio text NOT NULL DEFAULT '',
  credentials text NOT NULL DEFAULT '',
  avatar text,
  twitter text,
  linkedin text,
  website text,
  is_medical_reviewer boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.authors TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.authors TO authenticated;
GRANT ALL ON public.authors TO service_role;

ALTER TABLE public.authors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read authors"
  ON public.authors FOR SELECT TO anon USING (true);
CREATE POLICY "Public can read authors auth"
  ON public.authors FOR SELECT TO authenticated USING (true);

-- Seed a default author
INSERT INTO public.authors (slug, name, bio, credentials, is_medical_reviewer)
VALUES (
  'wellme-editorial',
  'WellMe Editorial Team',
  'The WellMe Editorial Team researches and writes practical, evidence-based health and wellness content, reviewed against peer-reviewed sources and updated regularly.',
  'Health journalists and researchers',
  false
) ON CONFLICT (slug) DO NOTHING;
