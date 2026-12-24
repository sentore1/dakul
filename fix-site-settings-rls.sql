-- Drop all existing policies on site_settings
DROP POLICY IF EXISTS "Allow admin full access to site_settings" ON site_settings;
DROP POLICY IF EXISTS "Allow public read access to site_settings" ON site_settings;
DROP POLICY IF EXISTS "Allow service role full access to site_settings" ON site_settings;
DROP POLICY IF EXISTS "Allow admin to update site_settings" ON site_settings;

-- Enable RLS
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read
CREATE POLICY "Allow public read"
ON site_settings FOR SELECT
TO public
USING (true);

-- Allow authenticated admin full access (insert, update, delete)
CREATE POLICY "Allow admin full access"
ON site_settings FOR ALL
TO authenticated
USING (auth.email() = 'asnathie02@gmail.com')
WITH CHECK (auth.email() = 'asnathie02@gmail.com');

-- Allow service role full access
CREATE POLICY "Allow service role full access"
ON site_settings FOR ALL
TO service_role
USING (true)
WITH CHECK (true);
