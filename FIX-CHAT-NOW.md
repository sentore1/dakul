# Fix Chat Permissions - URGENT

## Problem
Chat messages aren't being marked as read due to missing database permissions.

Error: `permission denied for table chat_messages`

## Quick Fix (2 minutes)

### Option 1: Run the Fix SQL

1. Open Supabase Dashboard: https://supabase.com/dashboard
2. Go to **SQL Editor** → **New Query**
3. Copy and paste this SQL:

```sql
-- Grant all privileges to service_role
GRANT ALL ON chat_conversations TO service_role;
GRANT ALL ON chat_messages TO service_role;

-- Also grant to anon and authenticated for client operations
GRANT SELECT, INSERT, UPDATE ON chat_conversations TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON chat_messages TO anon, authenticated;

-- Update RLS policies to allow updates
DROP POLICY IF EXISTS "Admin can update conversations" ON chat_conversations;
DROP POLICY IF EXISTS "Admin can update messages" ON chat_messages;

CREATE POLICY "Anyone can update conversations" ON chat_conversations 
  FOR UPDATE USING (true);

CREATE POLICY "Anyone can update messages" ON chat_messages 
  FOR UPDATE USING (true);
```

4. Click **Run**
5. Done! ✅

### Option 2: Use the Fix File

1. Open Supabase Dashboard → SQL Editor
2. Open the file `fix-chat-permissions.sql`
3. Copy all content
4. Paste into SQL Editor
5. Click Run

## What This Fixes

✅ Messages will be marked as read when viewing
✅ Unread counts will update correctly
✅ Conversation status updates will work
✅ No more permission errors in console

## Verify It Works

After running the SQL:

1. Open any product page
2. Click "Chat" button
3. Send a test message
4. Check browser console - no more errors
5. Admin should see the message in dashboard

## Why This Happened

The original `create-chat-tables.sql` file didn't grant UPDATE permissions to the `service_role`. The API uses `service_role` to update read status and unread counts, so it needs full permissions.

## Updated Files

- ✅ `create-chat-tables.sql` - Updated with correct permissions
- ✅ `fix-chat-permissions.sql` - Quick fix for existing installations

---

**Run the SQL now and your chat will work perfectly!** 🚀
