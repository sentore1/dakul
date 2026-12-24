// test-supabase-connection.js
// Test basic Supabase connection

const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

console.log('🔍 Testing Supabase Connection\n')
console.log('Supabase URL:', supabaseUrl)
console.log('Anon Key:', supabaseKey ? `${supabaseKey.substring(0, 20)}...` : 'NOT FOUND')
console.log()

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase credentials in .env.local')
  console.log('\nMake sure your .env.local has:')
  console.log('NEXT_PUBLIC_SUPABASE_URL=your-url')
  console.log('NEXT_PUBLIC_SUPABASE_ANON_KEY=your-key')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)

async function testConnection() {
  try {
    console.log('1️⃣ Testing basic query...')
    
    // Try to list tables
    const { data, error } = await supabase
      .from('products')
      .select('id')
      .limit(1)
    
    if (error) {
      console.error('❌ Query failed:', error.message)
      console.error('Error details:', JSON.stringify(error, null, 2))
      
      if (error.message.includes('relation') || error.message.includes('does not exist')) {
        console.log('\n⚠️  The "products" table does not exist!')
        console.log('💡 Solution: Run complete-database-setup.sql in Supabase SQL Editor')
      } else if (error.message.includes('JWT') || error.message.includes('token')) {
        console.log('\n⚠️  Authentication issue!')
        console.log('💡 Solution: Check your SUPABASE_ANON_KEY in .env.local')
      } else if (error.message.includes('RLS') || error.message.includes('policy')) {
        console.log('\n⚠️  Row Level Security (RLS) is blocking access!')
        console.log('💡 Solution: Run the RLS policies from complete-database-setup.sql')
      }
      return false
    }
    
    console.log('✅ Connection successful!')
    console.log('✅ Products table exists!')
    
    if (data && data.length > 0) {
      console.log(`✅ Found at least ${data.length} product(s)`)
    } else {
      console.log('⚠️  Products table is empty')
      console.log('💡 Solution: Run insert-all-products.sql to add products')
    }
    
    return true
    
  } catch (err) {
    console.error('❌ Unexpected error:', err)
    return false
  }
}

async function checkProductsCount() {
  try {
    console.log('\n2️⃣ Counting products...')
    const { count, error } = await supabase
      .from('products')
      .select('*', { count: 'exact', head: true })
    
    if (error) {
      console.error('❌ Count failed:', error.message)
      return
    }
    
    console.log(`✅ Total products: ${count}`)
    
    if (count === 0) {
      console.log('\n📋 Next steps:')
      console.log('1. Open Supabase SQL Editor')
      console.log('2. Run complete-database-setup.sql (if not already done)')
      console.log('3. Run insert-all-products.sql')
    }
    
  } catch (err) {
    console.error('❌ Error:', err.message)
  }
}

async function main() {
  const connected = await testConnection()
  
  if (connected) {
    await checkProductsCount()
    
    console.log('\n✅ All checks passed!')
    console.log('\nIf your app still shows "No products found", check:')
    console.log('• Browser DevTools Console (F12) for errors')
    console.log('• Network tab to see the API response from /api/products')
    console.log('• Make sure the dev server is running (npm run dev)')
  } else {
    console.log('\n❌ Connection test failed. Fix the errors above and try again.')
  }
}

main()
