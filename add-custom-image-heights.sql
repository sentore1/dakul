-- Add custom image height column to featured_cards table
-- This allows different cards to have different image sizes

-- Add image_height column (stores height in pixels, default 80)
ALTER TABLE featured_cards 
ADD COLUMN IF NOT EXISTS image_height INTEGER DEFAULT 80;

-- Set larger image height for MacBook card in hero section
UPDATE featured_cards 
SET image_height = 240 
WHERE section = 'hero' AND product_id = 'macbook-pro-14-m3';

-- Set standard height for USB card
UPDATE featured_cards 
SET image_height = 100 
WHERE section = 'hero' AND product_id = 'usb-sandisk-256gb';

-- Verify the changes
SELECT product_id, product_name, section, image_height 
FROM featured_cards 
WHERE section = 'hero' 
ORDER BY position;
