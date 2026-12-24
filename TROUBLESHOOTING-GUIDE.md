# Troubleshooting Guide - Content Not Visible

## ✅ Current Status

**Dev Server**: Running on **http://localhost:3000** ✅  
**Components**: All rendering in HTML ✅  
**Issue**: Content may appear hidden or products not loading ⚠️

---

## 🔍 Diagnosis

I checked the HTML output from your server - **The hero section IS rendering!** Here's what I found:

### ✅ What's Working:
1. **Header**: LovelySkin logo + navigation loads correctly
2. **Hero Section**: 50/50 split hero is in the HTML
3. **Value Props**: 3 benefit cards render
4. **Footer**: Multi-column footer with QR code
5. **CSS**: Tailwind and custom styles loading

### ⚠️ What Needs Fixing:
1. **Database Permissions**: Products can't load (error 42501)
2. **Possible scroll issue**: Content might be below viewport

---

## 🚀 Fix Steps

### Step 1: Fix Database Permissions (CRITICAL)

**Run this in Supabase SQL Editor:**

```sql
-- Grant SELECT permission to anon role
GRANT SELECT ON public.products TO anon;
GRANT SELECT ON public.categories TO anon;
GRANT SELECT ON public.site_settings TO anon;

-- Enable Row Level Security
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Allow public read access to products" 
ON public.products FOR SELECT TO anon USING (true);

CREATE POLICY "Allow public read access to categories" 
ON public.categories FOR SELECT TO anon USING (true);

CREATE POLICY "Allow public read access to site_settings" 
ON public.site_settings FOR SELECT TO anon USING (true);
```

**File**: Use `fix-products-permissions.sql` (already created)

---

### Step 2: Check Browser View

1. **Open** http://localhost:3000
2. **Scroll down** - content might be below the fold
3. **Check browser console** (F12) for errors
4. **Try hard refresh**: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

---

### Step 3: Verify Components Load

**Open Browser DevTools (F12) and check:**

```javascript
// In Console tab, type:
document.querySelector('#hero')
// Should return: <section id="hero">...</section>

document.querySelector('.product-grid')
// Should return product grid element (after DB fix)
```

---

## 🎯 Expected Appearance

After fixing database permissions, you should see:

```
┌────────────────────────────────────────┐
│ HEADER (Sticky at top)                 │
│ • LovelySkin Logo + Flower             │
│ • Search Bar                           │
│ • Ask Lucy Button                      │
│ • Cart Counter (0)                     │
│ • Category Pills                       │
│ • Dark Navy Trust Strip                │
├────────────────────────────────────────┤
│ HERO BANNER (50/50 Split)              │
│ ┌──────────────┬──────────────┐        │
│ │ Left Side    │ Right Side   │        │
│ │ • Beige bg   │ • White bg   │        │
│ │ • Pink box   │ • Headline   │        │
│ │ • Gold circle│ • Copy text  │        │
│ │ • Tube       │ • CTA button │        │
│ └──────────────┴──────────────┘        │
├────────────────────────────────────────┤
│ VALUE PROPOSITIONS (3 Cards)           │
│ • Free Shipping                        │
│ • Expert Care                          │
│ • Auto-Replenishment                   │
├────────────────────────────────────────┤
│ PRODUCTS SECTION                       │
│ "Shop Our Collection" Title            │
│ [Product Grid 2-4 columns]             │
│ • Cards with images                    │
│ • Navy price badges                    │
│ • Category labels                      │
│ • Star ratings                         │
├────────────────────────────────────────┤
│ FOOTER (4 Columns)                     │
│ • Links, QR Code, Newsletter           │
└────────────────────────────────────────┘
```

---

## 🐛 Common Issues & Solutions

### Issue 1: "I see only header, nothing below"
**Solution**: Scroll down or check if CSS is blocking content

### Issue 2: "Products show 'No products found'"
**Solution**: Run `fix-products-permissions.sql` in Supabase

### Issue 3: "Hero colors look wrong"
**Solution**: Hard refresh browser (Ctrl+Shift+R)

### Issue 4: "Footer QR code not showing"
**Solution**: Check if `/qrcode.png` exists in public folder (it does!)

---

## 📊 Browser Console Errors to Check

Open DevTools (F12) and look for:

### ❌ Permission Denied Error:
```
Supabase error: {
  code: '42501',
  message: 'permission denied for table products'
}
```
**Fix**: Run database permissions SQL

### ❌ Image 404 Errors:
```
GET /Logo_white.png 404
```
**Fix**: Already handled - using text logo now

### ❌ CORS Errors:
Check `.env.local` has correct Supabase URLs

---

## 🔧 Quick Diagnostic Commands

### Check if hero renders:
```bash
curl http://localhost:3000 | findstr /C:"hero"
```

### Check if products API works:
```bash
curl http://localhost:3000/api/products
```

### Kill and restart dev server:
```bash
# Stop all node processes
taskkill /F /IM node.exe

# Restart
npm run dev
```

---

## 📸 What You Should See

### Header:
- "LovelySkin" text in navy Playfair serif
- 6-petal flower icon (rotates on hover)
- Search bar with navy button
- Pill-shaped "Ask Lucy" button
- Cart counter showing "0"

### Hero Left Side:
- Beige/gold gradient background
- Magenta/pink decorative box (top right)
- Gold circle (bottom left)
- White tube with "OBAGI REBALANCE" label
- Cream swatch SVG (desktop only)

### Hero Right Side:
- Pure white background
- "Our holiday gift to you" in serif
- Body text about $125 gift
- "Shop Now" button with navy border

---

## ✅ Verification Checklist

After running database fix:

- [ ] Can see header with LovelySkin logo
- [ ] Hero section visible with product tube
- [ ] Value propositions show 3 cards
- [ ] Products load in grid layout
- [ ] Footer shows with QR code
- [ ] Search bar works
- [ ] Category filters work
- [ ] Cart counter updates

---

## 🆘 Still Not Working?

### Take a screenshot and check:
1. What do you see at the top?
2. Can you scroll down?
3. What does F12 console show?

### Try these:
```bash
# Clear Next.js cache
rmdir /s /q .next
npm run dev

# Or restart from scratch
taskkill /F /IM node.exe
npm run dev
```

---

## 📞 Support Info

**Files Created**:
- `fix-products-permissions.sql` - Database fix
- `QUICK-FIX-GUIDE.md` - Quick reference
- `TROUBLESHOOTING-GUIDE.md` - This file

**Server**: http://localhost:3000  
**Status**: Components render, need DB permissions fix

---

**Last Updated**: Just now  
**Next Step**: Run `fix-products-permissions.sql` in Supabase! 🎯
