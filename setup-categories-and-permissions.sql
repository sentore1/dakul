-- ============================================================================
-- COMPLETE SETUP: CATEGORIES + PERMISSIONS
-- ============================================================================
-- Run this in Supabase SQL Editor to fix everything at once
-- ============================================================================

-- Step 1: Clear any existing categories (optional - comment out if you want to keep existing)
DELETE FROM categories;

-- Step 2: Insert cosmetics categories matching your products
INSERT INTO categories (name) VALUES
  ('Serum'),
  ('Moisturizer'),
  ('Cleanser'),
  ('Toner'),
  ('Mask'),
  ('Eye Care'),
  ('Lip Care'),
  ('Body Care')
ON CONFLICT (name) DO NOTHING;

-- Step 3: Grant SELECT permissions for categories
GRANT SELECT ON categories TO anon;
GRANT SELECT ON categories TO authenticated;
GRANT USAGE ON SCHEMA public TO anon;
GRANT USAGE ON SCHEMA public TO authenticated;

-- Step 4: Grant SELECT permissions for products (if not already done)
GRANT SELECT ON products TO anon;
GRANT SELECT ON products TO authenticated;

-- Step 5: Refresh the schema
NOTIFY pgrst, 'reload schema';

-- ============================================================================
-- VERIFICATION QUERIES
-- ============================================================================

-- Check categories were inserted
SELECT 
  id,
  name,
  created_at
FROM categories
ORDER BY name;

-- Count categories
SELECT COUNT(*) as total_categories FROM categories;

-- Check products by category
SELECT 
  category,
  COUNT(*) as product_count
FROM products
WHERE category IN ('Serum', 'Moisturizer', 'Cleanser', 'Toner', 'Mask', 'Eye Care', 'Lip Care', 'Body Care')
GROUP BY category
ORDER BY category;

-- Check permissions
SELECT 
  grantee, 
  table_name, 
  privilege_type
FROM information_schema.role_table_grants
WHERE table_name IN ('categories', 'products')
  AND grantee IN ('anon', 'authenticated')
ORDER BY table_name, grantee;

-- ============================================================================
-- SUCCESS MESSAGE
-- ============================================================================
-- If you see 8 categories and permissions listed above, you're all set!
-- 
-- Now refresh your page at http://localhost:3000
-- 
-- You should see:
-- ✅ 8 colorful category circles with ICONS (not text)
-- ✅ Each icon matches the category:
--    - Serum: Droplet icon 🧪
--    - Moisturizer: Box icon 📦
--    - Cleanser: Sparkle icon ✨
--    - Toner: Cloud icon ☁️
--    - Mask: Smiley icon 😊
--    - Eye Care: Eye icon 👁️
--    - Lip Care: Heart icon ❤️
--    - Body Care: Person icon 👤
-- ============================================================================
