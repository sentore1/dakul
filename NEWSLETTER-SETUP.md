# Newsletter Subscription System

## Overview
All email newsletter subscription forms across the website now save to the database and are viewable in the admin CMS.

## Database Setup

### 1. Run SQL First
Execute `add-newsletter-table.sql` in your Supabase SQL Editor to create the `newsletter_subscribers` table.

```sql
-- Creates table with:
- id (UUID)
- email (unique, required)
- status (subscribed/unsubscribed)
- source (footer/special-offers/etc)
- created_at, updated_at
```

## Subscription Forms

### 1. **Footer Newsletter** (All Pages)
- Location: Bottom of every page
- File: `components/StoreFooter.tsx`
- Source tag: `footer`
- Text: "Join our email list and save 20% off your next order"

### 2. **Special Offers Page**
- Location: `/special-offers` page bottom
- File: `app/special-offers/page.tsx`
- Source tag: `special-offers`
- Text: "Subscribe for Exclusive Offers"

## Features

### User Experience
- Real-time validation
- Duplicate email detection
- Success/error messages
- Auto-clear after 5 seconds

### Admin Dashboard
- View all subscribers at `/admin/newsletter`
- Stats cards: Total, Active, This Month
- Search by email
- Filter by status (all/subscribed/unsubscribed)
- Export to CSV with one click
- Beautiful table with timestamps

## Admin Access

**URL:** `/admin/newsletter`

**Features:**
1. **Statistics Dashboard**
   - Total subscribers count
   - Active subscribers
   - New subscribers this month

2. **Subscriber Management**
   - Full list of all subscribers
   - Email, status, source, and date
   - Search functionality
   - Status filtering

3. **Export Data**
   - Export filtered results to CSV
   - Filename includes date: `newsletter-subscribers-YYYY-MM-DD.csv`
   - Includes all subscriber details

## Error Handling

### Duplicate Emails
- Shows: "You are already subscribed!"
- Prevents duplicate entries in database

### Server Errors
- Shows: "Something went wrong. Please try again."
- Logs error to console for debugging

## Source Tags

Each subscription form is tagged with its source location:
- `footer` - Main footer subscription form
- `special-offers` - Special offers page subscription

This helps track which pages are driving the most newsletter signups!

## Success! 🎉

All newsletter subscriptions are now:
✅ Saved to database
✅ Viewable in admin panel
✅ Exportable to CSV
✅ Tracked by source
✅ Protected from duplicates
