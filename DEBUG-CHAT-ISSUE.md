# Debug: Admin → Customer Messages Not Working

## Quick Diagnosis Steps

### Step 1: Test Basic Connection

1. Open `test-chat-realtime.html` in browser
2. Click "Test Connection"
3. Should see: ✅ Connected successfully!

If this fails, check your `.env.local` file has correct Supabase credentials.

### Step 2: Get Conversation ID

1. Open product page, start a chat
2. Open browser console (F12)
3. Send a message
4. Look for log: `Setting up real-time subscription for conversation: XXXXX`
5. Copy the conversation ID (XXXXX)

### Step 3: Test Realtime Subscription

1. In `test-chat-realtime.html`
2. Paste conversation ID into input
3. Click "Subscribe"
4. Should see: `Subscription status: SUBSCRIBED`

If you see `CLOSED` or `CHANNEL_ERROR`, **replication is not enabled!**

### Step 4: Send Test Message

1. Type a test message
2. Click "Send"
3. Should see: ✅ Message sent successfully!
4. Should also see: 📨 New message received!

If message sends but doesn't appear, **realtime is not working**.

## Common Issues & Fixes

### Issue 1: Replication Not Enabled ⚠️

**Symptoms:**
- Subscription status shows `CLOSED`
- Messages send but don't appear in real-time
- Console shows no "New message received" logs

**Fix:**
1. Go to Supabase Dashboard
2. Database → Replication
3. Enable for `chat_conversations` and `chat_messages`
4. Wait 1-2 minutes
5. Test again

### Issue 2: Permission Errors ⚠️

**Symptoms:**
- Error: `permission denied for table chat_messages`
- 500 errors when sending messages

**Fix:**
Run `fix-chat-permissions.sql` in Supabase SQL Editor

### Issue 3: Wrong Supabase Client ⚠️

**Symptoms:**
- Messages save but subscriptions don't work
- Different behavior in dev vs production

**Fix:**
Check that both client and admin use same Supabase project URL

### Issue 4: Channel Name Mismatch ⚠️

**Symptoms:**
- Customer and admin can't see each other's messages
- Both can send but not receive

**Fix:**
Verify both use same channel format: `chat:${conversationId}`

## Server-Side Logs

Check your terminal/console for these logs:

```
=== SENDING MESSAGE ===
Conversation ID: xxx
Sender Type: admin
Message: test
✅ Message inserted successfully
```

If you don't see these logs, the API isn't being called.

## Client-Side Logs

Open browser console (F12) and look for:

**When opening chat:**
```
Setting up real-time subscription for conversation: xxx
Subscription status: SUBSCRIBED
✅ Real-time connection established
```

**When admin sends message:**
```
New message received via real-time: {...}
Adding new message to list
```

## Manual Database Check

Run this SQL in Supabase to verify messages are being saved:

```sql
-- Check recent messages
SELECT 
  m.id,
  m.conversation_id,
  m.sender_type,
  m.sender_name,
  m.message,
  m.created_at
FROM chat_messages m
ORDER BY m.created_at DESC
LIMIT 10;

-- Check if replication is enabled
SELECT 
  schemaname,
  tablename,
  hasinsertrigger as has_trigger
FROM pg_tables
WHERE tablename IN ('chat_conversations', 'chat_messages');
```

## Still Not Working?

### Check Realtime Settings

1. Go to Project Settings → API
2. Scroll to Realtime section
3. Verify "Enable Realtime" is ON
4. Check if there's a rate limit or connection limit

### Check Network Tab

1. Open browser DevTools → Network tab
2. Filter by "WS" (WebSocket)
3. Should see connection to `wss://...supabase.co/realtime/v1/websocket`
4. Status should be "101 Switching Protocols"

### Force Reconnection

Add this to your component (temporary debugging):

```javascript
useEffect(() => {
  const interval = setInterval(() => {
    if (conversation) {
      console.log('Forcing subscription refresh')
      subscribeToMessages()
    }
  }, 10000) // Every 10 seconds
  
  return () => clearInterval(interval)
}, [conversation])
```

## Expected Flow

```
Admin Dashboard:
1. Admin types message
2. Click Send
3. Message appears immediately (optimistic)
4. POST /api/chat → Database insert
5. Realtime broadcast to all subscribers

Customer Chat:
1. WebSocket listening for changes
2. Receives INSERT event from database
3. New message appears instantly
4. No page refresh needed
```

## Contact Info

If still not working after all these steps:

1. Share console logs (both browser and server)
2. Share Subscription status
3. Share result of SQL queries above
4. Confirm replication is enabled with screenshot

---

**Most common fix: Enable database replication!** 🚀
