-- ============================================
-- REMOVE DUPLICATE PRODUCTS
-- ============================================
-- This will keep only one copy of each product based on name
-- ============================================

-- First, let's see how many duplicates we have
SELECT name, COUNT(*) as duplicate_count
FROM products
GROUP BY name
HAVING COUNT(*) > 1
ORDER BY duplicate_count DESC, name;

-- Remove duplicates, keeping only the first record for each name
DELETE FROM products a
USING products b
WHERE a.id > b.id 
  AND a.name = b.name;

-- Verify: Check if any duplicates remain
SELECT name, COUNT(*) as count
FROM products
GROUP BY name
HAVING COUNT(*) > 1;

-- Show total products after cleanup
SELECT COUNT(*) as total_products FROM products;

-- Show the 22 newly added products (should be unique now)
SELECT name, price, currency, category, stock 
FROM products 
WHERE name IN (
    'Pepisky Electronic Voltage and Surge Protector 2000W 16A',
    'DC 9V 12V Bluetooth 5.0 MP3 Decoder Board',
    'Music Remote Control',
    'Audio Binary Frequency Divider for Speakers',
    'Speaker Repair Spider',
    'TV Wall Bracket Mount 17-55" Swivel Tilt',
    'Genuine Hisense EN2J30H VIDAA TV Remote Control',
    'Normal Tension Guitar String',
    'D''Addario EXL130 Nickel Electric Guitar Strings',
    'D''Addario EXL170S Short Scale Bass Strings',
    'Lalitha MB102 830-Point Solderless Prototype Breadboard',
    '60-40 0.6mm Soldering Wire 100g',
    '60W Hot Melt Glue Gun',
    'Tester Digital Lead Probe Test Lead 1000V 20A',
    'Kadris 913 Heavy Duty Power Strip 3-Way 10M',
    'PREMIUM HDMI Cable v2.0 High Speed 3DTV',
    'Kemei Hair Straightener Flat Iron Professional',
    'Hair Tools Deluxe Plastic Roller Pins 50pk',
    'Nova Hair Straightener 35W',
    'Remington S1450 Ceramic Slim 215 Straightener',
    'GLAMPALM Hair Straightener',
    'Professional T2 UV LED Nail Lamp 72W'
)
ORDER BY category, name;
