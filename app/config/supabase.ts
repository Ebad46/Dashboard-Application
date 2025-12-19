import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://nmhkkelxeswoucqcvnos.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5taGtrZWx4ZXN3b3VjcWN2bm9zIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk5MzY0NjksImV4cCI6MjA3NTUxMjQ2OX0.8J4X5xGCnNfttLHueT6OH7HV0WJeY2_jVMgKRH1zEdc'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Type definitions - Based on actual database schema
export type MonthlyTrendData = {
  'Store Name': string | null
  'Inside Sales 2025': number | null
  'Inside Sales 2024': number | null
  'DIFFERENCE': number | null
  '% CHANGE In Sales': string | null
  'Gallons NOV 2025': number | null
  'Gallons NOV 2024': number | null
  'DIFFERENCE_1': number | null
  '% CHANGE In Gallons': string | null
  'Month': string | null
}

// Function to fetch ALL data with pagination
export async function getAllMonthlyTrend() {
  let allData: any[] = []
  let start = 0
  const pageSize = 1000
  let batchCount = 0
  
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('📡 [API] Starting getAllMonthlyTrend request')
  console.log(`📍 Supabase URL: ${supabaseUrl}`)
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  
  while (true) {
    batchCount++
    console.log(`📦 [BATCH ${batchCount}] Fetching rows ${start}-${start + pageSize - 1}`)
    
    const { data, error } = await supabase
      .from('Bottom to Top')
      .select('*')
      .range(start, start + pageSize - 1)

    if (error) {
      console.error(`❌ [ERROR] Batch ${batchCount} failed:`)
      console.error(`   Code: ${error.code}`)
      console.error(`   Message: ${error.message}`)
      return { data: null, error }
    }

    if (!data || data.length === 0) {
      console.log(`✅ [BATCH ${batchCount}] No more data (end of table)`)
      break
    }

    console.log(`✅ [BATCH ${batchCount}] Received ${data.length} records`)
    console.log(`   Sample: Store="${data[0]['Store Name']}", Month="${data[0]['Month']}"`)
    
    allData = [...allData, ...data]
    
    if (data.length < pageSize) {
      console.log('✅ [END] Last batch completed')
      break
    }
    
    start += pageSize
  }

  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log(`🎉 [SUCCESS] Fetched total ${allData.length} records in ${batchCount} batches`)
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')

  return { data: allData, error: null }
}

// Function to fetch by month
export async function getMonthlyTrendByMonth(month: string) {
  const { data, error } = await supabase
    .from('Bottom to Top')
    .select('*')
    .eq('Month', month)
    .limit(10000)

  if (error) {
    console.error('Error fetching data by month:', error)
    return { data: null, error }
  }

  return { data, error: null }
}

// Function to fetch by store
export async function getMonthlyTrendByStore(storeName: string) {
  const { data, error } = await supabase
    .from('Bottom to Top')
    .select('*')
    .eq('Store Name', storeName)
    .limit(10000)

  if (error) {
    console.error('Error fetching data by store:', error)
    return { data: null, error }
  }

  return { data, error: null }
}

// Function to fetch by month AND store
export async function getMonthlyTrendByMonthAndStore(month: string, storeName: string) {
  const { data, error } = await supabase
    .from('Bottom to Top')
    .select('*')
    .eq('Month', month)
    .eq('Store Name', storeName)

  if (error) {
    console.error('Error fetching data by month and store:', error)
    return { data: null, error }
  }

  return { data, error: null }
}

// Function to get unique months
export async function getUniqueMonths() {
  const { data, error } = await supabase
    .from('Bottom to Top')
    .select('*')
    .limit(10000)

  if (error) {
    console.error('Error fetching months:', error)
    return { months: [], error }
  }

  const uniqueMonths = [...new Set(data?.map((d: any) => d['Month']).filter(Boolean))]
  return { months: uniqueMonths, error: null }
}

// Function to get unique stores
export async function getUniqueStores() {
  const { data, error } = await supabase
    .from('Bottom to Top')
    .select('*')
    .limit(10000)

  if (error) {
    console.error('Error fetching stores:', error)
    return { stores: [], error }
  }

  const uniqueStores = [...new Set(data?.map((d: any) => d['Store Name']).filter(Boolean))]
  return { stores: uniqueStores, error: null }
}
