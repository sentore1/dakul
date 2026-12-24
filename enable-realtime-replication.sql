-- Enable realtime replication for chat tables
-- Run this in Supabase SQL Editor

-- Add chat tables to the realtime publication
ALTER PUBLICATION supabase_realtime ADD TABLE chat_conversations;
ALTER PUBLICATION supabase_realtime ADD TABLE chat_messages;

-- Verify it worked - should return 2 rows
SELECT 
    schemaname,
    tablename,
    'Replication enabled' as status
FROM pg_publication_tables
WHERE schemaname = 'public' 
AND tablename IN ('chat_conversations', 'chat_messages');
