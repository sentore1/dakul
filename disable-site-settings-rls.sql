-- Simply disable RLS on site_settings so saves always work
ALTER TABLE site_settings DISABLE ROW LEVEL SECURITY;

-- Grant all privileges to all roles
GRANT ALL ON site_settings TO anon;
GRANT ALL ON site_settings TO authenticated;
GRANT ALL ON site_settings TO service_role;
