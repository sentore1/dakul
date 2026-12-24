-- ============================================================================
-- UPDATE ADMIN EMAIL TO dakulclean@gmail.com
-- ============================================================================
-- This script updates the admin email in RLS policies
-- Run this in your Supabase SQL Editor
-- ============================================================================

-- Drop old admin policy if it exists
DROP POLICY IF EXISTS "Admin can manage site settings" ON site_settings;

-- Create new admin policy with updated email
CREATE POLICY "Admin can manage site settings"
ON site_settings FOR ALL
TO authenticated
USING (auth.email() = 'dakulclean@gmail.com')
WITH CHECK (auth.email() = 'dakulclean@gmail.com');

-- Verify the policy was created
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd
FROM pg_policies
WHERE tablename = 'site_settings'
ORDER BY policyname;

-- ============================================================================
-- SUCCESS!
-- ============================================================================
-- Admin email updated to: dakulclean@gmail.com
--
-- Next steps:
-- 1. Create a Supabase account with email: dakulclean@gmail.com
-- 2. Go to your app login page: /login
-- 3. Sign up with: dakulclean@gmail.com
-- 4. Verify your email
-- 5. Login and you'll be redirected to /admin
-- ============================================================================
