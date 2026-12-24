-- Check if replication is enabled for chat tables

-- Method 1: Check publications
SELECT 
    schemaname,
    tablename,
    'Has publication' as status
FROM pg_publication_tables
WHERE schemaname = 'public' 
AND tablename IN ('chat_conversations', 'chat_messages');

-- Method 2: Check if tables exist
SELECT 
    table_name,
    table_type
FROM information_schema.tables
WHERE table_schema = 'public'
AND table_name IN ('chat_conversations', 'chat_messages');

-- Method 3: Check triggers (realtime uses triggers)
SELECT 
    trigger_name,
    event_object_table,
    action_statement
FROM information_schema.triggers
WHERE event_object_schema = 'public'
AND event_object_table IN ('chat_conversations', 'chat_messages')
AND trigger_name LIKE '%realtime%';

-- If the above returns no rows, replication is NOT enabled
-- You need to enable it in: Database > Replication in Supabase Dashboard
