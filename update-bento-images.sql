-- Update bento card images with correct individual product images
-- Run this in Supabase SQL Editor to fix the TV.png placeholder images

-- Change Sony TV/Apple Watch to compact (smallest size)
UPDATE featured_cards SET 
  image_url = '/images/smart-watuch.png',
  product_id = 'apple-watch-series-9',
  product_name = 'Apple Watch Series 9 GPS + Cellular',
  product_description = 'Advanced health features, Always-On Retina display, Water resistant with ECG & Blood Oxygen monitoring.',
  badge_text = 'BESTSELLER',
  badge_text_secondary = 'HEALTH TRACKER',
  card_size = 'compact',
  price = 450000
WHERE section = 'bento' AND product_id = 'sony-65';

-- Remove Gaming PC card
DELETE FROM featured_cards WHERE section = 'bento' AND product_id = 'samsung-75-qled';

-- Keep the Sayona Fridge card as compact size (original)
UPDATE featured_cards SET 
  image_url = '/images/SAYONA-REFRIGERATOR-RSF-408SBS.webp',
  product_id = 'sayona-fridge-408l',
  product_name = 'Sayona 408L Side-by-Side Fridge',
  product_description = 'Frost-free dual cooling, water dispenser & energy efficient.',
  price = 680000,
  card_size = 'compact'
WHERE section = 'bento' AND product_id = 'rwk-43';

UPDATE featured_cards SET image_url = '/products/vizio1.jpeg' WHERE section = 'bento' AND product_id = 'vizio-75';

-- Remove unwanted cards
DELETE FROM featured_cards WHERE section = 'bento' AND product_id IN ('macbook-pro-14-m3', 'lg-43', 'samsung-frame', 'hisense-75', 'rca-75');

-- Set Sayona Fridge card back to compact size
UPDATE featured_cards SET card_size = 'compact' WHERE section = 'bento' AND product_id = 'sayona-fridge-408l';

-- Verify the update
SELECT product_id, product_name, card_size, image_url FROM featured_cards WHERE section = 'bento' AND product_id = 'sayona-fridge-408l';
