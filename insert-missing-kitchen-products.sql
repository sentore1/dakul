-- ============================================
-- INSERT MISSING KITCHEN APPLIANCE PRODUCTS
-- ============================================
-- These products are from add-more-products.js but not found in the SQL database
-- Run this in your Supabase SQL Editor
-- ============================================

INSERT INTO products (name, price, currency, category, image, description, stock) VALUES

-- Electric Hand Blender
('Electric Hand Blender', 49, 'USD', 'Kitchen Appliances', '/products/brender.png', 
'Compact electric hand blender for smoothies, soups, and sauces. Easy to clean and store.', 30),

-- Industrial Blender
('Industrial Blender', 189, 'USD', 'Kitchen Appliances', '/products/industrial brenda.png', 
'Heavy-duty industrial blender for high-volume blending. Ideal for restaurants and cafes.', 10),

-- Coffee Maker Machine (Large)
('Coffee Maker Machine (Large)', 149, 'USD', 'Kitchen Appliances', '/products/coffeemaker machine big.png', 
'Large-capacity coffee maker with programmable settings and keep-warm function.', 15),

-- Coffee Maker Machine (Medium)
('Coffee Maker Machine (Medium)', 99, 'USD', 'Kitchen Appliances', '/products/coffeemaker machine smaller.png', 
'Mid-size coffee maker perfect for offices and households. Brews up to 8 cups.', 20),

-- Coffee Maker Machine (Compact)
('Coffee Maker Machine (Compact)', 59, 'USD', 'Kitchen Appliances', '/products/coffeemaker machine smallerst.png', 
'Compact single-serve coffee maker, ideal for small spaces and personal use.', 25),

-- Full-Size Refrigerator
('Full-Size Refrigerator', 699, 'USD', 'Home Appliances', '/products/frirdge.png', 
'Full-size double-door refrigerator with large capacity, energy efficient with frost-free technology.', 8),

-- Mini Refrigerator
('Mini Refrigerator', 249, 'USD', 'Home Appliances', '/products/Smaller Fridge.png', 
'Compact mini fridge ideal for dorm rooms, offices, or bedrooms. Quiet operation.', 20),

-- Smart LED TV 55"
('Smart LED TV 55"', 599, 'USD', 'Electronics', '/products/TV.png', 
'55-inch 4K Smart LED TV with built-in Wi-Fi, HDR support, and multiple HDMI ports.', 12)

ON CONFLICT (name) DO NOTHING;

-- ============================================
-- VERIFY THE INSERTION
-- ============================================
SELECT name, price, currency, category, stock 
FROM products 
WHERE category IN ('Kitchen Appliances', 'Home Appliances', 'Electronics')
ORDER BY category, name;
