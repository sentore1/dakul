-- Fix permissions for chat tables
-- Run this in Supabase SQL Editor

-- Grant all privileges to service_role
GRANT ALL ON chat_conversations TO service_role;
GRANT ALL ON chat_messages TO service_role;

-- Also grant to anon and authenticated for client operations
GRANT SELECT, INSERT, UPDATE ON chat_conversations TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON chat_messages TO anon, authenticated;

-- Ensure RLS policies allow updates
DROP POLICY IF EXISTS "Admin can update conversations" ON chat_conversations;
DROP POLICY IF EXISTS "Admin can update messages" ON chat_messages;

CREATE POLICY "Anyone can update conversations" ON chat_conversations 
  FOR UPDATE USING (true);

CREATE POLICY "Anyone can update messages" ON chat_messages 
  FOR UPDATE USING (true);

-- Verify permissions
SELECT 
  grantee, 
  table_name, 
  privilege_type 
FROM information_schema.role_table_grants 
WHERE table_schema = 'public' 
  AND table_name IN ('chat_conversations', 'chat_messages')
ORDER BY table_name, grantee;
