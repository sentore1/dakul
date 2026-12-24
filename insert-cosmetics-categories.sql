-- ============================================================================
-- INSERT COSMETICS CATEGORIES
-- ============================================================================
-- This SQL creates categories matching your cosmetics products
-- Run this in Supabase SQL Editor after combined-setup.sql
-- ============================================================================

-- Clear existing categories (optional - comment out if you want to keep existing)
-- DELETE FROM categories;

-- Insert cosmetics categories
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

-- Grant permissions for categories
GRANT SELECT ON categories TO anon;
GRANT SELECT ON categories TO authenticated;

-- Verify categories were inserted
SELECT 
  id,
  name,
  created_at
FROM categories
ORDER BY name;

-- Count total categories
SELECT COUNT(*) as total_categories FROM categories;

-- ============================================================================
-- SUCCESS MESSAGE
-- ============================================================================
-- If you see 8 categories listed above, you're all set!
-- The ShopByCategory component will now show icons for:
-- - Serum (droplet icon)
-- - Moisturizer (box icon)
-- - Cleanser (sparkle icon)
-- - Toner (cloud icon)
-- - Mask (smiley icon)
-- - Eye Care (eye icon)
-- - Lip Care (heart icon)
-- - Body Care (person icon)
-- ============================================================================
