-- Check if products table exists and has data
-- Run this in Supabase SQL Editor

-- 1. Check if products exist
SELECT COUNT(*) as total_products FROM products;

-- 2. Show first 10 products
SELECT id, name, price, currency, category, image, created_at 
FROM products 
ORDER BY created_at DESC 
LIMIT 10;

-- 3. Count products by category
SELECT category, COUNT(*) as count 
FROM products 
GROUP BY category 
ORDER BY count DESC;

-- 4. Check for products with missing or null images
SELECT COUNT(*) as products_with_null_images 
FROM products 
WHERE image IS NULL OR image = '';

-- 5. Check table structure
SELECT column_name, data_type, character_maximum_length, is_nullable
FROM information_schema.columns
WHERE table_name = 'products'
ORDER BY ordinal_position;
