-- Add shipping and MOQ settings to site_settings table
-- Run this in your Supabase SQL Editor

-- Add shipping settings columns
ALTER TABLE site_settings 
ADD COLUMN IF NOT EXISTS shipping_enabled BOOLEAN DEFAULT true,
ADD COLUMN IF NOT EXISTS shipping_free_above DECIMAL(10, 2) DEFAULT 0,
ADD COLUMN IF NOT EXISTS shipping_kigali_price DECIMAL(10, 2) DEFAULT 0,
ADD COLUMN IF NOT EXISTS shipping_outside_kigali_price DECIMAL(10, 2) DEFAULT 0,
ADD COLUMN IF NOT EXISTS shipping_international_price DECIMAL(10, 2) DEFAULT 0;

-- Add MOQ (Minimum Order Quantity) settings
ALTER TABLE site_settings 
ADD COLUMN IF NOT EXISTS moq_enabled BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS moq_minimum_quantity INTEGER DEFAULT 1,
ADD COLUMN IF NOT EXISTS moq_minimum_amount DECIMAL(10, 2) DEFAULT 0;

-- Set default values for existing row
UPDATE site_settings 
SET 
  shipping_enabled = true,
  shipping_free_above = 0,
  shipping_kigali_price = 0,
  shipping_outside_kigali_price = 5000,
  shipping_international_price = 20000,
  moq_enabled = false,
  moq_minimum_quantity = 1,
  moq_minimum_amount = 0
WHERE id IS NOT NULL;

COMMENT ON COLUMN site_settings.shipping_enabled IS 'Enable/disable shipping charges';
COMMENT ON COLUMN site_settings.shipping_free_above IS 'Free shipping threshold amount in RWF (0 = no free shipping)';
COMMENT ON COLUMN site_settings.shipping_kigali_price IS 'Delivery price within Kigali in RWF';
COMMENT ON COLUMN site_settings.shipping_outside_kigali_price IS 'Delivery price outside Kigali in RWF';
COMMENT ON COLUMN site_settings.shipping_international_price IS 'International delivery price in RWF';
COMMENT ON COLUMN site_settings.moq_enabled IS 'Enable minimum order quantity/amount requirements';
COMMENT ON COLUMN site_settings.moq_minimum_quantity IS 'Minimum number of items required';
COMMENT ON COLUMN site_settings.moq_minimum_amount IS 'Minimum order amount in RWF';
