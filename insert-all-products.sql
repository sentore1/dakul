-- ============================================
-- INSERT ALL PRODUCTS FROM CSV
-- ============================================
-- This file inserts all products with local image paths from /products folder
-- Run this AFTER running complete-database-setup.sql
-- ============================================

-- Insert all products
INSERT INTO products (name, price, currency, category, image, description, stock) VALUES

-- TVs & Electronics
('VIZIO 75 inch Class 4K UHD Quantum Smartcast Smart TV', 620000, 'RWF', 'Television & Video', '/products/vizio1.jpeg', '4K UHD Quantum Smartcast Smart TV. 4X the pixels of Full HD, lifelike images and graphics.', 10),
('Sony 65 inch Class 4K UHD LED Android Smart TV HDR BRAVIA', 800000, 'RWF', 'Television & Video', '/products/telev1.jpeg', 'Sony 65" 4K UHD LED Android Smart TV with HDR BRAVIA technology.', 8),
('SAMSUNG 75 inch Class 4K Ultra HD HDR Smart QLED TV', 3200000, 'RWF', 'Television & Video', '/products/qled6.jpeg', 'Samsung 75" 4K QLED TV. Quantum Processor 4K, wireless, Bluetooth, USB, HDMI.', 5),
('RCA 75 inch 4K UHD HDR LED WebOS Smart TV', 2900000, 'RWF', 'Television & Video', '/products/rca1.jpg', 'RCA 75" 4K UHD HDR LED Smart TV with WebOS. 3 HDMI, 2 USB ports, 60Hz.', 6),
('LG 43 inch 4K Ultra HD Smart LED TV 2020', 370000, 'RWF', 'Television & Video', '/products/lg1.jpeg', 'LG 43" 4K Smart LED TV. 43-inch display, 6.0"L x 44.1"W x 26.0"H.', 15),
('JVC 70 inch Class 4K UHD 2160p Roku Smart TV', 697, 'USD', 'Television & Video', '/products/jvc1.jpg', 'JVC 70" 4K UHD Roku Smart TV. Resolution 3840x2160, DLED backlight, Closed Captioning.', 7),
('Sano 50" Smart TV', 480000, 'RWF', 'Tv', '/products/2024-11-01-6724de2db9be0.jpg', 'Sano 50" Smart TV. Built-in decoder, Wi-Fi, 3 HDMI, 1 USB, VGA, optical, AC 100-240V.', 12),
('Sano 43" Smart TV', 300000, 'RWF', 'Tv', '/products/2024-11-01-6724de2db9be0.jpg', 'Sano 43" Smart TV. Slim LED, HD 1366x768, inbuilt decoder, DVBT2S2, USB.', 15),
('Hisense 75" Smart TV 144Hz QLED MinLED 75U8K', 313000, 'RWF', 'Tv', '/products/u8k-2.jpg', 'Hisense 75" 4K QLED MinLED, 144Hz, 1056-zone local dimming, VRR, FreeSync Premium, VIDAA.', 4),
('Skyworth 32" 2K Google TV STE6600', 200000, 'RWF', 'Tv', '/products/STE6600.jpg', 'Skyworth 32" 2K Google TV. HDR10, CPU A55 1.5GHz, Dolby Audio, Flicker Free.', 20),
('Samsung 65" 4K UHD QLED Smart TV QA65LS03', 1867000, 'RWF', 'Tv', '/products/1734792100suucnugiugnnnccmsgnm.jpg', 'Samsung 65" QLED 4K Smart TV. Quantum HDR, Tizen OS, 20W speaker, 50Hz, Motion Xcelerator.', 3),
('Samsung 65" 4K Smart Frame LED TV QA65LS03AAUXKE', 2764000, 'RWF', 'Tv', '/products/1734789628annsssaumm5usn5naunn.jpg', 'Samsung 65" Frame TV. Art Mode, Quantum Dot, 4 HDMI, 2 USB, Bixby/Alexa/Google.', 2),
('Samsung 55" 4K UHD QLED Smart TV QA55Q60CAUXZN', 1420000, 'RWF', 'Tv', '/products/1734788200a5n5n5aua5i5nusisu55.jpg', 'Samsung 55" QLED 4K Smart TV. Quantum HDR10+, Wi-Fi, Bluetooth, 2 USB, 3 HDMI.', 5),
('Samsung 75" 4K UHD Smart Television UA75CU8000UXKE', 2640000, 'RWF', 'Tv', '/products/1734787586hiiah5msusu55ni5unah.jpg', 'Samsung 75" Tizen Smart TV. AI 4K upscaler, Dolby Vision, 260W consumption, 3 HDMI, 2 USB.', 3),
('Hisense 98" MEGA ULED 4K TV 98U7H', 5000000, 'RWF', 'Tv', '/products/1734787097nhi98etihnvesneeninn.jpg', 'Hisense 98" ULED 4K. 120Hz Game Mode Pro, HDR10+ Adaptive, Hands-Free Voice, VIDAA U6.', 1),
('Hisense 75" 4K LED Smart TV 75A7H', 1550000, 'RWF', 'Tv', '/products/1734786538eeese7nt5hvvveen5iee.jpg', 'Hisense 75A7H 4K TV. Dolby Vision, Google Assistant, VIDAA U5, 3 HDMI, 2 USB.', 4),
('Hisense 43" Smart LED Television 43A4H', 400000, 'RWF', 'Tv', '/products/1734777157shh43nnnn343vntstenn.jpg', 'Hisense 43" FHD Smart TV. Google Assistant, VIDAA U5, 2 HDMI, 2 USB, 75W consumption.', 10),
('Hisense 40" Smart TV 40A4H', 324000, 'RWF', 'Tv', '/products/1733914570nh0c41nh04ninni1n44n.jpg', 'Hisense 40" 2K FHD Smart TV. Motion Rate 120, Dolby Audio, Chromecast built-in.', 12),
('Samsung 50" 4K UHD Smart LED TV UA50AU7000UXKE', 796000, 'RWF', 'Tv', '/products/1673707394GTMNASGUSVGGNTMGTGAG.jpg', 'Samsung 50" 4K Crystal UHD. HDR 10+, Wi-Fi, 3 HDMI, 1 USB, 260W.', 8),
('SHARP 65" 4K Android LED TV 4T-C65DL6NX', 1100000, 'RWF', 'Tv', '/products/16675508561ha16hhahp1a66p16ihh.jpg', 'SHARP 65" 4K Android 10 TV. DTS Studio Sound, 3 HDMI, 2 USB, Ethernet, Google Assistant.', 5),
('Toshiba 43" Smart LED TV with Built-in Receiver', 395000, 'RWF', 'Tv', '/products/1667407628s-atoi1sti1sn1ai-1oo.jpg', 'Toshiba 43" 4K Smart LED. Android, built-in receiver, Dolby Digital, 6 sound modes.', 10),
('Toshiba 50" 4K Smart LED TV 50U59', 585000, 'RWF', 'Tv', '/products/166732321450hi1tiioinbi11hihit.jpg', 'Toshiba 50" 4K Smart LED with built-in receiver. Android, Dolby Digital, 3 HDMI, 2 USB.', 8),
('SHARP 50" 4K Android LED Smart TV', 640000, 'RWF', 'Tv', '/products/1667315237PPP0NHS0CCNN0PII00PI.jpg', 'SHARP 50" 4K Android Smart TV. Dolby Atmos, 32GB internal, 2x10W speakers, Google Play.', 7),
('SHARP 42" Android FHD TV 2T-C425DG6', 400000, 'RWF', 'Tv', '/products/1667315237PPP0NHS0CCNN0PII00PI.jpg', 'SHARP 42" FHD Android TV. Harman/Kardon sound, DTS Studio Sound, 3 HDMI, 2 USB.', 10),
('Xiaomi Mi Smart TV P1 55" 4K Android L55M6-6AEU', 1010800, 'RWF', 'Tv', '/products/16351625205m5md55m5m5m555mdimm.jpg', 'Xiaomi Mi P1 55" 4K Smart TV. MEMC 60Hz, Miracast/Chromecast, BT5.0, HDMI 2.1.', 6),
('SPJ 85" 4K Extra HD Android TV', 0, 'RWF', 'Tv', '/products/SPJ-4K-EXTRA-HD-TV85.jpg', 'SPJ 85" 4K Android TV. Voice remote, HDR10, Dolby Audio, Chromecast, DVB-T2/S2.', 3),
('Sayona 50" Smart LED TV SY-LED-50SSTV', 0, 'RWF', 'Tv', '/products/InShot_20250324_110518940-1.jpg', 'Sayona SY-LED-50SSTV 50" 4K Ultra HD Smart TV. HDMI, USB, Bluetooth, energy-efficient LED.', 10),
('RWK 55" Smart TV', 0, 'RWF', 'Tv', '/products/InShot_20250324_114325607.jpg', 'RWK 55" Smart LED TV. 4K UHD, LED backlighting, Wi-Fi, Bluetooth, HDMI, USB, slim bezels.', 8),
('Sayona 55" Digital LED TV SY-LED-55SSTV', 0, 'RWF', 'Tv', '/products/InShot_20250324_112012216-2.jpg', 'Sayona 55" 4K Ultra HD Smart LED TV. Built-in Wi-Fi, HDMI, USB, slim modern frame.', 7),
('Sayona 43" Digital LED TV SY-LED-43SSTV', 0, 'RWF', 'Tv', '/products/2024-07-04-66868d5394b3e-1.jpg', 'Sayona SY-LED 43 FHD digital free-to-air TV. 8Wx2 speakers, HDMI, USB, energy saving.', 12),
('RWK 43" Smart TV 43R1', 310000, 'RWF', 'Tv', '/products/images.jpg', 'RWK 43R1 Smart LED TV. Black, 6.1kg, 1000x110x625mm, made in Rwanda.', 15),
('RWK 32" Digital LED TV 32D1', 150000, 'RWF', 'Tv', '/products/RWK-32-Inches-Television-IHAHA-Technologies-scaled-1.avif', 'RWK 32D1 digital LED TV. Black, 3.2kg, 760x100x476mm, made in Rwanda.', 20),

-- Fridges & Freezers
('Sayona 355L Showcase Display Refrigerator', 430000, 'RWF', 'Fridge', '/products/Capturereq.jpg', 'Sayona 355L commercial showcase display chiller fridge with adjustable thermostat and fan cooling.', 5),
('Roch Chest Freezer RCF-890-E (719 Liters)', 43000, 'RWF', 'Fridge', '/products/2024-10-05-670141c6bcf8c.jpg', 'Roch 719L chest freezer. Dimensions: 1950x950x850mm, 65kg, adjustable thermostat, low energy.', 8),
('Water Fountain with Mini Fridge', 33000, 'RWF', 'Fridge', '/products/2mh3v69v4v-removebg-preview.png', '3 taps: hot, warm, cold water fountain with mini fridge. Ideal for living rooms, offices.', 10),
('SPJ 399L Double Door Bottom Freezer Refrigerator', 43000, 'RWF', 'Fridge', '/products/SPJ-399-Litres-Combo-Double-Door-Bottom-Freezer-Fridge-RFBINU399C-Silver-PhotoRoom.png-PhotoRoom.png', 'SPJ 399L frost-free double door fridge with bottom freezer, LED display, water dispenser.', 7),
('Hisense 120L Refrigerator RD-16DR', 430000, 'RWF', 'Fridge', '/products/173497179221l200l210010l212220.jpg', 'Hisense 120L double door fridge with top mount freezer. Silver, energy A+, interior LED.', 10),
('Icona London Fridge 50L Single Door ILRF-60 VD', 216000, 'RWF', 'Fridge', '/products/1734950847eesremng-nonnie-on.jpg', 'Icona London 50L single door fridge. Child lock, in-built water dispenser, energy efficient.', 12),
('Mika 348L Frost-Free Double Door Refrigerator MRNF348LSDV', 740000, 'RWF', 'Fridge', '/products/1734093086m44l88ik83k8l4llialk.jpg', 'Mika 348L frost-free fridge. AI inverter, R600a, chiller zone, digital control, 85W.', 6),
('Hisense 286L Deep Freezer FC-39DD4SA', 520000, 'RWF', 'Fridge', '/products/1668863128hsse2ss6nesnh6nsensi.jpg', 'Hisense FC-39DD4SA 286L freezer. Sliding basket, 1157x693x888mm, quick freezing.', 8),
('Hisense 265L Double Door Fridge RB341D4WGU', 610000, 'RWF', 'Fridge', '/products/1685532868reifb1rbrisnrbiheeeb.jpeg', 'Hisense 265L fridge. Bottom freezer, water dispenser, A+ energy, 43dB, frost-free.', 7),
('Hisense 516L Cross Door Refrigerator H670SMIB-WD', 1200000, 'RWF', 'Fridge', '/products/1668785895ENNN51E6ES1HIS5ENE6E.jpg', 'Hisense 516L cross-door fridge. Water dispenser, ice maker, A+ energy, 910x641x1780mm.', 3),
('Hisense 305L Bottom Freezer Fridge H415BMI-WD', 895000, 'RWF', 'Fridge', '/products/1668780124IIEE5ESSAA5N0H3EH50H.jpg', 'Hisense 305L fridge with water dispenser, reversible door, 595x575x1859mm, A+ energy.', 5),
('Super General 350L Double Door Refrigerator SGR358H', 680000, 'RWF', 'Fridge', '/products/1634806187e5e3n5realre3ngeaep8.jpg', 'Super General SGR358H 350L fridge. Reversible door, child lock, wire shelves, 57kg.', 6),
('Super General 90L Single Door Refrigerator SGR045H', 240000, 'RWF', 'Fridge', '/products/1605020391gaueeeGR1eG1lneerueS.jpg', 'Super General SGR045H 90L fridge. 23kg, defrost function, 522W, single door.', 15),
('Super General 610L Refrigerator Silver', 1255000, 'RWF', 'Fridge', '/products/1605023539Gerir6l1reeer0reetne.jpg', 'Super General SGR610L 610L combined fridge/freezer, 70kg, free standing, 3 shelves.', 2),
('Multi Smart Fridge 260L (1004)', 0, 'RWF', 'Fridge', '/products/2025-06-20-68555f0f29c04-1.jpg', '260L fridge. Fast cooling, low noise, outside condenser, glass shelves, adjustable thermostat.', 10),
('Sayona Fridge SRF-138', 0, 'RWF', 'Fridge', '/products/SAYONA-FRIDGESRF-138-1.webp', 'Sayona SRF-138 2-door frost-free fridge. 138L, grey, no-frost air cooling, tempered glass shelves.', 12),
('Florsa Fridge TF-220', 0, 'RWF', 'Fridge', '/products/FLORSA-FRIDGE-TF-220-W.webp', 'Florsa TF-220 double door 220L fridge. Low power consumption, mechanical temperature control.', 10),
('Sayona Refrigerator SRF-230', 0, 'RWF', 'Fridge', '/products/SAYONA-REFRIGERATORSRF-230.jpg', 'Sayona SRF-230 fridge. Energy Class A, LED lighting, reversible door, adjustable thermostat.', 8),
('Sayona Refrigerator SRF-276', 0, 'RWF', 'Fridge', '/products/Annotation-2025-03-25-033136-1.png', 'Sayona SRF-276 fridge. Advanced cooling, adjustable shelves, low noise, modern design.', 7),
('Sayona Refrigerator SRF-442', 0, 'RWF', 'Fridge', '/products/canvas.png', 'Sayona SRF-442 fridge. Fast cooling, stainless steel finish, adjustable glass shelves, bottle rack.', 6),
('Sayona Refrigerator SRF-518', 0, 'RWF', 'Fridge', '/products/SAYONA-REFRIGERATORSRF-518.jpg', 'Sayona SRF-518 large double door fridge. No-Frost, adjustable tempered glass shelves, LED light.', 5),
('Sayona Refrigerator SRF-380', 0, 'RWF', 'Fridge', '/products/fridge_5mb.png', 'Sayona SRF-380 fridge. Titanium inox, defrost, water dispenser, 2L tank, LED light, reversible door.', 7),
('SPJ Refrigerator RF-BINU399C', 0, 'RWF', 'Fridge', '/products/SPJ-REFRIGERATORRF-BINU399C.png', 'SPJ RF-BINU399C fridge. INOX, 58.5x58.5x190cm, 50kg net, 56kg gross.', 8),
('SPJ Refrigerator RF-TSLW160C', 0, 'RWF', 'Fridge', '/products/SPJ_REFRIGERATORRFTSLW160C-removebg-preview.png', 'SPJ RF-TSLW160C 138-160L double door fridge. R600a, LED light, crisper drawer, low noise.', 10),
('SPJ Refrigerator RF-BINX379C', 0, 'RWF', 'Fridge', '/products/SPJ-REFRIGERATORRFD-BINX379C.png', 'SPJ RF-BINX379C fridge. INOX, 55x58x175.5cm dimensions.', 9),
('SPJ Refrigerator RFD-BINX379C 263L', 0, 'RWF', 'Fridge', '/products/SPJ-REFRIGERATORRFD-BINX379C-1.png', 'SPJ RFD-BINX379C 263L fridge. No Frost, water dispenser, LED, adjustable glass shelves, 49kg.', 7),
('SPJ Refrigerator RF-GRY189C 189L', 0, 'RWF', 'Fridge', '/products/SPJ-REFRIGERATORRF-GRY189C.jpg', 'SPJ RF-GRY189C 189L double door fridge. A+ energy, charcoal grey, R600a, 40dB, 190kWh/year.', 11),
('SPJ Refrigerator RF-BLT699C 699L', 0, 'RWF', 'Fridge', '/products/SPJ-REFRIGERATORRF-BLT699C.png', 'SPJ RF-BLT699C 699L side-by-side fridge. No Frost, black mirror glass, water dispenser, R600a.', 3),
('SPJ Refrigerator RFGD-BBLU429C 320L', 0, 'RWF', 'Fridge', '/products/SPJ-REFRIGERATORRFGD-BBLU429C.png', 'SPJ RFGD-BBLU429C 320L fridge. Defrost, adjustable glass shelves, crisper drawer, mirror glass.', 6),
('SPJ Refrigerator RFG-4BLU559C 435L', 0, 'RWF', 'Fridge', '/products/SPJ-REFRIGERATORRFG-4BLU559C.jpg', 'SPJ RFG-4BLU559C 435L fridge. A+ energy, R600a, 372kWh/year, 220-240V, 50Hz.', 5),
('Sayona Refrigerator SRF-220', 0, 'RWF', 'Fridge', '/products/2024-10-12-670a539feba81.jpg', 'Sayona SRF-220 fridge. Energy Class A, LED light, adjustable shelves, lock, reversible door.', 10),
('Sayona Refrigerator SRF-345', 0, 'RWF', 'Fridge', '/products/Annotation-2025-03-25-040126-1.png', 'Sayona SRF-345 large fridge. Fast cooling, frost-free freezer, adjustable shelves, modern finish.', 7),
('Sayona Bar Refrigerator SY-A09 120L', 200000, 'RWF', 'Fridge', '/products/2024-07-03-66855065c73f9.jpg', 'Sayona SY-A09 120L bar fridge. Glass shelves, full-width chiller, 220-240V, white.', 15),
('Sayona Refrigerator SRF-75 75L', 230000, 'RWF', 'Fridge', '/products/Annotation-2025-03-25-033608.png', 'Sayona SRF-75 75L compact fridge. Adjustable thermostat, silent operation, adjustable shelves.', 18),
('Sayona Refrigerator SRF-280', 420000, 'RWF', 'Fridge', '/products/Annotation-2025-03-25-040749-1.png', 'Sayona SRF-280 fridge. Fast cooling, adjustable shelves, freezer compartment, silent operation.', 8),
('Sayona Single Door Freezer Showcase SC-8820', 0, 'RWF', 'Fridge', '/products/2024-07-03-6685867e28ff3-1.jpg', 'Sayona SC-8820 commercial display refrigerator. Glass doors, LED lighting, adjustable shelves.', 4),
('Florsa Double Door Fridge TF-250 250L', 450000, 'RWF', 'Fridge', '/products/download-14.png', 'Florsa TF-250 250L double door fridge. Mechanical temperature control, lock, low power.', 7),
('Florsa Upright Showcase Freezer VS-670', 0, 'RWF', 'Freezer', '/products/FLORSA-UPRIGHT-SHOWCASEVS-670.png', 'Florsa VS-670 vertical showcase double door freezer, 670L.', 3),
('SPJ Chest Freezer POSH-SLW295C', 0, 'RWF', 'Freezer', '/products/SPJ-CHESTFREEZERPOSH-SLW295C.webp', 'SPJ 300L chest freezer. Tempered sliding glass door, white smooth inner, powerful compressor.', 6),
('SPJ Chest Freezer POSH-SLW130C', 0, 'RWF', 'Freezer', '/products/SPJ-CHEST-FREEZER-POSHSLW130C.jpg', 'SPJ 100L chest freezer POSH-SLW130C. Hard top single door, grey, powerful compressor.', 8),
('SPJ Chest Freezer POSH-SLW210C', 0, 'RWF', 'Freezer', '/products/SPJ-CHEST-FREEZERPOSH-SLW210C.png', 'SPJ chest freezer POSH-SLW210C. Defrost, basket, lock & key, movable wheels, low noise.', 7),
('Sayona Chest Freezer SAY-2545 190L', 350000, 'RWF', 'Freezer', '/products/2024-10-05-67015c2c32796.jpg', 'Sayona SAY-2545 190L chest freezer. Eco-friendly, silver, metal, suitable for home kitchens.', 10),
('Sayona Chest Freezer SAY-2013 140L', 400000, 'RWF', 'Freezer', '/products/2024-10-05-67015b51c2043-1.jpg', 'Sayona SAY-2013 140L chest freezer. Eco-friendly, silver, compact, offices or small households.', 12),
('Sayona Chest Freezer SAY-1502', 380000, 'RWF', 'Freezer', '/products/SAYONA-CHEST-FREEZER-SAY-1502.png', 'Sayona SAY-1502 chest freezer. Fast freezing, adjustable thermostat, quiet, removable basket.', 9),
('Sayona Chest Freezer SAY-1813', 0, 'RWF', 'Freezer', '/products/SAYONA-CHEST-FREEZER-SAY-1813.jpeg', 'Sayona SAY-1813 chest freezer. Large capacity, energy efficient, durable construction.', 5),
('Sayona Chest Freezer SAY-4078 350L', 0, 'RWF', 'Freezer', '/products/SAYONA-CHEST-FREEZER-SAY-4078.png', 'Sayona SAY-4078 350L chest freezer. Fast freezing, aluminum interior, lock & key, quiet.', 4),
('Mika 95L Freezer MCF95WLG Dark Grey', 0, 'RWF', 'Freezer', '/products/1752150129TZHSLFETZE1CLTSTF9EE.jpg', 'Mika 95L freezer. Digital display, turbo freeze, external condenser, LED light, R600a, 2-star.', 10),
('Mika 226L Chest Freezer MCF226ADG', 0, 'RWF', 'Freezer', '/products/17521401842elrrclrslz226rzesee.jpg', 'Mika MCF226ADG 226L chest freezer. Turbo freeze, R600a, LED, AC 180-260V, 2 baskets, 1-year.', 7),

-- Water Dispensers
('RAF 1600W Large Cabinet Hot/Warm/Cold Water Dispenser', 43000, 'RWF', 'Water Dispenser', '/products/1.jpg', 'RAF 1600W strong durable large cabinet hot/warm/cold water dispenser. 1 year warranty.', 15),
('Mini Bar Desktop Hot Cold Water Dispenser', 7900, 'RWF', 'Water Dispenser', '/products/Capture31313.jpg', 'Hot sale mini bar desktop drinking table top portable hot cold water dispenser. 1 year warranty.', 20),
('Countertop Self-Cleaning Bottleless Water Dispenser', 80000, 'RWF', 'Water Dispenser', '/products/Capture333sfsyryryry.jpg', 'Hot, cold & room temperature water dispenser. Innovative desktop design, no bottles needed.', 10),
('Mika Water Dispenser MWD2301/BL', 0, 'RWF', 'Water Dispenser', '/products/MWD2301bl8.jpg', 'Mika hot & cold water dispenser. 505W, child safety lock, stainless steel tank, storage cabinet.', 12),
('Mika Water Dispenser MWD2204', 0, 'RWF', 'Water Dispenser', '/products/MWD2204BL.jpeg', 'Mika hot & normal water dispenser. 420W, stainless steel tank, storage cabinet, 1-year warranty.', 10),
('Sayona Water Dispenser SWD-2339', 0, 'RWF', 'Water Dispenser', '/products/2024-11-13-6734b0973f5cf-1.jpg', 'Sayona top-loading water dispenser. Single faucet for hot/cold/normal, child safety lock.', 15),
('Sayona Water Dispenser SWD-2466', 0, 'RWF', 'Water Dispenser', '/products/Annotation-2025-03-25-053032-1.png', 'Sayona SWD-2466 hot & cold water dispenser. Compressor cooling, child safety lock, push-button.', 12),
('Sayona Water Dispenser SWD-2464', 0, 'RWF', 'Water Dispenser', '/products/Annotation-2025-03-25-053032-1-1.png', 'Sayona SWD-2464 hot & cold dispenser. Energy saving, LED indicators, low noise, compact.', 14),
('Sayona Water Dispenser SWD-2465', 0, 'RWF', 'Water Dispenser', '/products/download.png', 'Sayona SWD-2465 hot & cold water dispenser. High-performance, child safety lock, bottom cabinet.', 10),
('Sayona Water Dispenser SWD-2408', 0, 'RWF', 'Water Dispenser', '/products/water-removebg-preview.png', 'Sayona SWD-2408 hot & cold dispenser. 650W, child safety lock, 5L/h heating, 2L/h cooling.', 11),
('Nobel Free Standing Water Dispenser NWD1602', 125000, 'RWF', 'Dispenser', '/products/wfwf.jpg', 'Nobel NWD160 free-standing water dispenser. Cooling 2L/h, heating 5L/h, 11.75kg.', 8),
('Miralux Water Filter 14L ML-8056', 0, 'RWF', 'Water Dispenser', '/products/download-5.png', 'Miralux ML-8052 water dispenser. Hot & normal temperature water, 2.2kg net, push-lever taps.', 15),
('Sayona Water Dispenser SWD-2422', 0, 'RWF', 'Water Dispenser', '/products/SWD-2422.webp', 'Sayona SWD-2422 dispenser. 625W, hot >90°C 5L/h, cold <15°C 0.8L/h, Class I protection.', 10),
('Sayona Water Dispenser SWD-2425', 140000, 'RWF', 'Water Dispenser', '/products/Annotation-2025-03-25-060242-1.png', 'Sayona SWD-2425 hot & cold dispenser. Fast heating/cooling, child-lock, compact, home/office.', 12),
('Miralux Water Dispenser ML-8054', 70000, 'RWF', 'Water Dispenser', '/products/InShot_20250325_140238067-1.jpg', 'Miralux ML-8054 hot/cold/normal dispenser. Compressor cooling, child-lock, compact modern design.', 14),
('Sayona Water Dispenser SWD-2360', 140000, 'RWF', 'Water Dispenser', '/products/download-7.png', 'Sayona SWD-2360 silver dispenser. Hot/cold/normal, 550W heating, child lock, SS tank, storage.', 10),
('Mika Water Dispenser MWD2205/SBL Hot & Normal', 0, 'RWF', 'Water Dispenser', '/products/2025-05-19-682b08cf6145e-2.jpg', 'Mika MWD2205 hot & normal dispenser. 420W, 4.5L/h heating, SS tank, storage cabinet, silver & black.', 11),

-- Microwaves & Ovens
('Hisense 26L Electronic Microwave Oven - Mirror', 80000, 'RWF', 'Microwave', '/products/31g1g11.jpg', 'Hisense 26L microwave with 6 preset programmes, time & weight defrost, 10 power levels.', 10),
('Dots 30 Liter Microwave 1400W Digital Silver', 33000, 'RWF', 'Microwave', '/products/Capturetattat.jpg', 'Dots 30L 1400W digital silver microwave. 39Dx53Wx28H cm, timer, defrost system.', 12),
('Hafele 4 Function Oven 600mm', 100000, 'RWF', 'Oven', '/products/Captureh43243.jpg', 'Hafele 60cm 4-function oven. 90L gross cavity, grill, maxi grill, fan, convection. 3-year warranty.', 5),
('WERAC 60L Mini Oven Convection with Baking Tray', 73000, 'RWF', 'Oven', '/products/61FW7OZdU5L._AC_SL1001_.jpg', 'WERAC 60L mini convection oven. 2200W, 100-250°C, timer, wire rack, rotating skewer.', 8),
('Super General 20L Microwave Oven SGMM921NHB', 120000, 'RWF', 'Oven', '/products/Image-1-86.jpg', 'Super General 20L black microwave. 5 power levels, 35-min timer, defrost, 230V~50Hz.', 10),
('Roch 23L Microwave Oven RMW-23LP2B-B Gray', 0, 'RWF', 'Microwave', '/products/download-1-1.png', 'Roch 23L 800W gray microwave oven. 220V-240V, 12-month guarantee.', 12),
('Icona Electric Oven Toaster Griller ILOTG-100BP', 0, 'RWF', 'Oven', '/products/05-1.jpg', 'Roch 7KG washing machine A+++ energy class. Gray, 220V-240V.', 7),
('Sayona Electric Oven 35L SO-4368', 0, 'RWF', 'Oven', '/products/Annotation-2025-03-24-100942-1.png', 'Sayona SO-4368 35L electric oven. Baking, grilling, toasting, roasting. Adjustable temperature.', 10),
('Sayona 35L Electric Oven SO-4367', 0, 'RWF', 'Oven', '/products/SAYONA-ELECTRIC-OVEN-35L4367.webp', 'Sayona SO-4367 35L electric oven. 1500W, convection fan, LED display, bake/grill/rotisserie.', 8),
('Sayona Electric Oven 45L SO-4425', 0, 'RWF', 'Oven', '/products/SAYONA-ELECTRIC-OVEN-45LSO-4425.png', 'Sayona SO-4425 45L electric oven. Multiple cooking modes, adjustable temperature, timer.', 7),
('Sayona Microwave Oven SMO-2496 42L', 0, 'RWF', 'Microwave', '/products/SAYONA-MICROWAVE-OVEN-SMO-2496.webp', 'Sayona SMO-2496 42L 1200W microwave with grill. Digital, child lock, glass turntable.', 6),
('Sayona Microwave Oven SMO-2495 30L', 110000, 'RWF', 'Microwave', '/products/SAYONA-MICROWAVE-OVEN-SMO-2495.webp', 'Sayona SMO-2495 30L 950W microwave with grill. Digital, child lock, glass turntable.', 10),
('Sayona Microwave Oven SMO-2494 25L', 140000, 'RWF', 'Microwave', '/products/SAYONA-MICROWAVE-OVEN-SMO-2494.webp', 'Sayona SMO-2494 25L 900W microwave. 5 power levels, digital, defrost, child lock.', 12),
('Sayona Microwave Oven SMO-2314 20L Silver', 0, 'RWF', 'Microwave', '/products/69158ddc391ca1763020252.jpg', 'Sayona SMO-2314 20L 700W silver microwave. 5 power levels, 30-min timer, turntable, end signal.', 15),
('Sayona Microwave Oven SMO-4231 30L Black', 150000, 'RWF', 'Microwave', '/products/Sayona-30L-Microwave-Grill-SMO-4231-A.jpg', 'Sayona SMO-4231 30L 900W microwave + grill. 6 power levels, child lock, pull handle, black.', 10),
('Sayona Microwave Oven SMO-2315 20L', 120000, 'RWF', 'Microwave', '/products/InShot_20250324_120126545-1.jpg', 'Sayona SMO-2315 20L microwave. Cooking, reheating, defrosting. Compact modern design.', 14),

-- Blenders & Kitchen Appliances
('SOKANY SK-4000 800W Fruit and Vegetable Juicer', 33000, 'RWF', 'Juicer', '/products/71LyKkD-mL._AC_SL1200_.jpg', 'SOKANY 800W juicer. Extra large chimney, 1.6L grounds container, stainless steel micro-sieve.', 10),
('SOKANY Multi-Purpose Blender SK-444', 43000, 'RWF', 'Blender', '/products/44yygygygy.jpg', 'SOKANY SK-444 4500W blender. 2000ml, 7 speeds, good quality.', 12),
('Multifunctional Commercial Blender 5L', 80000, 'RWF', 'Blender', '/products/4g445g45.jpg', 'SAYONApps 5L professional unbreakable blender. 3000W motor, 8 crushing blades.', 8),
('MIKA 1000W Nutriblast Blender MNB1001', 110000, 'RWF', 'Blender', '/products/173452501811iutllisbbnnnn1tntt.jpg', 'MIKA MNB1001 1000W nutriblast. SS extractor blades, 500ml & 1000ml jars, 220-240V.', 10),
('7-in-1 Multifunctional Electric Vegetable Slicer', 20000, 'RWF', 'Slicer', '/products/51ifewWKUXL._AC_SL1000_.jpg', 'Goodern 7-in-1 vegetable slicer/shredder. Dishwasher safe, stainless steel blade, manual.', 15),
('Sonifer SF-3528 15 Bar Espresso Coffee Machine', 160000, 'RWF', 'Coffee Maker', '/products/Hc32d42b4a7324ad9a5e03158f7c343d0e.jpeg', 'Sonifer SF-3528 15-bar automatic cappuccino/espresso machine.', 6),
('TOUARETAILS 700W Electric Meat Mixer Grinder with Bowl', 60000, 'RWF', 'Grinder', '/products/61PEg58LcYL._SL1058_.jpg', 'TOUARETAILS 700W food chopper. 4 SS blades, 2L stainless bowl, onion/meat/garlic slicer.', 10),
('Espresso Coffee Machine 19Bar 4-in-1 Capsule & Ground', 180000, 'RWF', 'Coffee Maker', '/products/51wuF3v3X4L._AC_SL1500_.jpg', 'DEOTSY 19-bar espresso machine. Multiple capsule types, reusable filter, stainless steel.', 7),
('GVC PRO 3-in-1 Coffee Maker GVCM-1901', 200000, 'RWF', 'Coffee Maker', '/products/71fzF6h4oTL._AC_SL1500_.jpg', 'GVC PRO 3-in-1 coffee maker. Black, 600W, 240V, aluminum, removable tank, 3.37kg.', 6),
('Sokany Air Fryer AF-002 5 Liter', 95000, 'RWF', 'Fryer', '/products/51Im7csoL._AC_SL1024_.jpg', 'Sokany AF-002 5L air fryer. Temperature control, 1500W, aluminum, 4.6kg.', 10),
('Sayona Unbreakable Blender & Mill 4631', 0, 'RWF', 'Blender', '/products/UNBREAKABLE-BLENDER-MILL4631.webp', 'Sayona 3-in-1 unbreakable blender & mill. 2L large capacity jar, grey.', 12),
('Sayona Blender SB-4171', 0, 'RWF', 'Blender', '/products/SAYONA-BLENDER4171-1.png', 'Sayona SB-4171 3-in-1 electric blender. Blending, grinding, milling. Multi-speed with pulse.', 14),
('Sayona Blender SB-4529 3000W', 0, 'RWF', 'Blender', '/products/2024-07-09-668d60400757f-1-1.jpg', 'Sayona SB-4529 3000W professional unbreakable blender. 2L jar, stainless steel blades, safety lock.', 10),
('Miralux 4-in-1 Mixer MFP-126', 0, 'RWF', 'Blender', '/products/MIRALUX-MIXER-4-IN-1MFP-126.jpg', 'Miralux MFP-126 4-in-1 food processor. Juicer, blender, chopper, mill. 2 speeds + pulse.', 10),
('Mika Coffee Maker MCMD2002BS', 0, 'RWF', 'Coffee Maker', '/products/MIKACoffeeMakerMCMD2002BS_6736210b0b45b_compressed_23kb_0.jpg', 'Mika MCMD2002BS coffee maker. 1.8L, 12 cups, 1000W, digital, delay function, anti-drip.', 8),
('Mika Coffee Maker MCMM1002BS', 0, 'RWF', 'Coffee Maker', '/products/MCMM1002BS.webp', 'Mika MCMM1002BS coffee maker. 1.5L, 12 cups, 1000W, anti-drip, keep-warm, washable filter.', 9),
('Nobel Coffee Maker Black 1.25 Litres', 33000, 'RWF', 'Coffee Maker', '/products/71GKicMz5nL._AC_SL1500_.jpg', 'Nobel 1.25L coffee maker, silver, dishwasher safe, 31.6Dx37Wx30.6H cm.', 12),
('3-in-1 Espresso Coffee Machine with Grinder', 7900, 'RWF', 'Coffee Maker', '/products/fff1yy.jpg', '3-in-1 espresso machine, 2L, integrated grinder, milk frother, modern style.', 10),
('Sayona Deep Fryer SDF-4566', 80000, 'RWF', 'Fryer', '/products/SAYONA-DEEP-FRYER-SDF-4566.jpg', 'Sayona SDF-4566 3.5L stainless steel deep fryer. 2500W, smart timer, multi-layer separation.', 10),
('Sayona Deep Fryer SDF-4395 6L', 100000, 'RWF', 'Fryer', '/products/Annotation-2025-03-22-061119-1.png', 'Sayona SDF-4395 6L dual basket fryer. 2000W, 30-min timer, cool-touch handles, viewing window.', 8),
('Tefal FF203840 Deep Fryer 1kg 4 Portions', 90000, 'RWF', 'Fryer', '/products/81oEV2XcyZL._AC_SL1500_.jpg', 'Tefal 1kg deep fryer. Cool Wall technology, 150-190°C, dishwasher safe basket.', 10),
('Sonifer SF-5033 3000W Electric Meat Grinder', 43000, 'RWF', 'Grinder', '/products/H2b3aed547c1f481082119f6d5a7fa503I.jpg', 'Sonifer SF-5033 3000W large capacity metal food tray meat mincer grinder machine.', 10),

-- Cookers & Stoves
('Lofratelli 5 Gas Burners Cooker with Oven', 993000, 'RWF', 'Cooker', '/products/61CFKNWZb5L._AC_SL1280_.jpg', '5-burner gas oven with rotisserie, thermostat, auto-ignition. Fan assisted, stainless steel body.', 3),
('FLORSA 50x55 Gas Cooker Black', 73000, 'RWF', 'Cooker', '/products/FLORSA-50-55-FLORSA-Gas-cooker-black-color-1.jpg', 'FLORSA 50x55 black gas cooker. 4 burners, self ignition, stainless steel, oven lamp.', 8),
('FLORSA 60x60 Gas Cooker FLO-04', 73000, 'RWF', 'Cooker', '/products/FLO-04-FLORSA-60x60-Gaz-Cooker-1.jpg', 'FLORSA FLO-04 60x60 gas cooker. 4 burners, gas oven, self ignition, auto rotation grill.', 7),
('FLORSA 3+1 55x55E Gas Cooker', 250000, 'RWF', 'Cooker', '/products/FLORSA-31-FLORSA-55x55E-Gaz-Cooker-1.jpg', 'FLORSA 3+1 55x55E gas cooker. 3 gas + 1 electric burner, auto rotation grill, stainless steel.', 5),
('Sayona Automatic Gas Cooker SB-4500B', 0, 'RWF', 'Cooker', '/products/SAYONA-AUTOMATIC-GAS-COOKERSB-4500B.png', 'Sayona SB-4500 gas burner. Stainless steel, flame failure protection, precise flame control.', 10),
('Sayona Gas Burner SGB-4483', 0, 'RWF', 'Cooker', '/products/SAYONA-GAS-BURNER-SGB-4483.webp', 'Sayona SGB-4483 4-gas burner cooker. Auto ignition, low gas consumption, stainless steel.', 10),
('Blueflame 50x55 Gas Cooker S640GR-I', 0, 'RWF', 'Cooker', '/products/BLUEFLAME-5055-S640GR-I.jpg', 'Blueflame 50x55 gas cooker. 4 gas burners, gas oven & grill, auto-ignition, rotisserie, SS.', 6),
('Florsa 60x60 Full Gas 5-Burner Cooker', 0, 'RWF', 'Cooker', '/products/Annotation-2025-04-23-020017-1-1.png', 'Florisa 60x60 5-burner full gas cooker. Auto-ignition, stainless steel, compact design.', 7),
('Blueflame 50x55 Gas + Electric Cooker C5031IR/I', 0, 'RWF', 'Cooker', '/products/BLUEFLAME-50-55C5031IR-I.webp', 'Blueflame 3 gas + 1 electric cooker. Gas oven, self ignition, rotisserie, SS, 3-year warranty.', 5),
('Florsa 50x55 Black Gas Cooker', 0, 'RWF', 'Cooker', '/products/FLORSA-50-55-FLORSA-Gas-cooker-black-color-1.jpg', 'FLORSA 50x55 black gas cooker. 4 burners, self-ignition, gas oven, oven lamp, no rotisserie.', 8),
('Sayona Gas Stove SGB-4552 3+1 Burners', 0, 'RWF', 'Cooker', '/products/AA.jpg', 'Sayona SGB-4552 3 gas + 1 electric cooker. Storage compartment, 560x495x185mm, 7.3kg gross.', 10),
('Sayona Infrared Cooker SIC-4672 Double Burner', 0, 'RWF', 'Cooker', '/products/SAYONA-INFRARED-COOKER-SIC-4672.webp', 'Sayona SIC-4672 double infrared cooker. 1400W+1400W, touch control, black crystal glass.', 10),
('Sayona Infrared Cooker SIC-4532', 0, 'RWF', 'Cooker', '/products/llllllll.jpg', 'Sayona SIC-4532 2200W infrared cooker. Digital LED, 5 cooking modes, all cookware compatible.', 12),
('Sayona Infrared Cooker SIC-4533 Single Burner', 0, 'RWF', 'Cooker', '/products/SAYONA-INFRARED-COOKER-SIC-4533.webp', 'Sayona SIC-4533 single infrared cooker. Wood-finish design, adjustable heat, easy to clean.', 14),
('Mika 2 Burner Gas Stove MGS1103', 50000, 'RWF', 'Stove', '/products/1734171954tnvborbn1bvu1beetess.jpg', 'Mika 2-burner gas stove. Toughened glass top, auto-ignition, stainless steel bracket.', 15),
('6L Electric Pressure Cooker SPC-100', 90000, 'RWF', 'Cooker', '/products/6L-ELECTRIC-PRESSURE-COOKER-SPC-100.png', 'Sayona SPC-100 6L digital pressure cooker. Multi-function, 70% faster cooking, auto keep-warm.', 8),
('SILVERCREST 1600W Electric Grill with Kebab Function', 120000, 'RWF', 'Grill', '/products/whwhwhhwrhwwh.jpg', 'SILVERCREST 1600W multifunctional grill with kebab/rotisserie. 90-240°C, 90-min timer.', 6),
('Electric Double Sandwich Toast Grill Plate', 50000, 'RWF', 'Toaster', '/products/333333.jpg', 'ADLER 750W electric double grill plate. Non-stick, temperature control, cool handles, indicator.', 12),
('Florsa 60x60 Gas & Electric Cooker 3+1', 320000, 'RWF', 'Cooker', '/products/Annotation-2025-04-23-024305-1.png', 'Florisa 60x60 3+1 gas & electric cooker with electric oven. Flame failure safety, SS body.', 6),

-- Irons & Kettles
('Sayona Non Stick Flat Iron', 30000, 'RWF', 'Iron', '/products/Sayona-Non-Stick-Flat-Iron-GreySilver.jpg-2.jpg', 'Sayona non-stick flat iron with speed-shaped soleplate, 1000W, 220-240V, indicator light.', 20),
('SAYONA Dry Iron SI-407', 7900, 'RWF', 'Iron', '/products/t5f.jpg', 'SAYONA SI-407 dry iron. 1000W, temperature control, non-stick soleplate, overheating protection.', 25),
('Sonifer SF-9026 2000W Steam Pressing Iron', 80000, 'RWF', 'Iron', '/products/12121wef.jpg', 'Sonifer SF-9026 2000W electric steam iron. 250ml water tank, 360° swivel cord, 1-year warranty.', 10),
('Mika Dry Iron with Spray Ceramic Soleplate MIDS201C', 25000, 'RWF', 'Iron', '/products/18a1f6a032b524545ee7f1a47d4cd956.jpg', 'Mika ceramic dry iron with spray. 7A, Smart Sense function, fireproof PC material.', 18),
('Aardee 1600W Steam Iron ARSI84XY', 29000, 'RWF', 'Iron', '/products/1605115565uerFFuuet1eFsru1treF.jpg', 'Aardee 1600W steam iron. Safety cut-off, thermostatic control, nonstick soleplate.', 15),
('Sayona Dry Iron SI-2341', 35000, 'RWF', 'Iron', '/products/2024-11-11-67321a72d5c07.jpg', 'Sayona SI-2341 1000-1200W dry iron. Golden nonstick soleplate, ergonomic handle, adjustable temp.', 20),
('Sayona Dry Iron SI-2272 1200W', 30000, 'RWF', 'Iron', '/products/2024-07-04-6686986b1a877.jpg', 'Sayona SI-2272 1200W dry iron. Non-stick soleplate, overheating protection, lightweight, compact.', 22),
('Roch Electric Kettle REK-830-D 2L 2000W', 20000, 'RWF', 'Kettle', '/products/7.png', 'Roch 2L 2000W electric kettle. BPA free interior, LED lamp, 360° swivel base.', 25),
('Telemisr Stainless Steel Kettle TCK-2000-SUS 2L', 20000, 'RWF', 'Kettle', '/products/410yY5tfxOL._AC_.jpg', 'Telemisr 2L 1800W stainless steel kettle. Auto shut-off, polished finish.', 20),
('Roch Electric Kettle REK-830-D 1.5L White', 20000, 'RWF', 'Kettle', '/products/bouilloire-e_lectrique-roch-rek-830-d.jpg', 'Roch REK-840-D 1.5L white kettle. 1850-2200W, stainless steel, 3-month warranty.', 22),
('Sayona Electric Glass Kettle SK-4502 1.8L', 0, 'RWF', 'Kettle', '/products/SAYONA-ELECTRIC-GAS-KATTLE-SK-4502.png', 'Sayona SK-4502 1.8L 1500W glass kettle. Blue LED, auto shut-off, 360° base, SS heating element.', 18),

-- Fans & Air Coolers
('Europe Hot Sell 16inch Oscillating Standing Desk Fan', 75000, 'RWF', 'Home Smart', '/products/5.png', 'Energy-efficient 16-inch oscillating standing/table desk fan with remote control.', 15),
('SAYONA Air Cooler SAC-2421', 160000, 'RWF', 'Air cooler', '/products/2024-11-08-672dd9de2fee1.jpg', 'SAYONA SAC-2421 air cooler. 9L capacity, remote control, 3 years warranty.', 8),
('Miralux Air Cooler MAC-215', 0, 'RWF', 'Air Cooler', '/products/MIRALUX-AIR-COOLERMAC-215.jpg', 'Miralux MAC-215 air cooler. 15L capacity, fan/cooler/ice cooler modes, low noise, energy efficient.', 10),
('Sayona 16" Stand Fan SF-2321', 0, 'RWF', 'Fan', '/products/SAYONA-16-STAND-FANSF-2321.webp', 'Sayona SF-2321 16" pedestal fan. 60W, 3 speeds, oscillation, height adjustable, copper motor.', 20),
('Sayona 18" Rechargeable Stand Fan SF-6135', 70000, 'RWF', 'Fan', '/products/SAYONA-18-RECHARGEABLE-STAND-FAN-SF-6135.png', 'Sayona SF-6135 18" rechargeable fan. USB charging, 360° rotation, multiple speeds, quiet.', 12),

-- Speakers & Audio
('Party Light Tower Bluetooth Speaker with Dual 8" Woofer', 43000, 'RWF', 'Speaker', '/products/Captureerg.jpg', '40W party tower speaker with LED lighting, Bluetooth, USB, mic. Frequency 80Hz-20kHz.', 10),
('Hisense Soundbar HS-212F', 225000, 'RWF', 'Speaker', '/products/Hisense-Soundbar-HS-219.jpg', 'Hisense HS-212F soundbar 2.1CH, 120W total, wireless subwoofer, frequency 40Hz-20KHz.', 8),
('Global Star Bluetooth Speaker GS-2029 4.1 Home Theatre', 73000, 'RWF', 'Speaker', '/products/4h5g.jpg', 'Global Star GS-2029 4.1 home multispeaker system, home theatre, black.', 10),
('Sayona Multimedia Speaker 3.1CH SHT-1319BT', 0, 'RWF', 'Speaker', '/products/Dantty-67c7153c32771.jpeg', 'Sayona SHT-1319BT 3.1CH speaker. Bluetooth, deep bass subwoofer, sleek black design.', 12),
('Sayona Multimedia Speaker 2.1CH SHT-1253BT', 0, 'RWF', 'Speaker', '/products/IMG_6785-1.webp', 'Sayona SHT-1253BT 2.1CH speaker. 70W total, 8" subwoofer, Bluetooth/USB/SD/FM, LED display.', 14),

-- Washing Machines
('Sayona Washing Machine 9 KG', 0, 'RWF', 'Washing Machine', '/products/download-2.png', 'Sayona 9KG fully automatic front load washing machine. New, genuine.', 5),
('Sayona Washing Machine 7 KG', 0, 'RWF', 'Washing Machine', '/products/download-3.png', 'Sayona 7KG front load washer. A+++ energy, 360° Smart Wash, 1200rpm, 3-year warranty.', 7),
('Sayona Washing Machine 8 KG', 0, 'RWF', 'Washing Machine', '/products/download-4.png', 'Sayona 8KG fully automatic washer. Stainless steel drum, fast spin dry, LED display.', 6),
('Sayona Washing Machine 10 KG', 720000, 'RWF', 'Washing Machine', '/products/download-6.png', 'Sayona 10KG twin-tub washing machine. Powerful motor, fast spin-dry, water/energy efficient.', 4),

-- Other Kitchen & Home Appliances
('30kg Electronic Digital Price Computing Scale', 55000, 'RWF', 'Digital Weighing', '/products/erhrehe.jpg', 'QIANJU ACS-209 30kg price computing scale. LCD display, tare function, CE/ROHS certified.', 15),
('Sokany 4012 Facial Stand Handy Garment Steamer', 80000, 'RWF', 'Steamer', '/products/4g4g45542fq.jpg', 'Sokany garment steamer. CE/ROHS certified, 45-min working time, 45-sec heat-up, ABS/PC/SS.', 10)

ON CONFLICT DO NOTHING;

-- Generate slugs for all products
UPDATE products 
SET slug = LOWER(REGEXP_REPLACE(REGEXP_REPLACE(name, '[^a-zA-Z0-9\s-]', '', 'g'), '\s+', '-', 'g'))
WHERE slug IS NULL;

-- Add SEO data to all products
UPDATE products SET 
  seo_title = name || ' - Electronics | dakulcosmetics',
  seo_description = 'Buy ' || name || ' at dakulcosmetics Rwanda. Quality electronics and home appliances with warranty. Free delivery in Kigali.',
  seo_keywords = category || ', ' || name || ', electronics Rwanda, dakulcosmetics, home appliances, Kigali electronics store'
WHERE seo_title IS NULL;

-- ============================================
-- VERIFICATION
-- ============================================
SELECT COUNT(*) as total_products FROM products;
SELECT category, COUNT(*) as count FROM products GROUP BY category ORDER BY count DESC;
