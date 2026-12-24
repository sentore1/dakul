# Admin Email Changed ✅

## 🎯 New Admin Email

**Old Email:** `asnathie02@gmail.com`  
**New Email:** `dakulclean@gmail.com`

---

## ✅ Files Updated

### 1. **Environment Variable** (`.env.local`)
```env
ADMIN_EMAIL=dakulclean@gmail.com
```

### 2. **Admin Dashboard** (`app/admin/page.tsx`)
- Updated authentication check to `dakulclean@gmail.com`
- Line 173: Email verification updated

### 3. **Login Page** (`app/login/page.tsx`)
- Updated redirect logic for admin email
- Line 55: Admin email check updated

### 4. **Database RLS Policy** (`update-admin-email.sql`)
- New SQL file created to update Supabase policies
- Run this in your Supabase SQL Editor

---

## 🚀 Setup Steps

### Step 1: Run SQL Update (REQUIRED)
```bash
# Go to Supabase Dashboard → SQL Editor
# Run the file: update-admin-email.sql
```

This will update the Row Level Security (RLS) policy to allow `dakulclean@gmail.com` to manage site settings.

### Step 2: Create Admin Account
1. Go to your website: `/login`
2. Click "Don't have an account? Create one"
3. Sign up with:
   - **Email:** `dakulclean@gmail.com`
   - **Password:** (Choose a strong password)
4. **Check your email** and verify the account

### Step 3: Access Admin Dashboard
1. Login with `dakulclean@gmail.com`
2. You'll be automatically redirected to `/admin`
3. You now have full admin access! 🎉

---

## 🔐 Admin Privileges

With `dakulclean@gmail.com` you can now:

✅ **Manage Products** - Add, edit, delete products  
✅ **View Orders** - See all customer orders  
✅ **Live Chat** - Respond to customer messages  
✅ **Analytics** - View site statistics  
✅ **SEO Management** - Edit meta tags and keywords  
✅ **Site Settings** - Configure payments, shipping, hero sections  
✅ **Featured Cards** - Manage homepage cards  
✅ **Hero Sections** - Customize hero banners  
✅ **Categories** - Add/remove product categories  

---

## 📝 Important Notes

1. **Only ONE admin email** is supported at a time
2. The admin email is hardcoded in:
   - `/app/admin/page.tsx`
   - `/app/login/page.tsx`
   - `.env.local`
   - Database RLS policies

3. **To change admin email in future:**
   - Update all 4 files above
   - Run new SQL policy update
   - Create new account with new email

---

## 🔧 Technical Details

### Authentication Flow:
```
1. User logs in with email/password
2. Supabase Auth verifies credentials
3. Email is checked: dakulclean@gmail.com?
   - YES → Redirect to /admin
   - NO → Redirect to /account
4. Admin dashboard checks email again
   - If not admin → Redirect to /login
```

### Database Access:
```sql
-- RLS Policy ensures only dakulclean@gmail.com
-- can INSERT, UPDATE, DELETE on site_settings
CREATE POLICY "Admin can manage site settings"
ON site_settings FOR ALL
TO authenticated
USING (auth.email() = 'dakulclean@gmail.com')
WITH CHECK (auth.email() = 'dakulclean@gmail.com');
```

---

## ✅ Verification Checklist

After setup, verify everything works:

- [ ] Ran `update-admin-email.sql` in Supabase
- [ ] Created account with `dakulclean@gmail.com`
- [ ] Verified email from Supabase
- [ ] Can login successfully
- [ ] Redirects to `/admin` automatically
- [ ] Can access all admin tabs
- [ ] Can save site settings
- [ ] Can add/edit products
- [ ] Can view orders
- [ ] Can respond to live chat

---

## 🆘 Troubleshooting

### "Access Denied" or Redirected to Login
**Solution:** Make sure you're logged in with `dakulclean@gmail.com` exactly (case-insensitive but must match)

### Can't Save Site Settings
**Solution:** Run `update-admin-email.sql` to update RLS policies

### Not Redirecting to Admin Dashboard
**Solution:** 
1. Clear browser cache
2. Logout and login again
3. Check browser console for errors

### Email Not Verified
**Solution:**
1. Check spam folder for verification email
2. Resend verification from Supabase dashboard
3. Or manually verify in Supabase Auth Users

---

## 📧 Contact

Admin Email: **dakulclean@gmail.com**

---

**Last Updated:** December 24, 2024  
**Status:** ✅ Fully Configured
