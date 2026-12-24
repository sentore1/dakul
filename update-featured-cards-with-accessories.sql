-- Update featured cards to use actual product images from your inventory
-- This replaces featured card images (except fridge) with real product images
-- Run this in Supabase SQL Editor

-- 1. Update Apple Watch card → Replace with a popular accessory product
UPDATE featured_cards fc
SET 
  image_url = p.image,
  product_name = p.name,
  price = p.price
FROM (
  SELECT p.image, p.name, p.price
  FROM products p
  WHERE p.category IN ('Accessories', 'Electronics')
    AND p.image IS NOT NULL
    AND p.image != ''
    AND (p.name ILIKE '%remote%' OR p.name ILIKE '%hisense%')
  ORDER BY p.price DESC
  LIMIT 1
) AS p
WHERE fc.product_id = 'apple-watch-series-9'
  AND fc.section IN ('hero', 'bento');

-- 2. Update MacBook card → Replace with TV Wall Bracket or another accessory
UPDATE featured_cards fc
SET 
  image_url = p.image,
  product_name = p.name,
  price = p.price
FROM (
  SELECT p.image, p.name, p.price
  FROM products p
  WHERE p.category IN ('Accessories', 'Electronics')
    AND p.image IS NOT NULL
    AND p.image != ''
    AND (p.name ILIKE '%tv wall bracket%' OR p.name ILIKE '%mount%')
  ORDER BY p.price DESC
  LIMIT 1
) AS p
WHERE fc.product_id = 'macbook-pro-14-m3'
  AND fc.section IN ('hero', 'bento');

-- 3. Update Gaming PC card → Replace with HDMI Cable or electronics
UPDATE featured_cards fc
SET 
  image_url = p.image,
  product_name = p.name,
  price = p.price
FROM (
  SELECT p.image, p.name, p.price
  FROM products p
  WHERE p.category IN ('Accessories', 'Electronics')
    AND p.image IS NOT NULL
    AND p.image != ''
    AND (p.name ILIKE '%hdmi%cable%' OR p.name ILIKE '%cable%')
  ORDER BY p.price DESC
  LIMIT 1
) AS p
WHERE fc.product_id = 'gaming-pc-rtx-4070-ti'
  AND fc.section IN ('hero', 'bento');

-- 4. Update USB Flash Drive card → Replace with Pepisky Surge Protector
UPDATE featured_cards fc
SET 
  image_url = p.image,
  product_name = p.name,
  price = p.price
FROM (
  SELECT p.image, p.name, p.price
  FROM products p
  WHERE p.category IN ('Accessories', 'Electronics')
    AND p.image IS NOT NULL
    AND p.image != ''
    AND (p.name ILIKE '%pepisky%' OR p.name ILIKE '%surge protector%')
  ORDER BY p.created_at DESC
  LIMIT 1
) AS p
WHERE fc.product_id = 'usb-sandisk-256gb'
  AND fc.section IN ('hero', 'bento');

-- 5. Update Vizio TV card → Use actual Vizio TV from products
UPDATE featured_cards fc
SET 
  image_url = p.image,
  product_name = p.name,
  price = p.price
FROM (
  SELECT p.image, p.name, p.price
  FROM products p
  WHERE (p.name ILIKE '%vizio%75%' OR p.name ILIKE '%vizio%quantum%')
    AND p.image IS NOT NULL
    AND p.image != ''
  ORDER BY p.created_at DESC
  LIMIT 1
) AS p
WHERE fc.product_id = 'vizio-75'
  AND fc.section IN ('hero', 'bento');

-- Keep Sayona Fridge as is (user wants to keep fridge image)
-- No update needed for fridge

-- Verify the updates
SELECT 
  fc.section,
  fc.position,
  fc.product_id,
  fc.product_name,
  fc.price,
  fc.image_url,
  fc.card_size,
  fc.enabled
FROM featured_cards fc
WHERE fc.section IN ('hero', 'bento')
  AND fc.enabled = true
ORDER BY 
  CASE fc.section 
    WHEN 'hero' THEN 1 
    WHEN 'bento' THEN 2 
  END,
  fc.position;

-- Show what products are available for reference
SELECT 
  'Available Accessories:' as info,
  p.name,
  p.category,
  p.price,
  p.image
FROM products p
WHERE p.category IN ('Accessories', 'Electronics')
  AND p.image IS NOT NULL
  AND p.image != ''
ORDER BY p.category, p.price DESC
LIMIT 20;
