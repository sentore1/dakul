# Live Chat Setup - Step by Step Instructions

## 🎯 Quick Setup (5 minutes)

### Step 1: Create Database Tables

1. **Open Supabase Dashboard**
   - Go to: https://supabase.com/dashboard
   - Sign in to your account
   - Select your project: `lizjjvllkhznmirhloji`

2. **Open SQL Editor**
   - Click on **"SQL Editor"** in the left sidebar
   - Click **"New Query"** button (top right)

3. **Run the SQL**
   - Open the file `create-chat-tables.sql` (in this folder)
   - Copy ALL the SQL code (Ctrl+A, Ctrl+C)
   - Paste into the Supabase SQL Editor
   - Click **"Run"** button (or press Ctrl+Enter)
   - You should see: "Success. No rows returned"

### Step 2: Enable Real-time

1. **Go to Database Replication**
   - In Supabase Dashboard, click **"Database"** → **"Replication"**
   
2. **Enable Replication for Chat Tables**
   - Find `chat_conversations` in the list
   - Toggle the switch to **ON** (enable)
   - Find `chat_messages` in the list
   - Toggle the switch to **ON** (enable)
   
   > This enables real-time updates so messages appear instantly!

### Step 3: Test the Feature

1. **Start Your Development Server**
   ```bash
   npm run dev
   ```

2. **Test Customer Chat**
   - Open your browser: http://localhost:3000
   - Click on any product
   - Look for the **blue chat button** (bottom right corner)
   - Click it and fill in your info
   - Send a test message: "Hello, I have a question about this product"

3. **Test Admin Response**
   - Open a new tab: http://localhost:3000/admin
   - Click on **"Live Chat"** tab
   - You should see your conversation
   - Click on it to view the message
   - Reply: "Hi! How can I help you?"
   
4. **Verify Real-time**
   - Switch back to the product page tab
   - Your reply should appear instantly (no refresh needed!)
   - Send another message
   - Switch to admin tab - it should appear instantly there too

## ✅ Verification Checklist

After setup, verify these work:

- [ ] SQL executed without errors
- [ ] Tables `chat_conversations` and `chat_messages` exist in Database → Tables
- [ ] Replication is enabled for both tables
- [ ] Blue chat button appears on product pages
- [ ] Customer can fill form and send message
- [ ] Message appears in admin "Live Chat" tab
- [ ] Admin can reply
- [ ] Reply appears instantly on customer side
- [ ] Unread count shows correct number
- [ ] Conversation status can be changed (Active/Closed/Archived)

## 🎨 What You Should See

### Customer Side (Product Page)
```
┌─────────────────────────────┐
│  Product Image & Details    │
│                             │
│  [Add to Cart Button]       │
│                             │
│           🔵 Chat Button    │ ← Blue floating button
└─────────────────────────────┘
```

When clicked:
```
┌──────────────────────────┐
│ Chat with Shop Owner  [X]│
│ About: Product Name      │
├──────────────────────────┤
│                          │
│ [Customer messages]      │
│                          │
│ [Shop Owner replies]     │
│                          │
├──────────────────────────┤
│ Type message... [Send]   │
└──────────────────────────┘
```

### Admin Side (Dashboard)
```
Tabs: Products | Orders | [Live Chat] | Analytics ...
                           ↑ New tab!

┌──────────────┬─────────────────────────────┐
│ Conversations│  Chat with John Doe         │
│              │  About: Product X           │
├──────────────┼─────────────────────────────┤
│ John Doe  🔴 │                             │
│ Product X    │  Customer: Hello, I have... │
│ Active       │                             │
│ 2 unread     │  You: Hi! How can I help?  │
│              │                             │
│ Jane Smith   │                             │
│ Product Y    ├─────────────────────────────┤
│ Active       │ Type reply...      [Send]   │
│              │                             │
└──────────────┴─────────────────────────────┘
```

## 🔧 Troubleshooting

### Problem: SQL execution fails

**Solution:**
- Make sure you copied ALL the SQL (including the comments at top)
- Try running in smaller chunks:
  1. First: CREATE TABLE statements only
  2. Then: CREATE INDEX statements
  3. Then: ALTER TABLE statements
  4. Finally: CREATE POLICY and GRANT statements

### Problem: Chat button doesn't appear

**Solution:**
- Check browser console (F12) for errors
- Make sure you're on a product page (not homepage)
- Clear browser cache and reload (Ctrl+Shift+R)
- Verify the import in `app/products/[id]/page.tsx`

### Problem: Messages not sending

**Solution:**
1. Check if tables exist:
   - Go to Supabase → Database → Tables
   - Look for `chat_conversations` and `chat_messages`

2. Check API responses:
   - Open browser DevTools (F12) → Network tab
   - Try sending a message
   - Look for POST to `/api/chat`
   - Check the response (should be 200 OK)

3. Check Supabase credentials:
   - Open `.env.local`
   - Verify `NEXT_PUBLIC_SUPABASE_URL` matches your project
   - Verify `NEXT_PUBLIC_SUPABASE_ANON_KEY` is correct

### Problem: Real-time not working (messages don't appear instantly)

**Solution:**
1. Enable replication (see Step 2 above)
2. Check Supabase Realtime status:
   - Go to Project Settings → API
   - Verify "Realtime" is enabled
3. Check browser console for WebSocket errors
4. Try refreshing the page

### Problem: Admin can't see conversations

**Solution:**
- Make sure you're logged in as admin
- Verify email matches: `asnathie02@gmail.com`
- Check if conversations exist in database:
  ```sql
  SELECT * FROM chat_conversations;
  ```
- Clear cache and hard reload (Ctrl+Shift+R)

## 📱 Mobile Testing

The chat works on mobile too! Test on your phone:

1. Make sure your computer and phone are on the same network
2. Find your computer's IP address:
   ```bash
   ipconfig
   ```
3. On your phone, visit: `http://[YOUR-IP]:3000`
4. Test the chat - it should work perfectly!

## 🎉 You're Done!

Your live chat feature is now fully functional!

Customers can reach out directly from product pages, and you can manage all conversations from your admin dashboard in real-time.

---

## 📚 Additional Resources

- **Full Documentation**: See `LIVE-CHAT-SETUP.md`
- **Quick Summary**: See `CHAT-FEATURE-SUMMARY.md`
- **API Reference**: See `LIVE-CHAT-SETUP.md` → API Endpoints section

## 💡 Tips

1. **Test regularly** - Send yourself test messages to verify everything works
2. **Monitor performance** - Check Database → Usage in Supabase
3. **Customize styling** - Edit `components/ProductChat.tsx` to match your brand
4. **Set up notifications** - Consider adding email alerts for new messages

## 🚀 Next Steps

Consider these enhancements:
- Add email notifications when customers message you
- Enable file attachments (images)
- Add typing indicators
- Create canned responses for common questions
- Add chat analytics

Need help? Check the troubleshooting section above or review the full documentation!
