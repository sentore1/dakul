-- ============================================================================
-- SETUP UNIQUE CATEGORIES - Each with its own image
-- ============================================================================
-- Run this in Supabase SQL Editor
-- Each category will display its own unique image from /categories folder
-- ============================================================================

-- Clear existing categories
DELETE FROM categories;

-- Insert 7 unique categories matching your image files
INSERT INTO categories (name) VALUES
  ('Skin Care'),      -- Uses: SkinCare.png
  ('Hair Care'),      -- Uses: Haircare.png
  ('Makeup'),         -- Uses: Makeup.png
  ('Bath & Body'),    -- Uses: Bath and Body.png
  ('Tools'),          -- Uses: Tools.png
  ('Holiday Gift Guide'), -- Uses: Holiday Gift Guide.png
  ('New Products')    -- Uses: New products.png
ON CONFLICT (name) DO NOTHING;

-- Grant permissions
GRANT SELECT ON categories TO anon;
GRANT SELECT ON categories TO authenticated;

-- Refresh schema
NOTIFY pgrst, 'reload schema';

-- ============================================================================
-- VERIFICATION
-- ============================================================================

-- Check categories
SELECT 
  id,
  name,
  created_at
FROM categories
ORDER BY name;

-- ============================================================================
-- IMAGE MAPPING
-- ============================================================================
-- Each category displays these images:
-- 
-- 1. Skin Care       → /categories/SkinCare.png
-- 2. Hair Care       → /categories/Haircare.png
-- 3. Makeup          → /categories/Makeup.png
-- 4. Bath & Body     → /categories/Bath and Body.png
-- 5. Tools           → /categories/Tools.png
-- 6. Holiday Gift    → /categories/Holiday Gift Guide.png
-- 7. New Products    → /categories/New products.png
-- 
-- Now refresh your page at http://localhost:3000
-- Each category will show its unique product image!
-- Images will zoom 125% on hover (bigger zoom effect)
-- ============================================================================
