# 🐛 Debug Customer Real-Time Issue

## Problem
Customer side: Messages only appear after page refresh, not in real-time.
Admin side: Works fine (messages appear in real-time).

## What to Check

### 1. Open Customer Chat (Product Page)
1. Go to product page
2. Click "Chat Now"
3. Press **F12** to open console
4. Look for these logs:

**Expected logs:**
```
💬 Conversation loaded, setting up chat: [conversation-id]
📡 Setting up real-time subscription for conversation: [conversation-id]
🔌 Removing old subscription (if any)
📡 Subscription status: SUBSCRIBED  ← MUST SAY THIS!
✅ Real-time connection established successfully!
```

**Problem indicators:**
```
📡 Subscription status: CLOSED  ← BAD!
❌ Real-time connection CLOSED
```

### 2. When Admin Sends Message

**What you SHOULD see in customer console:**
```
📨 New message received via real-time: {...}
📨 Message data: {...}
✅ Adding new message to list: [message text]
💬 Chat is open, marking as read
```

**If you see NOTHING** = Subscription not receiving events

### 3. Check Connection Indicator

Look at the customer chat header (orange bar).

**Next to "Shop Owner":**
- 🟢 Green dot + "Live" = Connected ✅
- ⚫ Gray dot + "Offline" = Not connected ❌

---

## Possible Causes

### Cause 1: Subscription Status is "CLOSED"
**Why:** WebSocket not connecting
**Check:** Network tab → Filter WS → Should see `wss://...supabase.co/realtime...`
**Fix:** Restart dev server, clear browser cache

### Cause 2: Wrong Conversation ID
**Why:** Customer and admin subscribed to different conversations
**Check:** Compare conversation IDs in both consoles
**Fix:** Make sure both show the same ID

### Cause 3: Replication Disabled (again)
**Why:** Someone disabled it in Supabase
**Check:** Run the SQL verification query
**Fix:** Re-enable with: `ALTER PUBLICATION supabase_realtime ADD TABLE chat_messages;`

### Cause 4: Stale Closure (JavaScript issue)
**Why:** Subscription callback has old reference to variables
**Check:** See if messages ARE received but not displayed
**Fix:** Already added `isOpenRef` to prevent this

### Cause 5: Multiple Subscriptions Interfering
**Why:** Old subscriptions not cleaned up
**Check:** Console shows multiple "Setting up subscription" logs
**Fix:** Refresh page to clean up

---

## Step-by-Step Debug

### Step 1: Verify Replication Still Enabled

Run this SQL:
```sql
SELECT 
    schemaname,
    tablename
FROM pg_publication_tables
WHERE schemaname = 'public' 
AND tablename IN ('chat_conversations', 'chat_messages');
```

**Expected:** 2 rows
**If 0 rows:** Replication got disabled! Re-enable it.

### Step 2: Check WebSocket Connection

1. Customer chat open
2. F12 → **Network** tab
3. Filter: **WS**
4. Look for: `wss://lizjjvllkhznmirhloji.supabase.co/realtime/v1/websocket`
5. Status should be: **101 Switching Protocols**
6. Click on it → **Messages** tab → Should see heartbeat messages

**If no WebSocket:** Supabase client not connecting

### Step 3: Test With Standalone Tool

1. Open `test-realtime-detailed.html`
2. Enter your Supabase anon key
3. Enter the conversation ID (from customer console)
4. Click "Connect"
5. Send message from admin
6. **If it appears in test tool but NOT in customer chat** = Problem is in React component

### Step 4: Check Browser Console for Errors

Look for:
- JavaScript errors
- CORS errors  
- WebSocket errors
- Supabase errors

### Step 5: Compare Admin vs Customer

**Admin console logs:**
```
🔔 [Admin] Setting up real-time subscription for: [id]
📡 [Admin] Subscription status: SUBSCRIBED ✅
📨 [Admin] New message received via real-time! ✅
```

**Customer console logs:**
```
📡 Setting up real-time subscription for conversation: [id]
📡 Subscription status: ??? ← What does it say?
📨 New message received via real-time: ??? ← Do you see this?
```

---

## Quick Tests

### Test 1: Does WebSocket Connect?
```javascript
// Paste in customer console:
console.log('Supabase client:', typeof supabase)
console.log('Channel ref:', channelRef)
```

### Test 2: Manual Subscription
```javascript
// Paste in customer console (replace ID):
const { createClient } = window.supabase
const client = createClient('YOUR_URL', 'YOUR_KEY')
const ch = client
  .channel('test-channel')
  .on('postgres_changes', {
    event: 'INSERT',
    schema: 'public',
    table: 'chat_messages',
    filter: 'conversation_id=eq.YOUR_CONVERSATION_ID'
  }, (payload) => {
    console.log('MANUAL TEST: Message received!', payload)
  })
  .subscribe((status) => {
    console.log('MANUAL TEST: Status:', status)
  })
```

Send a message from admin. If you see "MANUAL TEST: Message received!" then the issue is in the React component logic.

---

## Common Fixes

### Fix 1: Restart Everything
```bash
# Stop dev server (Ctrl+C)
# Clear Next.js cache
Remove-Item -Recurse -Force .next
# Restart
npm run dev
```

### Fix 2: Clear Browser Data
1. Open DevTools (F12)
2. Right-click refresh button
3. Click "Empty Cache and Hard Reload"

### Fix 3: Different Browser
Test in a completely different browser (Chrome → Firefox) to rule out browser-specific issues.

### Fix 4: Check Supabase Logs
1. Go to Supabase Dashboard
2. Click "Logs" → "Realtime"
3. Look for errors or warnings

---

## Report Back

Please check and tell me:

1. **What does customer console show for "Subscription status:"?**
   - SUBSCRIBED?
   - CLOSED?
   - Something else?

2. **When admin sends message, do you see this in customer console?**
   - "📨 New message received via real-time"?
   - Nothing at all?

3. **What color is the connection indicator?**
   - Green dot + "Live"?
   - Gray dot + "Offline"?

4. **WebSocket in Network tab?**
   - Do you see `wss://...supabase.co/realtime...`?
   - What's its status?

**Once you tell me these 4 things, I can pinpoint the exact issue!** 🎯
