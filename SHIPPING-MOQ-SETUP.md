# Shipping & MOQ Settings - Setup Guide

## Overview
You can now configure **Shipping/Delivery prices** and **Minimum Order Quantity (MOQ)** requirements from the admin panel.

## Step 1: Run SQL Migration

1. Go to your Supabase Dashboard
2. Navigate to **SQL Editor**
3. Open the file `add-shipping-moq-settings.sql`
4. Copy and paste the SQL code
5. Click **Run**

This adds the necessary columns to your `site_settings` table.

## Step 2: Configure Settings in Admin

1. Go to `/admin` on your site
2. Login with your admin credentials
3. Click on **"Site Settings"** tab
4. Scroll down to find the new sections:

### Shipping & Delivery Settings

**Enable Shipping Charges** - Toggle to enable/disable delivery fees

**Free Shipping Above** - Set a threshold amount (in RWF). Orders above this amount get free delivery.
- Example: Set to `100000` = Free delivery for orders above 100K RWF
- Set to `0` = No free shipping (always charge)

**Location-Based Pricing:**
- **Kigali Delivery**: Delivery price within Kigali (e.g., `0` RWF = Free)
- **Outside Kigali**: Delivery price for other Rwandan cities (e.g., `5000` RWF)
- **International**: Delivery price for international orders (e.g., `20000` RWF)

### Minimum Order Requirements (MOQ)

**Enable Minimum Order Requirements** - Toggle to enable/disable MOQ

**Minimum Quantity (Items)** - Minimum number of items required per order
- Example: Set to `2` = Customers must order at least 2 items

**Minimum Amount (RWF)** - Minimum order total required
- Example: Set to `50000` = Orders must be at least 50K RWF
- Set to `0` = No minimum amount

**How it works:** Orders must meet BOTH quantity AND amount requirements.

## Step 3: How It Works on Frontend

### Shipping Calculation

The system automatically calculates shipping based on:
1. Customer's city selection during checkout
2. Order total (for free shipping threshold)

**Logic:**
```
IF shipping_enabled = false
  → Shipping = FREE

ELSE IF order_total >= shipping_free_above AND shipping_free_above > 0
  → Shipping = FREE

ELSE IF city = "Kigali"
  → Shipping = shipping_kigali_price

ELSE IF country = "Rwanda"
  → Shipping = shipping_outside_kigali_price

ELSE
  → Shipping = shipping_international_price
```

### MOQ Validation

The system validates orders at checkout:
1. Checks total quantity of items in cart
2. Checks total order amount
3. Shows warning if requirements not met
4. Prevents checkout until MOQ is satisfied

**Example:**
```
Settings:
- MOQ Minimum Quantity: 2
- MOQ Minimum Amount: 50000 RWF

Cart:
- 1 item @ 60000 RWF
❌ BLOCKED: "Minimum 2 items required"

Cart:
- 3 items @ 15000 RWF each = 45000 RWF total
❌ BLOCKED: "Minimum order amount is 50000 RWF"

Cart:
- 2 items @ 30000 RWF each = 60000 RWF total
✅ ALLOWED: Meets both requirements
```

## Example Configurations

### Configuration 1: Free Delivery in Kigali Only
```
Shipping Enabled: ✓
Free Shipping Above: 0
Kigali Delivery: 0 RWF
Outside Kigali: 5000 RWF
International: 20000 RWF
```
Result: Free in Kigali, 5K outside, 20K international

### Configuration 2: Free Delivery Above 100K
```
Shipping Enabled: ✓
Free Shipping Above: 100000
Kigali Delivery: 2000 RWF
Outside Kigali: 5000 RWF
International: 25000 RWF
```
Result: Free for orders >100K, otherwise location-based pricing

### Configuration 3: No Shipping Charges
```
Shipping Enabled: ✗
```
Result: All orders ship free

### Configuration 4: Wholesale Orders Only
```
MOQ Enabled: ✓
Minimum Quantity: 10
Minimum Amount: 500000 RWF
```
Result: Retail customers blocked, only wholesale orders accepted

## Technical Details

### Database Columns Added
- `shipping_enabled` (BOOLEAN)
- `shipping_free_above` (DECIMAL)
- `shipping_kigali_price` (DECIMAL)
- `shipping_outside_kigali_price` (DECIMAL)
- `shipping_international_price` (DECIMAL)
- `moq_enabled` (BOOLEAN)
- `moq_minimum_quantity` (INTEGER)
- `moq_minimum_amount` (DECIMAL)

### Files Modified
1. `add-shipping-moq-settings.sql` - Database migration
2. `app/admin/page.tsx` - Admin interface
3. `app/cart/page.tsx` - Cart shipping calculation (TO BE IMPLEMENTED)
4. `app/checkout/page.tsx` - MOQ validation (TO BE IMPLEMENTED)

## Next Steps

After running the SQL migration and configuring settings in admin:

1. **Cart Page Update**: The cart will calculate and display shipping costs
2. **Checkout Validation**: The checkout will enforce MOQ requirements
3. **Order Creation**: Orders will include shipping costs in total

## Support

If you encounter any issues:
1. Check that SQL migration ran successfully
2. Verify settings are saved in admin (check browser console for errors)
3. Clear browser cache and localStorage
4. Check Supabase logs for database errors

---

**Status:** Admin panel ready ✅ | Frontend implementation in progress 🚧
