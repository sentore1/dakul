// test-products-fetch.js
// Quick test to check if products can be fetched from Supabase

const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)

async function testProductsFetch() {
  console.log('🔍 Testing products fetch...\n')
  
  console.log('Supabase URL:', process.env.NEXT_PUBLIC_SUPABASE_URL)
  console.log('Anon Key exists:', !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
  console.log()

  try {
    // Test 1: Count products
    console.log('📊 Test 1: Counting products...')
    const { count, error: countError } = await supabase
      .from('products')
      .select('*', { count: 'exact', head: true })
    
    if (countError) {
      console.error('❌ Error counting products:', countError.message)
      console.error('Full error:', countError)
      return
    }
    
    console.log(`✅ Total products in database: ${count}`)
    console.log()

    if (count === 0) {
      console.log('⚠️  No products found in database!')
      console.log('💡 You need to run insert-all-products.sql in Supabase SQL Editor')
      return
    }

    // Test 2: Fetch first 5 products
    console.log('📦 Test 2: Fetching first 5 products...')
    const { data: products, error: fetchError } = await supabase
      .from('products')
      .select('id, name, price, currency, category, image')
      .order('created_at', { ascending: false })
      .limit(5)
    
    if (fetchError) {
      console.error('❌ Error fetching products:', fetchError.message)
      return
    }
    
    console.log(`✅ Fetched ${products.length} products:`)
    products.forEach((p, i) => {
      console.log(`\n${i + 1}. ${p.name}`)
      console.log(`   Price: ${p.currency || 'RWF'} ${p.price}`)
      console.log(`   Category: ${p.category}`)
      console.log(`   Image: ${p.image}`)
    })
    console.log()

    // Test 3: Check categories
    console.log('📂 Test 3: Checking categories...')
    const { data: categoryData, error: catError } = await supabase
      .from('products')
      .select('category')
    
    if (catError) {
      console.error('❌ Error fetching categories:', catError.message)
      return
    }

    const categories = [...new Set(categoryData.map(p => p.category))]
    console.log(`✅ Found ${categories.length} unique categories:`)
    categories.forEach(cat => console.log(`   - ${cat}`))
    console.log()

    // Test 4: Check RLS policies
    console.log('🔒 Test 4: Checking RLS policies...')
    const { data: policies, error: policyError } = await supabase
      .rpc('exec_sql', { 
        sql: `SELECT policyname, cmd FROM pg_policies WHERE tablename = 'products'` 
      })
      .catch(() => ({ data: null, error: { message: 'Cannot check policies without admin access' } }))
    
    if (policyError || !policies) {
      console.log('⚠️  Cannot verify RLS policies (requires admin access)')
      console.log('💡 Make sure RLS policy "Products are viewable by everyone" exists')
    } else {
      console.log('✅ RLS policies found:', policies.length)
    }
    console.log()

    console.log('✅ All tests passed! Products should be visible in your app.')
    console.log('💡 If products still don\'t show, check:')
    console.log('   1. Browser console for errors (F12)')
    console.log('   2. Network tab to see API response')
    console.log('   3. Make sure app is running (npm run dev)')

  } catch (error) {
    console.error('❌ Unexpected error:', error)
  }
}

testProductsFetch()
