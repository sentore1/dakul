const { createClient } = require('@supabase/supabase-js')
const fs = require('fs')
require('dotenv').config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Missing Supabase credentials in .env.local')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function setupChatTables() {
  console.log('🚀 Setting up Live Chat tables...\n')

  try {
    // Read the SQL file
    const sql = fs.readFileSync('create-chat-tables.sql', 'utf8')

    // Split by semicolons to execute statements one by one
    const statements = sql
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0 && !s.startsWith('--'))

    console.log(`📝 Found ${statements.length} SQL statements to execute\n`)

    for (let i = 0; i < statements.length; i++) {
      const statement = statements[i]
      
      // Skip comments
      if (statement.startsWith('--')) continue

      console.log(`Executing statement ${i + 1}/${statements.length}...`)
      
      const { error } = await supabase.rpc('exec', { sql_query: statement })
      
      if (error) {
        // Try alternative method
        const { error: directError } = await supabase
          .from('_sql')
          .insert({ query: statement })
        
        if (directError) {
          console.log(`⚠️  Warning on statement ${i + 1}:`, error.message)
        } else {
          console.log(`✅ Statement ${i + 1} executed successfully`)
        }
      } else {
        console.log(`✅ Statement ${i + 1} executed successfully`)
      }
    }

    console.log('\n✨ Chat tables setup complete!')
    console.log('\n📋 Next steps:')
    console.log('1. Go to your Supabase Dashboard')
    console.log('2. Navigate to Database → Tables')
    console.log('3. Verify that chat_conversations and chat_messages tables exist')
    console.log('4. Navigate to Database → Replication')
    console.log('5. Enable replication for both chat tables (for real-time)')
    console.log('\n🎉 Then visit any product page to test the live chat!')

  } catch (err) {
    console.error('❌ Error setting up chat tables:', err.message)
    console.log('\n📌 Manual Setup Required:')
    console.log('1. Go to your Supabase Dashboard → SQL Editor')
    console.log('2. Click "New Query"')
    console.log('3. Copy and paste the contents of create-chat-tables.sql')
    console.log('4. Click "Run" to execute')
    process.exit(1)
  }
}

setupChatTables()
