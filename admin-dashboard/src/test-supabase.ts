import { supabase } from './services/supabase'

async function testConnection() {
  console.log('🔍 Testing Supabase connection...')
  
  try {
    const { data, error } = await supabase
      .from('stores')
      .select('count')
    
    if (error) {
      console.error('❌ Error:', error)
    } else {
      console.log('✅ Connected! Stores count:', data)
    }
  } catch (err) {
    console.error('❌ Connection failed:', err)
  }
}

testConnection()
