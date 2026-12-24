# Featured Cards CMS - Setup Guide

## Overview
The hero and bento product cards are now **fully manageable from the admin panel**. No more hardcoded values!

## What Was Done

### 1. Database Table Created
- **Table**: `featured_cards`
- **Location**: Run the SQL file `create-featured-cards-table.sql` in your Supabase SQL Editor

### 2. Admin Panel Integration
- **New Tab**: "Featured Cards" in Admin Dashboard
- **Features**:
  - ✅ Add/Edit/Delete cards
  - ✅ Enable/Disable cards
  - ✅ Reorder cards (position)
  - ✅ Set card size (small, medium, large, tall)
  - ✅ Choose section (hero or bento)
  - ✅ Customize colors, badges, prices
  - ✅ Upload images
  - ✅ Add product features

### 3. Components Updated
- **ModernHero.tsx**: Now fetches hero cards from database
- **BentoProducts.tsx**: Now fetches bento cards from database
- **FeaturedCardsManager.tsx**: New admin component for managing cards

## How to Use

### Step 1: Run the SQL Migration
1. Go to your Supabase dashboard
2. Navigate to SQL Editor
3. Copy and paste the contents of `create-featured-cards-table.sql`
4. Run the query

### Step 2: Access the Admin Panel
1. Go to `/admin` on your site
2. Login with your admin credentials
3. Click on the **"Featured Cards"** tab

### Step 3: Manage Your Cards

#### Add a New Card
1. Click **"Add Card"** button
2. Fill in the form:
   - **Section**: Choose "Hero Section" or "Bento Grid"
   - **Card Size**: small (2 cols), medium (4 cols), large (6 cols), tall (vertical)
   - **Product ID**: Unique identifier (e.g., `apple-watch-9`)
   - **Product Name**: Display name
   - **Description**: Short product description
   - **Price**: Numerical price
   - **Currency**: RWF or USD
   - **Image URL**: Path to product image (e.g., `/images/product.png`)
   - **Badge Text**: Optional badge like "BESTSELLER"
   - **Badge Color**: green, blue, orange, red, black
   - **Background Color**: Hex color (e.g., `#FF4D00`)
   - **Button Text**: "Add to Cart", "+ Add", etc.
3. Click **"Create Card"**

#### Edit an Existing Card
1. Find the card in the list
2. Click the **Edit** icon (pencil)
3. Modify the fields
4. Click **"Update Card"**

#### Reorder Cards
- Use **Up/Down** arrows to change card position
- Cards are displayed in order from position 0, 1, 2, etc.

#### Enable/Disable Cards
- Click the **Eye** icon to toggle visibility
- Disabled cards won't show on the frontend

#### Delete Cards
- Click the **Trash** icon
- Confirm deletion

## Card Sections

### Hero Section
- Displays in the right sidebar of the main hero
- Recommended: 2 cards
- Sizes work best: medium
- Example: USB drive, MacBook cards

### Bento Grid
- Displays in the bento product grid below hero
- Unlimited cards
- Sizes: small (2-col), medium (4-col), large (6-col), tall (vertical with features)
- Example: Apple Watch, Gaming PC, Refrigerator, TVs

## Card Size Guide

| Size | Grid Span | Best For |
|------|-----------|----------|
| **Small** | 2 columns | Compact products, accessories |
| **Medium** | 4 columns | Standard products |
| **Large** | 6 columns | Featured products, wide layout |
| **Tall** | 4 columns + 2 rows | Products with feature lists |

## Badge Colors

| Color | Hex Code | Use For |
|-------|----------|---------|
| **Green** | #00A859 | Bestseller, In Stock, Eco-friendly |
| **Blue** | #0055FF | Customer Favorite, Tech specs |
| **Orange** | #FF4D00 | Hot Deal, Sale, Limited Time |
| **Red** | #DC2626 | Clearance, Final Sale |
| **Black** | #09090B | Premium, Exclusive |

## Background Colors

Common background colors used:
- **Light Gray**: `#F4F4F5` (default, clean look)
- **Signal Orange**: `#FF4D00` (high contrast, attention-grabbing)
- **Cobalt Blue**: `#0055FF` (professional, tech-focused)
- **Obsidian Black**: `#09090B` (premium, elegant)

## Features List (for Tall Cards)

For tall cards, you can add a list of features in JSON format:

```json
["NVIDIA GeForce RTX 4070 Ti 12GB", "Intel Core i7-14700K (20-Core)", "32GB DDR5 RAM • 1TB NVMe SSD", "RGB Liquid Cooling • WiFi 6E"]
```

Leave empty `[]` for cards without features.

## Example Cards

### Hero Card (USB Drive)
```
Section: Hero Section
Size: Medium
Product ID: usb-sandisk-256gb
Name: SanDisk 256GB USB 3.0 Flash Drive
Price: 20000
Currency: RWF
Image: /images/pngwing.com-(51).png
Badge: HOT DEAL
Badge Color: orange
Background: #FF4D00
```

### Bento Card (Gaming PC - Tall)
```
Section: Bento Grid
Size: Tall
Product ID: gaming-pc-rtx-4070-ti
Name: Custom Gaming PC RTX 4070 Ti • Core i7-14700K
Description: High-performance gaming desktop
Price: 2500000
Currency: RWF
Image: /images/Mcpc.png
Badge: GAMING BEAST
Badge Color: orange
Background: #FF4D00
Features: ["NVIDIA GeForce RTX 4070 Ti 12GB", "Intel Core i7-14700K", "32GB DDR5 RAM", "RGB Liquid Cooling"]
```

## Troubleshooting

### Cards not showing up?
1. Check if cards are **enabled** in admin
2. Verify **section** is set correctly (hero vs bento)
3. Check **image URL** is correct
4. Clear browser cache

### Images not loading?
- Make sure images exist in `/public/images` or `/public/products`
- Use correct path: `/images/filename.png` (not `images/filename.png`)
- Check image file extension (.png, .jpg, .webp, etc.)

### Card layout broken?
- Verify **card_size** is set correctly
- Check **background_color** uses valid hex code
- Ensure **price** is a number, not text

## Notes

- **Cart Integration**: All cards automatically add products to cart when clicked
- **Real-time Updates**: Changes in admin reflect immediately on frontend (after page refresh)
- **Mobile Responsive**: Cards automatically adjust for mobile screens
- **Performance**: Database queries are optimized with indexes

## Future Enhancements

Possible features to add:
- Drag-and-drop reordering
- Image upload directly in admin (instead of URLs)
- Card templates/presets
- Duplicate card feature
- Bulk enable/disable
- Preview mode before publishing

---

**Need Help?** Check the admin panel or refer to the component files:
- `/components/FeaturedCardsManager.tsx` - Admin manager
- `/components/ModernHero.tsx` - Hero section frontend
- `/components/BentoProducts.tsx` - Bento grid frontend
