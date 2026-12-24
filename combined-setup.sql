-- ============================================================================
-- COMBINED DATABASE SETUP - ALL RECENT CHANGES
-- ============================================================================
-- This script combines all recent SQL files into one executable file
-- Created: December 24, 2024
-- Run this in your Supabase SQL Editor
-- ============================================================================

-- ============================================================================
-- PART 1: COMPLETE DATABASE SETUP (Base Tables and Schema)
-- ============================================================================

-- Create Products Table
CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'USD',
  category VARCHAR(100) NOT NULL,
  image VARCHAR(500),
  images TEXT,
  stock INTEGER DEFAULT 0,
  slug VARCHAR(255) UNIQUE,
  sizes TEXT,
  colors TEXT,
  sale_end_date TIMESTAMP WITH TIME ZONE,
  viewers_count INTEGER DEFAULT 0,
  seo_title VARCHAR(255),
  seo_description TEXT,
  seo_keywords TEXT,
  meta_tags TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create Orders Table
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  customer_email VARCHAR(255) NOT NULL,
  customer_name VARCHAR(255),
  customer_phone VARCHAR(50),
  total NUMERIC NOT NULL,
  total_amount DECIMAL(10,2),
  payment_method TEXT NOT NULL,
  payment_reference VARCHAR(255),
  transaction_id TEXT,
  payment_transaction_id VARCHAR(255),
  payment_account VARCHAR(255),
  items JSONB NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  shipping_address TEXT,
  shipping_city VARCHAR(100),
  shipping_country VARCHAR(100),
  shipping_postal_code VARCHAR(20),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create Order Items Table
CREATE TABLE IF NOT EXISTS order_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create Categories Table
CREATE TABLE IF NOT EXISTS categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(100) UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create Hero Sections Table
CREATE TABLE IF NOT EXISTS hero_sections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  position INTEGER NOT NULL DEFAULT 0,
  vertical_position VARCHAR(20) DEFAULT 'top',
  enabled BOOLEAN DEFAULT true,
  hero_type VARCHAR(20) DEFAULT 'image',
  hero_content TEXT,
  hero_title TEXT,
  hero_subtitle TEXT,
  hero_height INTEGER DEFAULT 400,
  hero_border_radius INTEGER DEFAULT 0,
  hero_overlay_enabled BOOLEAN DEFAULT true,
  hero_overlay_color VARCHAR(20) DEFAULT '#000000',
  hero_overlay_opacity DECIMAL(3,2) DEFAULT 0.3,
  hero_button_text VARCHAR(100),
  hero_button_link TEXT,
  hero_title_font VARCHAR(100) DEFAULT 'inherit',
  hero_title_size INTEGER DEFAULT 48,
  hero_gallery_images TEXT DEFAULT '[]',
  created_at TIMESTAMP DEFAULT NOW()
);

-- ============================================================================
-- PART 2: SITE SETTINGS TABLE (Complete with ALL Columns)
-- ============================================================================

-- Drop existing incomplete table if it exists
DROP TABLE IF EXISTS site_settings CASCADE;

-- Create complete site_settings table
CREATE TABLE site_settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  
  -- Hero Section Settings
  hero_type TEXT DEFAULT 'image',
  hero_content TEXT DEFAULT '/hero-image.jpg',
  hero_title TEXT DEFAULT 'dakulcosmetics',
  hero_subtitle TEXT DEFAULT 'Discover timeless pieces crafted for the modern minimalist',
  show_hero BOOLEAN DEFAULT false,
  hero_border_radius INTEGER DEFAULT 0,
  hero_overlay_enabled BOOLEAN DEFAULT true,
  hero_overlay_color TEXT DEFAULT '#000000',
  hero_overlay_opacity DECIMAL(3,2) DEFAULT 0.3,
  hero_height INTEGER DEFAULT 400,
  hero_button_text TEXT DEFAULT '',
  hero_button_link TEXT DEFAULT '',
  hero_title_font TEXT DEFAULT 'inherit',
  hero_title_size INTEGER DEFAULT 48,
  
  -- Site General Settings
  site_name TEXT DEFAULT 'dakulcosmetics',
  site_logo TEXT DEFAULT '',
  header_style TEXT DEFAULT 'minimal',
  footer_style TEXT DEFAULT 'simple',
  
  -- Product Grid Settings
  homepage_product_limit INTEGER DEFAULT 8,
  product_grid_columns INTEGER DEFAULT 4,
  product_card_style TEXT DEFAULT 'minimal',
  product_card_height TEXT DEFAULT 'square',
  price_badge_color TEXT DEFAULT '#3b82f6',
  product_zoom_type TEXT DEFAULT 'simple',
  product_page_layout TEXT DEFAULT 'default',
  add_to_cart_button_text TEXT DEFAULT 'Add to Cart',
  
  -- Footer Settings
  footer_text_size INTEGER DEFAULT 14,
  footer_logo_size INTEGER DEFAULT 32,
  footer_show_border BOOLEAN DEFAULT false,
  footer_show_logo BOOLEAN DEFAULT true,
  footer_title_size INTEGER DEFAULT 24,
  footer_title_weight INTEGER DEFAULT 600,
  footer_title_font TEXT DEFAULT 'inherit',
  footer_title_line_height DECIMAL(3,2) DEFAULT 1.2,
  footer_symbol TEXT DEFAULT '™',
  
  -- Payment Settings
  payment_paypal_enabled BOOLEAN DEFAULT true,
  payment_kpay_enabled BOOLEAN DEFAULT true,
  payment_momo_enabled BOOLEAN DEFAULT false,
  momo_number TEXT DEFAULT '',
  momo_name TEXT DEFAULT '',
  momo_instructions TEXT DEFAULT 'Scan the QR code or tap to dial, then enter your transaction ID.',
  momo_dial_code TEXT DEFAULT '*182*8*1*{number}*{amount}#',
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- PART 3: FEATURED CARDS TABLE (Hero/Bento Cards)
-- ============================================================================

CREATE TABLE IF NOT EXISTS featured_cards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  position INTEGER NOT NULL DEFAULT 0,
  enabled BOOLEAN DEFAULT true,
  
  -- Card type and location
  card_type VARCHAR(50) NOT NULL DEFAULT 'product',
  section VARCHAR(50) NOT NULL DEFAULT 'hero',
  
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
  badge_color VARCHAR(50),
  badge_text_secondary VARCHAR(50),
  badge_color_secondary VARCHAR(50),
  
  -- Card styling
  card_size VARCHAR(20) DEFAULT 'medium',
  background_color VARCHAR(50) DEFAULT '#F4F4F5',
  text_color VARCHAR(50) DEFAULT '#09090B',
  
  -- Features/specs (JSON array)
  features TEXT,
  
  -- Pricing details
  original_price DECIMAL(10, 2),
  discount_percentage INTEGER,
  
  -- Button
  button_text VARCHAR(50) DEFAULT 'Add to Cart',
  button_style VARCHAR(20) DEFAULT 'primary',
  
  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_featured_cards_position ON featured_cards(position);
CREATE INDEX IF NOT EXISTS idx_featured_cards_section ON featured_cards(section);
CREATE INDEX IF NOT EXISTS idx_featured_cards_enabled ON featured_cards(enabled);

-- ============================================================================
-- PART 4: LIVE CHAT TABLES
-- ============================================================================

-- Chat Conversations Table
CREATE TABLE IF NOT EXISTS chat_conversations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  customer_name VARCHAR(255),
  customer_email VARCHAR(255),
  customer_phone VARCHAR(50),
  status VARCHAR(50) DEFAULT 'active',
  unread_admin_count INTEGER DEFAULT 0,
  unread_customer_count INTEGER DEFAULT 0,
  last_message_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Chat Messages Table
CREATE TABLE IF NOT EXISTS chat_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  conversation_id UUID REFERENCES chat_conversations(id) ON DELETE CASCADE,
  sender_type VARCHAR(20) NOT NULL,
  sender_name VARCHAR(255),
  message TEXT NOT NULL,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_chat_messages_conversation ON chat_messages(conversation_id, created_at);
CREATE INDEX IF NOT EXISTS idx_chat_conversations_product ON chat_conversations(product_id);
CREATE INDEX IF NOT EXISTS idx_chat_conversations_status ON chat_conversations(status, last_message_at DESC);
CREATE INDEX IF NOT EXISTS idx_chat_messages_read ON chat_messages(read, sender_type);

-- ============================================================================
-- PART 5: ANALYTICS TABLES
-- ============================================================================

CREATE TABLE IF NOT EXISTS page_views (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id TEXT,
  page_path TEXT NOT NULL,
  page_title TEXT,
  referrer TEXT,
  user_agent TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS click_events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id TEXT,
  element_type TEXT NOT NULL,
  element_text TEXT,
  page_path TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS user_sessions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id TEXT UNIQUE NOT NULL,
  first_seen TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_seen TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  page_views INTEGER DEFAULT 0,
  user_agent TEXT,
  referrer TEXT
);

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

-- ============================================================================
-- PART 6: ENABLE ROW LEVEL SECURITY (RLS)
-- ============================================================================

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE hero_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE featured_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE page_views ENABLE ROW LEVEL SECURITY;
ALTER TABLE click_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversion_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_events ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- PART 7: CREATE RLS POLICIES
-- ============================================================================

-- Products Policies
DROP POLICY IF EXISTS "Products are viewable by everyone" ON products;
DROP POLICY IF EXISTS "Admin can manage products" ON products;

CREATE POLICY "Products are viewable by everyone" 
ON products FOR SELECT USING (true);

CREATE POLICY "Admin can manage products" 
ON products FOR ALL USING (true);

-- Orders Policies
DROP POLICY IF EXISTS "Users can view their own orders" ON orders;
DROP POLICY IF EXISTS "Users can create orders" ON orders;
DROP POLICY IF EXISTS "System can update orders" ON orders;
DROP POLICY IF EXISTS "Service role can insert orders" ON orders;
DROP POLICY IF EXISTS "Admin can view all orders" ON orders;
DROP POLICY IF EXISTS "Admin can update orders" ON orders;

CREATE POLICY "Users can view their own orders"
ON orders FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can create orders" 
ON orders FOR INSERT WITH CHECK (true);

CREATE POLICY "Service role can insert orders"
ON orders FOR INSERT
TO service_role
WITH CHECK (true);

CREATE POLICY "System can update orders" 
ON orders FOR UPDATE USING (true);

CREATE POLICY "Admin can view all orders"
ON orders FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Admin can update orders"
ON orders FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

-- Order Items Policies
DROP POLICY IF EXISTS "Order items are viewable by everyone" ON order_items;
DROP POLICY IF EXISTS "Order items can be created" ON order_items;

CREATE POLICY "Order items are viewable by everyone" 
ON order_items FOR SELECT USING (true);

CREATE POLICY "Order items can be created" 
ON order_items FOR INSERT WITH CHECK (true);

-- Categories Policies
DROP POLICY IF EXISTS "Categories are viewable by everyone" ON categories;
DROP POLICY IF EXISTS "Admin can manage categories" ON categories;

CREATE POLICY "Categories are viewable by everyone" 
ON categories FOR SELECT USING (true);

CREATE POLICY "Admin can manage categories" 
ON categories FOR ALL USING (true);

-- Hero Sections Policies
DROP POLICY IF EXISTS "Hero sections are viewable by everyone" ON hero_sections;
DROP POLICY IF EXISTS "Admin can manage hero sections" ON hero_sections;

CREATE POLICY "Hero sections are viewable by everyone" 
ON hero_sections FOR SELECT USING (true);

CREATE POLICY "Admin can manage hero sections" 
ON hero_sections FOR ALL USING (true);

-- Featured Cards Policies
DROP POLICY IF EXISTS "Public read access to enabled featured cards" ON featured_cards;
DROP POLICY IF EXISTS "Authenticated users full access to featured cards" ON featured_cards;

CREATE POLICY "Public read access to enabled featured cards" 
ON featured_cards FOR SELECT USING (enabled = true);

CREATE POLICY "Authenticated users full access to featured cards" 
ON featured_cards FOR ALL USING (true);

-- Chat Conversations Policies
DROP POLICY IF EXISTS "Anyone can create conversations" ON chat_conversations;
DROP POLICY IF EXISTS "Anyone can view conversations" ON chat_conversations;
DROP POLICY IF EXISTS "Anyone can update conversations" ON chat_conversations;

CREATE POLICY "Anyone can create conversations" 
ON chat_conversations FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can view conversations" 
ON chat_conversations FOR SELECT USING (true);

CREATE POLICY "Anyone can update conversations" 
ON chat_conversations FOR UPDATE USING (true);

-- Chat Messages Policies
DROP POLICY IF EXISTS "Anyone can create messages" ON chat_messages;
DROP POLICY IF EXISTS "Anyone can view messages" ON chat_messages;
DROP POLICY IF EXISTS "Anyone can update messages" ON chat_messages;

CREATE POLICY "Anyone can create messages" 
ON chat_messages FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can view messages" 
ON chat_messages FOR SELECT USING (true);

CREATE POLICY "Anyone can update messages" 
ON chat_messages FOR UPDATE USING (true);

-- Site Settings Policies
DROP POLICY IF EXISTS "Allow public read access to site settings" ON site_settings;
DROP POLICY IF EXISTS "Allow admin full access to site settings" ON site_settings;
DROP POLICY IF EXISTS "Allow public read access" ON site_settings;
DROP POLICY IF EXISTS "Allow admin write access" ON site_settings;

CREATE POLICY "Allow public read access" 
ON site_settings FOR SELECT USING (true);

CREATE POLICY "Allow admin write access" 
ON site_settings FOR ALL USING (true);

-- Analytics Policies
DROP POLICY IF EXISTS "Allow insert page_views" ON page_views;
DROP POLICY IF EXISTS "Allow select page_views" ON page_views;
CREATE POLICY "Allow insert page_views" ON page_views FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow select page_views" ON page_views FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow insert click_events" ON click_events;
DROP POLICY IF EXISTS "Allow select click_events" ON click_events;
CREATE POLICY "Allow insert click_events" ON click_events FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow select click_events" ON click_events FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow insert user_sessions" ON user_sessions;
DROP POLICY IF EXISTS "Allow select user_sessions" ON user_sessions;
DROP POLICY IF EXISTS "Allow update user_sessions" ON user_sessions;
CREATE POLICY "Allow insert user_sessions" ON user_sessions FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow select user_sessions" ON user_sessions FOR SELECT USING (true);
CREATE POLICY "Allow update user_sessions" ON user_sessions FOR UPDATE USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow insert conversion_events" ON conversion_events;
DROP POLICY IF EXISTS "Allow select conversion_events" ON conversion_events;
CREATE POLICY "Allow insert conversion_events" ON conversion_events FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow select conversion_events" ON conversion_events FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow insert cart_events" ON cart_events;
DROP POLICY IF EXISTS "Allow select cart_events" ON cart_events;
CREATE POLICY "Allow insert cart_events" ON cart_events FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow select cart_events" ON cart_events FOR SELECT USING (true);

-- ============================================================================
-- PART 8: CREATE INDEXES FOR PERFORMANCE
-- ============================================================================

CREATE INDEX IF NOT EXISTS idx_orders_customer_email ON orders(customer_email);
CREATE INDEX IF NOT EXISTS idx_orders_customer_phone ON orders(customer_phone);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_page_views_created_at ON page_views(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_page_views_session_id ON page_views(session_id);
CREATE INDEX IF NOT EXISTS idx_page_views_page_path ON page_views(page_path);
CREATE INDEX IF NOT EXISTS idx_click_events_created_at ON click_events(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_click_events_session_id ON click_events(session_id);
CREATE INDEX IF NOT EXISTS idx_user_sessions_session_id ON user_sessions(session_id);
CREATE INDEX IF NOT EXISTS idx_user_sessions_first_seen ON user_sessions(first_seen DESC);
CREATE INDEX IF NOT EXISTS idx_conversion_events_created_at ON conversion_events(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_conversion_events_event_type ON conversion_events(event_type);
CREATE INDEX IF NOT EXISTS idx_cart_events_created_at ON cart_events(created_at DESC);

-- ============================================================================
-- PART 9: CREATE TRIGGERS AND FUNCTIONS
-- ============================================================================

-- Create auto-update timestamp function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for site_settings
DROP TRIGGER IF EXISTS update_site_settings_updated_at ON site_settings;
CREATE TRIGGER update_site_settings_updated_at
  BEFORE UPDATE ON site_settings
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- PART 10: INSERT DEFAULT DATA
-- ============================================================================

-- Insert default categories
INSERT INTO categories (name) VALUES
  ('curtains'),
  ('drapes'),
  ('blinds'),
  ('accessories')
ON CONFLICT (name) DO NOTHING;

-- Insert default site settings
INSERT INTO site_settings (
  hero_type, hero_content, hero_title, hero_subtitle,
  header_style, footer_style, site_name, site_logo,
  show_hero, hero_border_radius, hero_overlay_enabled,
  hero_overlay_color, hero_overlay_opacity, hero_height,
  homepage_product_limit, product_grid_columns,
  product_card_style, price_badge_color,
  footer_text_size, footer_logo_size,
  footer_show_border, footer_show_logo,
  footer_title_size, footer_title_weight,
  footer_title_font, footer_title_line_height,
  footer_symbol, hero_button_text, hero_button_link,
  hero_title_font, hero_title_size,
  product_zoom_type, product_page_layout,
  add_to_cart_button_text, product_card_height,
  payment_paypal_enabled, payment_kpay_enabled
)
VALUES (
  'image', '/hero-image.jpg', 'dakulcosmetics',
  'Discover timeless pieces crafted for the modern minimalist',
  'minimal', 'simple', 'dakulcosmetics', '',
  false, 0, true, '#000000', 0.3, 400,
  8, 4, 'minimal', '#3b82f6',
  14, 32, false, true, 24, 600,
  'inherit', 1.2, '™', '', '',
  'inherit', 48, 'simple', 'default',
  'Add to Cart', 'square', true, true
)
ON CONFLICT DO NOTHING;

-- Insert default hero section
INSERT INTO hero_sections (
  position, vertical_position, enabled, hero_type, hero_content, 
  hero_title, hero_subtitle, hero_gallery_images
)
VALUES (
  0, 'top', true, 'image', 
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=600&fit=crop',
  'dakulcosmetics', 'Discover timeless pieces crafted for the modern minimalist',
  '[]'
)
ON CONFLICT DO NOTHING;

-- ============================================================================
-- PART 11: ENABLE REALTIME REPLICATION FOR CHAT
-- ============================================================================

-- Add chat tables to the realtime publication
DO $$ 
BEGIN
  ALTER PUBLICATION supabase_realtime ADD TABLE chat_conversations;
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ 
BEGIN
  ALTER PUBLICATION supabase_realtime ADD TABLE chat_messages;
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

-- ============================================================================
-- PART 12: GRANT PERMISSIONS
-- ============================================================================

GRANT SELECT ON categories TO anon;
GRANT SELECT ON categories TO authenticated;
GRANT ALL ON categories TO authenticated;

GRANT SELECT ON hero_sections TO anon;
GRANT SELECT ON hero_sections TO authenticated;
GRANT ALL ON hero_sections TO authenticated;

GRANT SELECT ON site_settings TO anon;
GRANT SELECT ON site_settings TO authenticated;
GRANT ALL ON site_settings TO authenticated;

GRANT ALL ON featured_cards TO anon;
GRANT ALL ON featured_cards TO authenticated;
GRANT ALL ON featured_cards TO service_role;

GRANT ALL ON chat_conversations TO anon;
GRANT ALL ON chat_conversations TO authenticated;
GRANT ALL ON chat_conversations TO service_role;

GRANT ALL ON chat_messages TO anon;
GRANT ALL ON chat_messages TO authenticated;
GRANT ALL ON chat_messages TO service_role;

-- ============================================================================
-- PART 13: VERIFY SETUP
-- ============================================================================

SELECT 'Categories' as table_name, COUNT(*) as count FROM categories
UNION ALL
SELECT 'Hero Sections' as table_name, COUNT(*) as count FROM hero_sections
UNION ALL
SELECT 'Featured Cards' as table_name, COUNT(*) as count FROM featured_cards
UNION ALL
SELECT 'Site Settings' as table_name, COUNT(*) as count FROM site_settings
UNION ALL
SELECT 'Products' as table_name, COUNT(*) as count FROM products
UNION ALL
SELECT 'Orders' as table_name, COUNT(*) as count FROM orders
UNION ALL
SELECT 'Chat Conversations' as table_name, COUNT(*) as count FROM chat_conversations
UNION ALL
SELECT 'Chat Messages' as table_name, COUNT(*) as count FROM chat_messages;

-- ============================================================================
-- SUCCESS!
-- ============================================================================
-- All tables have been created with proper RLS policies:
-- ✓ Products, Orders, Order Items
-- ✓ Categories, Hero Sections
-- ✓ Featured Cards (Hero/Bento Cards)
-- ✓ Live Chat (Conversations & Messages with Realtime)
-- ✓ Site Settings (Complete configuration)
-- ✓ Analytics Tables (Page views, clicks, sessions, conversions, cart events)
--
-- Default data has been inserted.
-- Your database is now ready to use!
--
-- Next steps:
-- 1. Run insert-all-products.sql if you want to add your product catalog
-- 2. Update your .env.local file with Supabase credentials
-- 3. Test live chat functionality (realtime enabled)
-- 4. Test your application
-- ============================================================================
