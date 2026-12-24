# Live Chat Feature - Setup Guide

## Overview
A real-time live chat system has been implemented where customers can chat with the shop owner directly from product pages, and the admin can manage and reply to all chats from the dashboard.

## Features Implemented

### Customer Side (Product Page)
- **Floating Chat Button**: Appears on every product page (bottom right corner)
- **Unread Badge**: Shows number of unread messages from admin
- **Customer Info Form**: First-time users provide name, email, and optional phone
- **Real-time Messaging**: Instant message delivery using Supabase Realtime
- **Conversation History**: All messages are saved and can be accessed later
- **Auto-scroll**: Automatically scrolls to latest message

### Admin Side (Dashboard)
- **New "Live Chat" Tab**: Added to admin dashboard navigation
- **Conversations List**: Shows all conversations with product info and customer details
- **Unread Count**: Displays total unread messages across all conversations
- **Real-time Updates**: New messages appear instantly
- **Conversation Status**: Active, Closed, or Archived
- **Rich Interface**: View customer info, product details, and full chat history
- **Mark as Read**: Automatically marks messages as read when viewing

## Setup Instructions

### Step 1: Create Database Tables
Run the following SQL in your Supabase SQL Editor:

\`\`\`sql
-- Run this file to create the chat tables
-- File: create-chat-tables.sql
\`\`\`

Or execute the SQL file directly:
1. Go to Supabase Dashboard → SQL Editor
2. Click "New Query"
3. Copy and paste the contents of `create-chat-tables.sql`
4. Click "Run" to execute

### Step 2: Enable Supabase Realtime (Already Configured)
Supabase Realtime is already enabled in your project. The chat components use it automatically.

### Step 3: Verify Installation
1. Visit any product page (e.g., `/products/[product-id]`)
2. Look for the floating blue chat button in bottom right corner
3. Click it and provide your name and email
4. Send a test message
5. Go to Admin Dashboard (`/admin`)
6. Click on "Live Chat" tab
7. You should see your conversation and be able to reply

## File Structure

### New Files Created:
```
├── app/
│   └── api/
│       └── chat/
│           └── route.ts              # Chat API endpoints
├── components/
│   ├── ProductChat.tsx               # Customer-side chat widget
│   └── ChatPanel.tsx                 # Admin-side chat management panel
└── create-chat-tables.sql            # Database schema
```

### Modified Files:
```
├── app/
│   ├── products/[id]/page.tsx        # Added chat widget to product page
│   └── admin/page.tsx                # Added chat tab to admin dashboard
```

## Database Schema

### chat_conversations Table
- `id`: UUID (primary key)
- `product_id`: UUID (references products)
- `customer_name`: VARCHAR(255)
- `customer_email`: VARCHAR(255)
- `customer_phone`: VARCHAR(50)
- `status`: VARCHAR(50) - active, closed, archived
- `unread_admin_count`: INTEGER
- `unread_customer_count`: INTEGER
- `last_message_at`: TIMESTAMP
- `created_at`: TIMESTAMP
- `updated_at`: TIMESTAMP

### chat_messages Table
- `id`: UUID (primary key)
- `conversation_id`: UUID (references chat_conversations)
- `sender_type`: VARCHAR(20) - 'customer' or 'admin'
- `sender_name`: VARCHAR(255)
- `message`: TEXT
- `read`: BOOLEAN
- `created_at`: TIMESTAMP

## API Endpoints

### GET /api/chat
- **Query: `type=conversations`** - Get all conversations (admin)
- **Query: `type=conversation&productId={id}&customerEmail={email}`** - Find specific conversation
- **Query: `type=messages&conversationId={id}`** - Get all messages in a conversation

### POST /api/chat
- **Action: `create_conversation`** - Create new conversation
  ```json
  {
    "action": "create_conversation",
    "productId": "uuid",
    "customerName": "John Doe",
    "customerEmail": "john@example.com",
    "customerPhone": "+250123456789"
  }
  ```
- **Action: `send_message`** - Send a message
  ```json
  {
    "action": "send_message",
    "conversationId": "uuid",
    "message": "Hello!",
    "senderType": "customer",
    "senderName": "John Doe"
  }
  ```

### PATCH /api/chat
- **Action: `update_status`** - Update conversation status
  ```json
  {
    "action": "update_status",
    "conversationId": "uuid",
    "status": "closed"
  }
  ```
- **Action: `mark_read`** - Mark messages as read
  ```json
  {
    "action": "mark_read",
    "conversationId": "uuid",
    "senderType": "admin"
  }
  ```

## Real-time Features

The chat uses Supabase Realtime for instant message delivery:

### Customer Side
- Subscribes to new messages in their conversation
- Shows unread count badge on chat button
- Auto-marks messages as read when viewing chat

### Admin Side
- Subscribes to all conversation updates
- Subscribes to messages in selected conversation
- Shows total unread count across all conversations
- Auto-refreshes conversation list on updates

## Usage Guide

### For Customers:
1. Navigate to any product page
2. Click the blue chat button (bottom right)
3. Enter your name and email (first time only)
4. Type your message and click Send
5. Chat history is preserved - you can close and reopen anytime
6. Unread messages from admin show a red badge

### For Admin:
1. Go to Admin Dashboard (`/admin`)
2. Click "Live Chat" tab
3. See all conversations in the left sidebar
4. Click a conversation to view full chat history
5. Type reply and click Send
6. Use dropdown to change conversation status (Active/Closed/Archived)
7. Unread count shows how many unread messages total

## Customization Options

### Change Chat Button Position
Edit `components/ProductChat.tsx`, line ~185:
```tsx
className="fixed bottom-6 right-6 ..."
// Change bottom-6 and right-6 to adjust position
```

### Change Chat Button Color
Edit `components/ProductChat.tsx`, line ~185:
```tsx
className="... bg-blue-600 hover:bg-blue-700 ..."
// Replace blue-600 and blue-700 with your brand color
```

### Change Admin Reply Name
Edit `components/ChatPanel.tsx`, line ~159:
```tsx
senderName: 'Shop Owner'
// Change to your preferred name
```

### Auto-close Inactive Conversations
You can add a cron job to auto-close conversations older than X days. Add to Supabase SQL Editor:
```sql
-- Auto-close conversations after 7 days of inactivity
UPDATE chat_conversations
SET status = 'closed'
WHERE status = 'active'
AND last_message_at < NOW() - INTERVAL '7 days';
```

## Troubleshooting

### Chat button not appearing
1. Check browser console for errors
2. Verify product page has `productId` and `productName` props
3. Make sure `ProductChat` component is imported

### Messages not sending
1. Check if database tables exist: Run `SELECT * FROM chat_conversations;`
2. Verify Supabase URL and keys in `.env.local`
3. Check browser console and API responses

### Real-time not working
1. Ensure Supabase Realtime is enabled in your project
2. Check if PostgreSQL replication is enabled for the tables:
   - Go to Supabase Dashboard → Database → Replication
   - Enable replication for `chat_conversations` and `chat_messages`

### Admin not seeing conversations
1. Verify admin is logged in (`/admin` requires authentication)
2. Check if conversations exist: `SELECT * FROM chat_conversations;`
3. Verify API endpoint is accessible: Test `/api/chat` in browser

## Security Notes

- Row Level Security (RLS) is enabled on both tables
- Anyone can create conversations and send messages (required for anonymous customers)
- Admin can update conversation status and mark messages as read
- Consider adding rate limiting to prevent spam
- Customer email is stored but not validated (add validation if needed)

## Future Enhancements

Possible additions you can make:
- [ ] Email notifications when customer sends message
- [ ] File/image attachments in chat
- [ ] Typing indicators ("Admin is typing...")
- [ ] Chat rating system
- [ ] AI-powered auto-responses
- [ ] Chat transcripts download
- [ ] Multi-admin support with agent assignment
- [ ] Mobile push notifications
- [ ] Chat analytics (response time, satisfaction, etc.)

## Support

If you encounter issues:
1. Check the Supabase logs in Dashboard → Logs
2. Review browser console for client-side errors
3. Test API endpoints directly with curl or Postman
4. Verify database tables and RLS policies are correct

---

**Live Chat Feature Successfully Installed! 🎉**

Customers can now chat with you directly on product pages, and you can manage all conversations from your admin dashboard.
