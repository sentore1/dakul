-- Update featured cards to use product images from products table
-- This matches featured_cards with their corresponding products by name/category
-- Run this in Supabase SQL Editor

-- Update Apple Watch card to use product image
UPDATE featured_cards fc
SET 
  image_url = subquery.image,
  product_name = subquery.name
FROM (
  SELECT p.image, p.name
  FROM products p
  WHERE (p.name ILIKE '%apple watch%' OR p.name ILIKE '%watch%series%')
    AND p.image IS NOT NULL
    AND p.image != ''
  ORDER BY p.created_at DESC
  LIMIT 1
) AS subquery
WHERE fc.product_id = 'apple-watch-series-9'
  AND fc.section IN ('hero', 'bento');

-- Update MacBook card to use product image
UPDATE featured_cards fc
SET 
  image_url = subquery.image,
  product_name = subquery.name
FROM (
  SELECT p.image, p.name
  FROM products p
  WHERE (p.name ILIKE '%macbook%' OR p.name ILIKE '%laptop%m3%')
    AND p.image IS NOT NULL
    AND p.image != ''
  ORDER BY p.created_at DESC
  LIMIT 1
) AS subquery
WHERE fc.product_id = 'macbook-pro-14-m3'
  AND fc.section IN ('hero', 'bento');

-- Update Gaming PC card to use product image
UPDATE featured_cards fc
SET 
  image_url = subquery.image,
  product_name = subquery.name
FROM (
  SELECT p.image, p.name
  FROM products p
  WHERE (p.name ILIKE '%gaming%pc%' OR p.name ILIKE '%rtx%4070%')
    AND p.image IS NOT NULL
    AND p.image != ''
  ORDER BY p.created_at DESC
  LIMIT 1
) AS subquery
WHERE fc.product_id = 'gaming-pc-rtx-4070-ti'
  AND fc.section IN ('hero', 'bento');

-- Update USB Flash Drive card to use product image
UPDATE featured_cards fc
SET 
  image_url = subquery.image,
  product_name = subquery.name
FROM (
  SELECT p.image, p.name
  FROM products p
  WHERE (p.name ILIKE '%sandisk%' OR p.name ILIKE '%usb%flash%' OR p.name ILIKE '%flash%drive%256%')
    AND p.image IS NOT NULL
    AND p.image != ''
  ORDER BY p.created_at DESC
  LIMIT 1
) AS subquery
WHERE fc.product_id = 'usb-sandisk-256gb'
  AND fc.section IN ('hero', 'bento');

-- Update Vizio TV card to use product image (if exists)
UPDATE featured_cards fc
SET 
  image_url = subquery.image,
  product_name = subquery.name
FROM (
  SELECT p.image, p.name
  FROM products p
  WHERE (p.name ILIKE '%vizio%75%' OR p.name ILIKE '%vizio%quantum%')
    AND p.image IS NOT NULL
    AND p.image != ''
  ORDER BY p.created_at DESC
  LIMIT 1
) AS subquery
WHERE fc.product_id = 'vizio-75'
  AND fc.section IN ('hero', 'bento');

-- Keep Sayona Fridge as is (user wants to keep fridge image)
-- No update needed for fridge

-- Verify the updates
SELECT 
  fc.product_id,
  fc.product_name,
  fc.section,
  fc.image_url,
  fc.card_size
FROM featured_cards fc
WHERE fc.section IN ('hero', 'bento')
  AND fc.enabled = true
ORDER BY fc.section, fc.position;

-- Keep Sayona Fridge as is (user wants to keep fridge image)
-- No update needed for fridge

-- Verify the updates
SELECT 
  fc.product_id,
  fc.product_name,
  fc.section,
  fc.image_url,
  fc.card_size
FROM featured_cards fc
WHERE fc.section IN ('hero', 'bento')
  AND fc.enabled = true
ORDER BY fc.section, fc.position;
