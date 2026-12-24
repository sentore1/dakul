-- Fix products table permissions for anonymous access
-- Run this in your Supabase SQL Editor

-- Grant SELECT permission to anon role
GRANT SELECT ON public.products TO anon;
GRANT SELECT ON public.categories TO anon;
GRANT SELECT ON public.site_settings TO anon;

-- Enable Row Level Security (if not already enabled)
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- Create policies to allow public read access
CREATE POLICY "Allow public read access to products" 
ON public.products FOR SELECT 
TO anon 
USING (true);

CREATE POLICY "Allow public read access to categories" 
ON public.categories FOR SELECT 
TO anon 
USING (true);

CREATE POLICY "Allow public read access to site_settings" 
ON public.site_settings FOR SELECT 
TO anon 
USING (true);

-- Verify permissions
SELECT 
  schemaname, 
  tablename, 
  tableowner,
  rowsecurity
FROM pg_tables 
WHERE schemaname = 'public' 
  AND tablename IN ('products', 'categories', 'site_settings');
