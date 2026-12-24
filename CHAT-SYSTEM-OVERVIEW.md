# Live Chat System - Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     CUSTOMER SIDE (Product Page)                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  Product Page (app/products/[id]/page.tsx)             │    │
│  │                                                         │    │
│  │  • Product details                                      │    │
│  │  • Add to cart button                                   │    │
│  │  • [ProductChat Component] ← New floating chat button   │    │
│  └────────────────────────────────────────────────────────┘    │
│                           │                                      │
│                           ▼                                      │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  ProductChat Component (components/ProductChat.tsx)     │    │
│  │                                                         │    │
│  │  1. Customer fills form (name, email, phone)           │    │
│  │  2. Creates conversation via API                        │    │
│  │  3. Sends messages in real-time                         │    │
│  │  4. Receives admin replies instantly                    │    │
│  │  5. Shows unread count badge                            │    │
│  └────────────────────────────────────────────────────────┘    │
│                           │                                      │
└───────────────────────────┼──────────────────────────────────────┘
                            │
                            │  HTTP + WebSocket
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│                      API LAYER (Next.js)                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  Chat API (app/api/chat/route.ts)                      │    │
│  │                                                         │    │
│  │  Endpoints:                                             │    │
│  │  • GET  /api/chat  → Fetch conversations/messages      │    │
│  │  • POST /api/chat  → Create conversation/send message  │    │
│  │  • PATCH /api/chat → Update status/mark as read        │    │
│  └────────────────────────────────────────────────────────┘    │
│                           │                                      │
└───────────────────────────┼──────────────────────────────────────┘
                            │
                            │  Supabase Client
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│                   DATABASE (Supabase/PostgreSQL)                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌─────────────────────────┐  ┌──────────────────────────┐     │
│  │  chat_conversations     │  │   chat_messages          │     │
│  ├─────────────────────────┤  ├──────────────────────────┤     │
│  │ • id (UUID)             │  │ • id (UUID)              │     │
│  │ • product_id (FK)       │  │ • conversation_id (FK)   │     │
│  │ • customer_name         │  │ • sender_type            │     │
│  │ • customer_email        │  │ • sender_name            │     │
│  │ • customer_phone        │  │ • message (TEXT)         │     │
│  │ • status                │  │ • read (BOOLEAN)         │     │
│  │ • unread_admin_count    │  │ • created_at             │     │
│  │ • unread_customer_count │  └──────────────────────────┘     │
│  │ • last_message_at       │              │                     │
│  │ • created_at            │              │ Real-time           │
│  └─────────────────────────┘              │ Replication         │
│              │                             ▼                     │
│              │  Real-time             WebSocket                 │
│              │  Replication          Subscriptions              │
│              ▼                             │                     │
└─────────────────────────────────────────────────────────────────┘
              │                             │
              │  Real-time Updates          │
              │                             │
              ▼                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                      ADMIN SIDE (Dashboard)                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  Admin Dashboard (app/admin/page.tsx)                  │    │
│  │                                                         │    │
│  │  Tabs:                                                  │    │
│  │  Products | Orders | [Live Chat] ← New | Analytics ... │    │
│  └────────────────────────────────────────────────────────┘    │
│                           │                                      │
│                           ▼                                      │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  ChatPanel Component (components/ChatPanel.tsx)        │    │
│  │                                                         │    │
│  │  Left Side:              Right Side:                    │    │
│  │  • Conversation list     • Full chat history           │    │
│  │  • Product thumbnails    • Customer info               │    │
│  │  • Customer names        • Message thread              │    │
│  │  • Unread counts         • Reply input                 │    │
│  │  • Status badges         • Status dropdown             │    │
│  │                                                         │    │
│  │  Features:                                              │    │
│  │  1. View all conversations                             │    │
│  │  2. Real-time message updates                          │    │
│  │  3. Reply to customers                                 │    │
│  │  4. Manage conversation status                         │    │
│  │  5. See total unread count                             │    │
│  └────────────────────────────────────────────────────────┘    │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow

### 1. Customer Initiates Chat

```
Customer clicks chat button
         ↓
Enters name, email, phone
         ↓
POST /api/chat (action: create_conversation)
         ↓
Creates record in chat_conversations table
         ↓
Returns conversation ID
         ↓
Customer sees chat window ready
```

### 2. Customer Sends Message

```
Customer types message
         ↓
POST /api/chat (action: send_message)
         ↓
Inserts into chat_messages table
         ↓
Updates conversation.last_message_at
         ↓
Increments unread_admin_count
         ↓
Supabase Realtime broadcasts to subscribers
         ↓
Admin sees message appear instantly
```

### 3. Admin Replies

```
Admin types reply in dashboard
         ↓
POST /api/chat (action: send_message, sender_type: admin)
         ↓
Inserts into chat_messages table
         ↓
Updates conversation.last_message_at
         ↓
Increments unread_customer_count
         ↓
Supabase Realtime broadcasts to subscribers
         ↓
Customer sees reply appear instantly
```

### 4. Mark as Read

```
User opens conversation
         ↓
PATCH /api/chat (action: mark_read)
         ↓
Updates messages: SET read = true
         ↓
Resets unread count for viewer
         ↓
Badge/count updates on UI
```

## Real-time Subscriptions

### Customer Side (ProductChat.tsx)

```javascript
supabase
  .channel(`chat:${conversationId}`)
  .on('postgres_changes', {
    event: 'INSERT',
    schema: 'public',
    table: 'chat_messages',
    filter: `conversation_id=eq.${conversationId}`
  }, (payload) => {
    // New message received
    addMessageToUI(payload.new)
    if (payload.new.sender_type === 'admin') {
      incrementUnreadCount()
    }
  })
  .subscribe()
```

### Admin Side (ChatPanel.tsx)

```javascript
// Subscribe to all conversations
supabase
  .channel('admin-conversations')
  .on('postgres_changes', {
    event: '*',
    schema: 'public',
    table: 'chat_conversations'
  }, () => {
    fetchConversations() // Refresh list
  })
  .subscribe()

// Subscribe to messages in selected conversation
supabase
  .channel(`admin-chat:${conversationId}`)
  .on('postgres_changes', {
    event: 'INSERT',
    schema: 'public',
    table: 'chat_messages',
    filter: `conversation_id=eq.${conversationId}`
  }, (payload) => {
    addMessageToUI(payload.new)
    markAsRead()
  })
  .subscribe()
```

## Security Model

### Row Level Security (RLS)

Both tables have RLS enabled with these policies:

```sql
-- chat_conversations
✓ Anyone can INSERT (create new conversations)
✓ Anyone can SELECT (view conversations)
✓ Anyone can UPDATE (for status changes)

-- chat_messages
✓ Anyone can INSERT (send messages)
✓ Anyone can SELECT (read messages)
✓ Anyone can UPDATE (for read status)
```

**Why "Anyone"?**
- Customers are anonymous (not authenticated users)
- Need to send messages without login
- RLS still enforces table-level permissions
- Consider adding rate limiting in production

### API Security

- Service role key used for admin operations
- Anonymous key used for customer operations
- All queries go through API routes (not direct from client)
- Input validation on all endpoints

## Performance Considerations

### Database Indexes

```sql
✓ idx_chat_messages_conversation (conversation_id, created_at)
  → Fast message fetching for conversations

✓ idx_chat_conversations_product (product_id)
  → Quick lookup of conversations by product

✓ idx_chat_conversations_status (status, last_message_at DESC)
  → Efficient filtering and sorting

✓ idx_chat_messages_read (read, sender_type)
  → Fast unread count queries
```

### Optimization Strategies

1. **Message Pagination**: Currently loads all messages
   - Consider pagination for conversations with 100+ messages
   
2. **Conversation Filtering**: Shows all conversations
   - Add filters: Active only, by product, by date
   
3. **Unread Counts**: Calculated on write
   - Already optimized with counter columns
   
4. **Real-time Channels**: One per conversation
   - Automatically cleaned up on unmount

## Component Structure

### ProductChat.tsx
```
ProductChat (Main Component)
├── State Management
│   ├── messages[]
│   ├── conversation
│   ├── customerInfo
│   └── unreadCount
├── Effects
│   ├── Load saved customer info
│   ├── Fetch existing conversation
│   ├── Subscribe to real-time
│   └── Auto-scroll
├── Functions
│   ├── createConversation()
│   ├── sendMessage()
│   ├── markAsRead()
│   └── subscribeToMessages()
└── UI
    ├── Floating Button
    ├── Customer Info Form
    ├── Message List
    └── Input + Send Button
```

### ChatPanel.tsx
```
ChatPanel (Main Component)
├── State Management
│   ├── conversations[]
│   ├── selectedConversation
│   ├── messages[]
│   └── loading states
├── Effects
│   ├── Fetch all conversations
│   ├── Subscribe to conversation updates
│   ├── Fetch messages for selected
│   └── Subscribe to message updates
├── Functions
│   ├── fetchConversations()
│   ├── sendMessage()
│   ├── updateConversationStatus()
│   └── markAsRead()
└── UI
    ├── Conversations List (Left)
    │   ├── Product thumbnails
    │   ├── Customer names
    │   ├── Unread badges
    │   └── Status indicators
    └── Chat Area (Right)
        ├── Customer info header
        ├── Message thread
        ├── Reply input
        └── Status dropdown
```

## Extension Points

### Easy to Add:

1. **Email Notifications**
   - Hook into POST /api/chat
   - Send email when new message
   
2. **File Uploads**
   - Add Supabase Storage
   - Upload to bucket
   - Store URL in message
   
3. **Typing Indicators**
   - Use Supabase Presence
   - Broadcast typing events
   
4. **Canned Responses**
   - Add quick reply buttons
   - Store templates in settings
   
5. **Chat Analytics**
   - Track response time
   - Count conversations
   - Measure satisfaction

### Requires Changes:

1. **Multi-admin Support**
   - Add admin_users table
   - Track who replied
   - Assign conversations
   
2. **Customer Authentication**
   - Integrate with auth system
   - Link conversations to users
   - Persistent identity
   
3. **Chat Routing**
   - Route by product category
   - Assign to specialists
   - Queue management

## Testing Strategy

### Unit Tests (Recommended)
```javascript
// Test conversation creation
// Test message sending
// Test read status updates
// Test unread count increments
```

### Integration Tests
```javascript
// Test full customer flow
// Test full admin flow
// Test real-time updates
// Test concurrent users
```

### Manual Testing Checklist
- [ ] Customer can start new chat
- [ ] Customer can send multiple messages
- [ ] Admin receives messages instantly
- [ ] Admin can reply
- [ ] Customer receives replies instantly
- [ ] Unread counts update correctly
- [ ] Conversation status changes work
- [ ] Multiple conversations work
- [ ] Page refresh preserves state
- [ ] Works on mobile devices

## Monitoring

### Key Metrics to Track

1. **Response Time**: How fast admin replies
2. **Conversation Volume**: Messages per day/week
3. **Active Conversations**: Currently open chats
4. **Customer Satisfaction**: Add rating system
5. **Database Performance**: Query times
6. **Real-time Connection**: WebSocket stability

### Supabase Dashboard

Monitor in real-time:
- Database → Usage → API requests
- Database → Usage → Realtime connections
- Database → Performance → Slow queries
- Logs → View real-time logs

---

This architecture provides a scalable, real-time chat system that can grow with your business!
