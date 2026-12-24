-- ============================================================================
-- SETUP NAVIGATION CATEGORIES FOR HEADER
-- ============================================================================
-- Run this in Supabase SQL Editor to populate navigation menu
-- These categories will appear in the header navigation bar
-- ============================================================================

-- Clear existing categories
DELETE FROM categories;

-- Insert navigation categories (13 items)
INSERT INTO categories (name) VALUES
  ('Brands'),
  ('New'),
  ('Skin Care'),
  ('Makeup'),
  ('Hair'),
  ('Tools'),
  ('Body'),
  ('HSA/FSA'),
  ('Men''s'),
  ('Holiday'),
  ('Sale'),
  ('Blogs'),
  ('Videos')
ON CONFLICT (name) DO NOTHING;

-- Grant permissions
GRANT SELECT ON categories TO anon;
GRANT SELECT ON categories TO authenticated;

-- Refresh schema
NOTIFY pgrst, 'reload schema';

-- ============================================================================
-- VERIFICATION
-- ============================================================================

-- Check all categories
SELECT 
  id,
  name,
  created_at
FROM categories
ORDER BY name;

-- Count total categories
SELECT COUNT(*) as total_categories FROM categories;

-- ============================================================================
-- RESULT
-- ============================================================================
-- You should see 13 categories:
-- 1. Brands
-- 2. New
-- 3. Skin Care
-- 4. Makeup
-- 5. Hair
-- 6. Tools
-- 7. Body
-- 8. HSA/FSA
-- 9. Men's
-- 10. Holiday
-- 11. Sale
-- 12. Blogs
-- 13. Videos
--
-- After running this SQL, refresh your page at http://localhost:3000
-- The navigation bar will show these 13 categories!
-- ============================================================================
