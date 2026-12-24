-- Create featured_cards table for managing bento/hero cards
-- Run this in your Supabase SQL Editor

CREATE TABLE IF NOT EXISTS featured_cards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  position INTEGER NOT NULL DEFAULT 0,
  enabled BOOLEAN DEFAULT true,
  
  -- Card type and location
  card_type VARCHAR(50) NOT NULL DEFAULT 'product', -- 'product', 'hero', 'promo'
  section VARCHAR(50) NOT NULL DEFAULT 'hero', -- 'hero', 'bento'
  
  -- Product details
  product_id VARCHAR(100) NOT NULL,
  product_name VARCHAR(255) NOT NULL,
  product_description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  currency VARCHAR(10) DEFAULT 'RWF',
  
  -- Image
  image_url TEXT NOT NULL,
  
  -- Badges and labels
  badge_text VARCHAR(50),
  badge_color VARCHAR(50), -- 'green', 'blue', 'orange', 'red'
  badge_text_secondary VARCHAR(50),
  badge_color_secondary VARCHAR(50),
  
  -- Card styling
  card_size VARCHAR(20) DEFAULT 'medium', -- 'small', 'medium', 'large', 'tall'
  background_color VARCHAR(50) DEFAULT '#F4F4F5',
  text_color VARCHAR(50) DEFAULT '#09090B',
  
  -- Features/specs (JSON array)
  features TEXT, -- JSON array of feature strings
  
  -- Pricing details
  original_price DECIMAL(10, 2),
  discount_percentage INTEGER,
  
  -- Button
  button_text VARCHAR(50) DEFAULT 'Add to Cart',
  button_style VARCHAR(20) DEFAULT 'primary', -- 'primary', 'secondary', 'outline'
  
  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on position for ordering
CREATE INDEX IF NOT EXISTS idx_featured_cards_position ON featured_cards(position);

-- Create index on section for filtering
CREATE INDEX IF NOT EXISTS idx_featured_cards_section ON featured_cards(section);

-- Create index on enabled for active cards
CREATE INDEX IF NOT EXISTS idx_featured_cards_enabled ON featured_cards(enabled);

-- Enable Row Level Security
ALTER TABLE featured_cards ENABLE ROW LEVEL SECURITY;

-- Allow public read access to enabled cards
CREATE POLICY "Public read access to enabled featured cards" 
ON featured_cards FOR SELECT 
USING (enabled = true);

-- Allow authenticated users (admin) full access
CREATE POLICY "Authenticated users full access to featured cards" 
ON featured_cards FOR ALL 
USING (auth.role() = 'authenticated');

-- Insert some default featured cards (examples)
INSERT INTO featured_cards (position, section, card_type, product_id, product_name, product_description, price, image_url, badge_text, badge_color, badge_text_secondary, badge_color_secondary, card_size, background_color)
VALUES 
  (0, 'hero', 'product', 'usb-sandisk-256gb', 'SanDisk 256GB USB 3.0 Flash Drive', 'High-speed USB 3.0 flash drive with 256GB storage capacity.', 20000, '/images/pngwing.com-(51).png', 'HOT DEAL', 'orange', null, null, 'medium', '#FF4D00'),
  (1, 'hero', 'product', 'macbook-pro-14-m3', 'MacBook Pro 14" M3 Chip', 'Advanced performance with M3 chip, 14-inch Retina display.', 2800000, '/images/pngwing.com.png', 'CUSTOMER FAVORITE', 'blue', null, null, 'medium', '#0055FF'),
  (2, 'bento', 'product', 'apple-watch-series-9', 'Apple Watch Series 9 GPS + Cellular', 'Advanced health features, Always-On Retina display, Water resistant with ECG & Blood Oxygen monitoring.', 450000, '/images/smart-watuch.png', 'BESTSELLER', 'green', 'HEALTH TRACKER', 'black', 'large', '#F4F4F5'),
  (3, 'bento', 'product', 'gaming-pc-rtx-4070-ti', 'Custom Gaming PC RTX 4070 Ti • Core i7-14700K', 'NVIDIA GeForce RTX 4070 Ti 12GB, Intel Core i7-14700K, 32GB DDR5 RAM, 1TB NVMe SSD', 2500000, '/images/Mcpc.png', 'GAMING BEAST', 'orange', null, null, 'tall', '#FF4D00')
ON CONFLICT DO NOTHING;

COMMENT ON TABLE featured_cards IS 'Manages featured product cards displayed in hero and bento sections';
