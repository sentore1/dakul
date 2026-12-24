-- ============================================
-- FIX PRODUCTS TABLE PERMISSIONS
-- ============================================
-- Run this in Supabase SQL Editor to fix "permission denied" error
-- ============================================

-- 1. Grant basic SELECT permission to anon role (required for public read access)
GRANT SELECT ON public.products TO anon;
GRANT SELECT ON public.products TO authenticated;

-- 2. Enable RLS (if not already enabled)
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- 3. Drop existing policies if they exist (to avoid conflicts)
DROP POLICY IF EXISTS "Products are viewable by everyone" ON products;
DROP POLICY IF EXISTS "Admin can manage products" ON products;
DROP POLICY IF EXISTS "Enable read access for all users" ON products;

-- 4. Create a simple RLS policy to allow public read access
CREATE POLICY "Enable read access for all users"
ON products
FOR SELECT
TO anon, authenticated
USING (true);

-- 5. Allow admin operations (for authenticated users)
CREATE POLICY "Admin can manage products"
ON products
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- 6. Verify the policies were created
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual
FROM pg_policies
WHERE tablename = 'products';

-- 7. Test query (should return products count)
SELECT COUNT(*) as total_products FROM products;

-- ============================================
-- DONE! Now test your app - products should show up
-- ============================================
