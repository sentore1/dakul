-- Sync featured cards with actual product images from products table
-- This script updates featured_cards to use the actual product images
-- except for the Sayona Fridge which should keep its current image
-- Run this in Supabase SQL Editor

-- First, let's see what products we have that match our featured cards
-- (Uncomment to check before updating)
/*
SELECT 
  p.id,
  p.name,
  p.category,
  p.image,
  p.price
FROM products p
WHERE 
  p.name ILIKE '%apple watch%' 
  OR p.name ILIKE '%macbook%'
  OR p.name ILIKE '%gaming%pc%'
  OR p.name ILIKE '%sandisk%'
  OR p.name ILIKE '%usb%flash%'
  OR p.name ILIKE '%vizio%'
ORDER BY p.category, p.name;
*/

-- Update featured cards with product images (all except fridge)

-- 1. Update Apple Watch card
UPDATE featured_cards fc
SET 
  image_url = COALESCE(
    (SELECT p.image FROM products p 
     WHERE (p.name ILIKE '%apple%watch%series%9%' OR p.name ILIKE '%apple watch%')
     AND p.image IS NOT NULL 
     AND p.image != ''
     ORDER BY p.created_at DESC 
     LIMIT 1),
    fc.image_url
  )
WHERE fc.product_id = 'apple-watch-series-9'
  AND fc.enabled = true;

-- 2. Update MacBook Pro card
UPDATE featured_cards fc
SET 
  image_url = COALESCE(
    (SELECT p.image FROM products p 
     WHERE (p.name ILIKE '%macbook%pro%14%' OR p.name ILIKE '%macbook%m3%')
     AND p.image IS NOT NULL 
     AND p.image != ''
     ORDER BY p.created_at DESC 
     LIMIT 1),
    fc.image_url
  )
WHERE fc.product_id = 'macbook-pro-14-m3'
  AND fc.enabled = true;

-- 3. Update Gaming PC card
UPDATE featured_cards fc
SET 
  image_url = COALESCE(
    (SELECT p.image FROM products p 
     WHERE (p.name ILIKE '%gaming%pc%' OR (p.name ILIKE '%rtx%' AND p.name ILIKE '%4070%'))
     AND p.image IS NOT NULL 
     AND p.image != ''
     ORDER BY p.created_at DESC 
     LIMIT 1),
    fc.image_url
  )
WHERE fc.product_id = 'gaming-pc-rtx-4070-ti'
  AND fc.enabled = true;

-- 4. Update SanDisk USB card
UPDATE featured_cards fc
SET 
  image_url = COALESCE(
    (SELECT p.image FROM products p 
     WHERE (p.name ILIKE '%sandisk%256%' OR (p.name ILIKE '%usb%' AND p.name ILIKE '%256gb%'))
     AND p.image IS NOT NULL 
     AND p.image != ''
     ORDER BY p.created_at DESC 
     LIMIT 1),
    fc.image_url
  )
WHERE fc.product_id = 'usb-sandisk-256gb'
  AND fc.enabled = true;

-- 5. Update Vizio TV card
UPDATE featured_cards fc
SET 
  image_url = COALESCE(
    (SELECT p.image FROM products p 
     WHERE (p.name ILIKE '%vizio%75%' OR p.name ILIKE '%vizio%quantum%')
     AND p.image IS NOT NULL 
     AND p.image != ''
     ORDER BY p.created_at DESC 
     LIMIT 1),
    fc.image_url
  )
WHERE fc.product_id = 'vizio-75'
  AND fc.enabled = true;

-- DO NOT update Sayona Fridge - keep its current image
-- (User specifically said to keep fridge image)

-- Display results to verify
SELECT 
  fc.section,
  fc.position,
  fc.product_id,
  fc.product_name,
  fc.image_url as featured_image,
  fc.card_size,
  fc.enabled,
  CASE 
    WHEN fc.product_id = 'sayona-fridge-408l' THEN '(Kept original fridge image)'
    ELSE '(Updated from products table)'
  END as update_status
FROM featured_cards fc
WHERE fc.section IN ('hero', 'bento')
ORDER BY 
  CASE fc.section 
    WHEN 'hero' THEN 1 
    WHEN 'bento' THEN 2 
  END,
  fc.position;

-- Optional: Show which products were matched
SELECT 
  'Products available for matching:' as info,
  p.name,
  p.category,
  p.image,
  p.price
FROM products p
WHERE 
  p.name ILIKE '%apple watch%' 
  OR p.name ILIKE '%macbook%'
  OR p.name ILIKE '%gaming%'
  OR p.name ILIKE '%sandisk%'
  OR p.name ILIKE '%usb%flash%'
  OR p.name ILIKE '%vizio%'
ORDER BY p.category, p.name;
