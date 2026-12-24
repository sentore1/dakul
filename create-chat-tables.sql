-- Create chat conversations table
CREATE TABLE IF NOT EXISTS chat_conversations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  customer_name VARCHAR(255),
  customer_email VARCHAR(255),
  customer_phone VARCHAR(50),
  status VARCHAR(50) DEFAULT 'active',
  unread_admin_count INTEGER DEFAULT 0,
  unread_customer_count INTEGER DEFAULT 0,
  last_message_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create chat messages table
CREATE TABLE IF NOT EXISTS chat_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  conversation_id UUID REFERENCES chat_conversations(id) ON DELETE CASCADE,
  sender_type VARCHAR(20) NOT NULL,
  sender_name VARCHAR(255),
  message TEXT NOT NULL,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_chat_messages_conversation ON chat_messages(conversation_id, created_at);
CREATE INDEX IF NOT EXISTS idx_chat_conversations_product ON chat_conversations(product_id);
CREATE INDEX IF NOT EXISTS idx_chat_conversations_status ON chat_conversations(status, last_message_at DESC);
CREATE INDEX IF NOT EXISTS idx_chat_messages_read ON chat_messages(read, sender_type);

-- Enable Row Level Security
ALTER TABLE chat_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;

-- Create policies for public access
CREATE POLICY "Anyone can create conversations" ON chat_conversations 
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can view conversations" ON chat_conversations 
  FOR SELECT USING (true);

CREATE POLICY "Anyone can update conversations" ON chat_conversations 
  FOR UPDATE USING (true);

CREATE POLICY "Anyone can create messages" ON chat_messages 
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can view messages" ON chat_messages 
  FOR SELECT USING (true);

CREATE POLICY "Anyone can update messages" ON chat_messages 
  FOR UPDATE USING (true);

-- Grant necessary permissions
GRANT ALL ON chat_conversations TO anon, authenticated, service_role;
GRANT ALL ON chat_messages TO anon, authenticated, service_role;
