-- ============================================
-- COMBINED SQL MIGRATIONS
-- Run this file to apply all database changes
-- ============================================

-- ==========================================
-- 1. PRODUCTS TABLE UPDATES
-- ==========================================

-- Add SEO fields
ALTER TABLE products 
ADD COLUMN IF NOT EXISTS seo_title VARCHAR(255),
ADD COLUMN IF NOT EXISTS seo_description TEXT,
ADD COLUMN IF NOT EXISTS seo_keywords TEXT,
ADD COLUMN IF NOT EXISTS meta_tags TEXT;

-- Add product slug
ALTER TABLE products ADD COLUMN IF NOT EXISTS slug VARCHAR(255) UNIQUE;

-- Add CRO fields
ALTER TABLE products ADD COLUMN IF NOT EXISTS sizes TEXT;
ALTER TABLE products ADD COLUMN IF NOT EXISTS colors TEXT;
ALTER TABLE products ADD COLUMN IF NOT EXISTS sale_end_date TIMESTAMP WITH TIME ZONE;
ALTER TABLE products ADD COLUMN IF NOT EXISTS viewers_count INTEGER DEFAULT 0;

-- Generate slugs from existing product names
UPDATE products 
SET slug = LOWER(REGEXP_REPLACE(REGEXP_REPLACE(name, '[^a-zA-Z0-9\s-]', '', 'g'), '\s+', '-', 'g'))
WHERE slug IS NULL;

-- Update existing products with SEO data
UPDATE products SET 
  seo_title = name || ' - Luxury Fashion | SIZA',
  seo_description = 'Shop ' || name || ' at SIZA. Premium quality ' || category || ' crafted for discerning fashion enthusiasts. Free shipping on luxury fashion.',
  seo_keywords = 'luxury ' || category || ', high-end fashion, designer ' || category || ', premium clothing, ' || name || ', SIZA fashion, luxury apparel, designer wear'
WHERE seo_title IS NULL;


-- ==========================================
-- 2. SITE_SETTINGS TABLE UPDATES
-- ==========================================

-- Hero section settings
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS show_hero BOOLEAN DEFAULT false;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS hero_border_radius INTEGER DEFAULT 0;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS hero_overlay_enabled BOOLEAN DEFAULT true;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS hero_overlay_color VARCHAR(7) DEFAULT '#000000';
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS hero_overlay_opacity DECIMAL(3,2) DEFAULT 0.3;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS hero_height INTEGER DEFAULT 400;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS hero_button_text VARCHAR(100) DEFAULT '';
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS hero_button_link VARCHAR(255) DEFAULT '';
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS hero_title_font VARCHAR(50) DEFAULT 'inherit';
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS hero_title_size INTEGER DEFAULT 48;

-- Product grid settings
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS product_grid_columns INTEGER DEFAULT 4;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS product_card_style VARCHAR(20) DEFAULT 'minimal';
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS price_badge_color VARCHAR(7) DEFAULT '#3b82f6';
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS product_card_height VARCHAR(50) DEFAULT 'square';
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS product_zoom_type VARCHAR(20) DEFAULT 'simple';
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS homepage_product_limit INTEGER DEFAULT 8;

-- Product page settings
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS product_page_layout VARCHAR(50) DEFAULT 'default';
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS add_to_cart_button_text VARCHAR(100) DEFAULT 'Add to Cart';

-- Footer settings
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS footer_text_size INTEGER DEFAULT 14;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS footer_logo_size INTEGER DEFAULT 32;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS footer_show_border BOOLEAN DEFAULT false;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS footer_show_logo BOOLEAN DEFAULT true;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS footer_title_size INTEGER DEFAULT 24;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS footer_title_weight INTEGER DEFAULT 600;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS footer_title_font VARCHAR(50) DEFAULT 'inherit';
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS footer_symbol VARCHAR(5) DEFAULT '™';
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS footer_title_line_height DECIMAL(3,1) DEFAULT 1.2;

-- Payment settings (PayPal, KPay, MoMo)
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS payment_paypal_enabled BOOLEAN DEFAULT true;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS payment_kpay_enabled BOOLEAN DEFAULT true;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS payment_momo_enabled BOOLEAN DEFAULT false;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS momo_number TEXT DEFAULT '';
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS momo_name TEXT DEFAULT '';
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS momo_instructions TEXT DEFAULT 'Scan the QR code or tap to dial, then enter your transaction ID.';
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS momo_dial_code TEXT DEFAULT '*180*8*1*{number}*{amount}#';

-- Update existing rows with default values
UPDATE site_settings 
SET product_card_height = 'square'
WHERE product_card_height IS NULL;

UPDATE site_settings 
SET product_page_layout = 'default',
    add_to_cart_button_text = 'Add to Cart'
WHERE product_page_layout IS NULL;


-- ==========================================
-- 3. HERO_SECTIONS TABLE UPDATES
-- ==========================================

-- Add vertical position
ALTER TABLE hero_sections 
ADD COLUMN IF NOT EXISTS vertical_position VARCHAR(20) DEFAULT 'top';

-- Add gallery images support
ALTER TABLE hero_sections 
ADD COLUMN IF NOT EXISTS hero_gallery_images TEXT DEFAULT '[]';

-- Update existing records
UPDATE hero_sections 
SET vertical_position = 'top' 
WHERE vertical_position IS NULL;

UPDATE hero_sections 
SET hero_gallery_images = '[]' 
WHERE hero_gallery_images IS NULL;


-- ==========================================
-- 4. ORDERS TABLE UPDATES
-- ==========================================

-- Add customer contact and shipping address columns
ALTER TABLE orders ADD COLUMN IF NOT EXISTS customer_name VARCHAR(255);
ALTER TABLE orders ADD COLUMN IF NOT EXISTS customer_email VARCHAR(255);
ALTER TABLE orders ADD COLUMN IF NOT EXISTS customer_phone VARCHAR(50);
ALTER TABLE orders ADD COLUMN IF NOT EXISTS shipping_address TEXT;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS shipping_city VARCHAR(100);
ALTER TABLE orders ADD COLUMN IF NOT EXISTS shipping_country VARCHAR(100);
ALTER TABLE orders ADD COLUMN IF NOT EXISTS shipping_postal_code VARCHAR(20);

-- Add indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_orders_customer_email ON orders(customer_email);
CREATE INDEX IF NOT EXISTS idx_orders_customer_phone ON orders(customer_phone);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);


-- ==========================================
-- 5. ANALYTICS TABLES
-- ==========================================

-- Conversion Events
CREATE TABLE IF NOT EXISTS conversion_events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id TEXT,
  event_type TEXT NOT NULL,
  product_id TEXT,
  product_name TEXT,
  amount DECIMAL(10,2),
  currency TEXT,
  order_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Cart Events
CREATE TABLE IF NOT EXISTS cart_events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id TEXT,
  event_type TEXT NOT NULL,
  product_id TEXT,
  product_name TEXT,
  quantity INTEGER,
  price DECIMAL(10,2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE conversion_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_events ENABLE ROW LEVEL SECURITY;

-- Policies for conversion_events
DROP POLICY IF EXISTS "Allow insert conversion_events" ON conversion_events;
DROP POLICY IF EXISTS "Allow select conversion_events" ON conversion_events;
CREATE POLICY "Allow insert conversion_events" ON conversion_events FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow select conversion_events" ON conversion_events FOR SELECT USING (true);

-- Policies for cart_events
DROP POLICY IF EXISTS "Allow insert cart_events" ON cart_events;
DROP POLICY IF EXISTS "Allow select cart_events" ON cart_events;
CREATE POLICY "Allow insert cart_events" ON cart_events FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow select cart_events" ON cart_events FOR SELECT USING (true);

-- Indexes for analytics
CREATE INDEX IF NOT EXISTS idx_conversion_events_created_at ON conversion_events(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_conversion_events_event_type ON conversion_events(event_type);
CREATE INDEX IF NOT EXISTS idx_cart_events_created_at ON cart_events(created_at DESC);


-- ==========================================
-- 6. ADMIN POLICIES
-- ==========================================

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Admin can view all orders" ON orders;
DROP POLICY IF EXISTS "Admin can update orders" ON orders;

-- Allow ALL authenticated users to view orders
CREATE POLICY "Admin can view all orders"
ON orders
FOR SELECT
TO authenticated
USING (true);

-- Allow admin to update orders
CREATE POLICY "Admin can update orders"
ON orders
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);


-- ==========================================
-- 7. VERIFICATION QUERIES
-- ==========================================

-- Check site_settings columns
SELECT column_name, data_type, column_default
FROM information_schema.columns 
WHERE table_name = 'site_settings' 
ORDER BY column_name;

-- Check products columns
SELECT column_name, data_type, column_default
FROM information_schema.columns 
WHERE table_name = 'products' 
ORDER BY column_name;

-- Check orders columns
SELECT column_name, data_type, column_default
FROM information_schema.columns 
WHERE table_name = 'orders' 
ORDER BY column_name;

-- Check orders policies
SELECT policyname, roles, cmd, qual
FROM pg_policies
WHERE tablename = 'orders';

-- ==========================================
-- MIGRATION COMPLETE
-- ==========================================
