-- ============================================================================
-- Newsletter Subscribers Table
-- ============================================================================
-- This table stores email newsletter subscriptions
-- ============================================================================

-- Create Newsletter Subscribers Table
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  status VARCHAR(50) DEFAULT 'subscribed',
  source VARCHAR(100) DEFAULT 'footer',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Create Policies
DROP POLICY IF EXISTS "Anyone can subscribe" ON newsletter_subscribers;
DROP POLICY IF EXISTS "Admin can view subscribers" ON newsletter_subscribers;

CREATE POLICY "Anyone can subscribe" 
ON newsletter_subscribers FOR INSERT WITH CHECK (true);

CREATE POLICY "Admin can view subscribers" 
ON newsletter_subscribers FOR SELECT USING (true);

-- Create Index
CREATE INDEX IF NOT EXISTS idx_newsletter_email ON newsletter_subscribers(email);
CREATE INDEX IF NOT EXISTS idx_newsletter_created_at ON newsletter_subscribers(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_newsletter_status ON newsletter_subscribers(status);

-- Grant Permissions
GRANT SELECT ON newsletter_subscribers TO anon;
GRANT SELECT ON newsletter_subscribers TO authenticated;
GRANT INSERT ON newsletter_subscribers TO anon;
GRANT INSERT ON newsletter_subscribers TO authenticated;
GRANT ALL ON newsletter_subscribers TO service_role;

-- Success message
SELECT 'Newsletter subscribers table created successfully!' as message;
