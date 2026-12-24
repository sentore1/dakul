-- Update hero title and subtitle in site_settings table
UPDATE site_settings
SET 
  hero_title = 'Dakul Cosmetics',
  hero_subtitle = 'Discover premium skincare and beauty products crafted with the finest ingredients. Transform your beauty routine with our curated collection of luxurious cosmetics designed for radiant, healthy skin.'
WHERE id = (SELECT id FROM site_settings LIMIT 1);

-- Verify the update
SELECT hero_title, hero_subtitle FROM site_settings;
