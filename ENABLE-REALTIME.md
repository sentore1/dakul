# Enable Supabase Realtime for Chat

## Problem
Admin messages aren't being received by customers in real-time.

## Solution: Enable Database Replication

### Step 1: Enable Replication for Chat Tables

1. Go to **Supabase Dashboard**: https://supabase.com/dashboard
2. Select your project
3. Go to **Database** → **Replication**
4. Find these tables and **enable replication**:
   - ✅ `chat_conversations`
   - ✅ `chat_messages`

### Step 2: Verify Realtime is Enabled

1. Go to **Project Settings** → **API**
2. Scroll to **Realtime** section
3. Make sure "Enable Realtime" is **ON**

### Step 3: Test the Connection

After enabling replication:

1. Open browser console (F12)
2. Go to any product page
3. Click "Chat" button
4. Enter phone number and start chat
5. You should see logs like:
   ```
   Setting up real-time subscription for conversation: xxx
   Subscription status: SUBSCRIBED
   ```

### Step 4: Test Admin → Customer Messages

1. Keep the customer chat window open
2. Open `/admin` in another tab/window
3. Go to "Live Chat" tab
4. Reply to the conversation
5. Customer should receive message instantly
6. Check console for: "New message received via real-time:"

## Troubleshooting

### If messages still don't appear:

1. **Check Console Logs**
   - Open browser console (F12)
   - Look for subscription status
   - Look for "New message received" logs

2. **Check Network Tab**
   - Look for WebSocket connection
   - Should see `wss://` connection to Supabase

3. **Verify Permissions**
   - Run `fix-chat-permissions.sql` if not done already
   - Ensures all roles have proper access

4. **Check Replication Status**
   ```sql
   SELECT schemaname, tablename, 
          pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size
   FROM pg_tables
   WHERE tablename IN ('chat_conversations', 'chat_messages');
   ```

5. **Restart Realtime Service** (if needed)
   - Project Settings → Database → Restart Database
   - Wait 1-2 minutes for restart

## Expected Behavior

✅ Customer sends message → Admin sees it instantly
✅ Admin replies → Customer sees it instantly  
✅ No page refresh needed
✅ Messages appear in real-time
✅ Unread counts update automatically

## Console Logs You Should See

**Customer Side:**
```
Setting up real-time subscription for conversation: 9804981c-...
Subscription status: SUBSCRIBED
New message received via real-time: {...}
Adding new message to list
```

**Admin Side:**
```
Admin sending message: {...}
Admin send message result: {success: true, message: {...}}
New message received via real-time: {...}
```

---

**Enable replication now and test!** 🚀
