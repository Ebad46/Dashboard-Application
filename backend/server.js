/**
 * OPTIONAL: Express.js Backend API
 * 
 * If you want an API endpoint like Next.js API routes instead of direct Supabase calls
 * Use this file to create a backend server.
 * 
 * INSTALLATION:
 * ─────────────
 * npm install express cors dotenv @supabase/supabase-js
 * 
 * SETUP:
 * ──────
 * 1. Create a folder: mkdir backend
 * 2. Copy this file: backend/server.js
 * 3. Create backend/.env with your Supabase credentials
 * 4. Run: node server.js
 * 5. Server runs on http://localhost:3000
 */

const express = require('express')
const cors = require('cors')
require('dotenv').config()
const { createClient } = require('@supabase/supabase-js')

const app = express()
const PORT = process.env.PORT || 3000

// Enable CORS
app.use(cors())
app.use(express.json())

// Initialize Supabase
const supabase = createClient(
  process.env.SUPABASE_URL || 'https://nmhkkelxeswoucqcvnos.supabase.co',
  process.env.SUPABASE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5taGtrZWx4ZXN3b3VjcWN2bm9zIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk5MzY0NjksImV4cCI6MjA3NTUxMjQ2OX0.8J4X5xGCnNfttLHueT6OH7HV0WJeY2_jVMgKRH1zEdc'
)

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// API ROUTES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

/**
 * GET /api/monthly-trend
 * Get all monthly trend data with pagination
 */
app.get('/api/monthly-trend', async (req, res) => {
  try {
    console.log('📡 [API] GET /api/monthly-trend')
    
    const pageSize = parseInt(req.query.pageSize) || 1000
    const offset = parseInt(req.query.offset) || 0

    console.log(`📦 Fetching with offset=${offset}, pageSize=${pageSize}`)

    const { data, error, count } = await supabase
      .from('Bottom to Top')
      .select('*', { count: 'exact' })
      .range(offset, offset + pageSize - 1)

    if (error) {
      console.error('❌ Error:', error)
      return res.status(400).json({ 
        error: error.message,
        code: error.code
      })
    }

    console.log(`✅ Returned ${data.length} records`)

    res.json({
      data,
      total: count,
      offset,
      pageSize,
      hasMore: count > (offset + pageSize)
    })

  } catch (err) {
    console.error('💥 Server error:', err)
    res.status(500).json({ error: err.message })
  }
})

/**
 * GET /api/monthly-trend/months
 * Get unique months
 */
app.get('/api/monthly-trend/months', async (req, res) => {
  try {
    console.log('📡 [API] GET /api/monthly-trend/months')

    const { data, error } = await supabase
      .from('Bottom to Top')
      .select('Month')
      .limit(10000)

    if (error) {
      return res.status(400).json({ error: error.message })
    }

    const uniqueMonths = [...new Set(data?.map(d => d.Month).filter(Boolean))]
    console.log(`✅ Found ${uniqueMonths.length} months`)

    res.json({ months: uniqueMonths })

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

/**
 * GET /api/monthly-trend/stores
 * Get unique stores
 */
app.get('/api/monthly-trend/stores', async (req, res) => {
  try {
    console.log('📡 [API] GET /api/monthly-trend/stores')

    const { data, error } = await supabase
      .from('Bottom to Top')
      .select('Store Name')
      .limit(10000)

    if (error) {
      return res.status(400).json({ error: error.message })
    }

    const uniqueStores = [...new Set(data?.map(d => d['Store Name']).filter(Boolean))]
    console.log(`✅ Found ${uniqueStores.length} stores`)

    res.json({ stores: uniqueStores })

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

/**
 * GET /api/monthly-trend/by-month/:month
 * Get data for specific month
 */
app.get('/api/monthly-trend/by-month/:month', async (req, res) => {
  try {
    const { month } = req.params
    console.log(`📡 [API] GET /api/monthly-trend/by-month/${month}`)

    const { data, error } = await supabase
      .from('Bottom to Top')
      .select('*')
      .eq('Month', month)
      .limit(10000)

    if (error) {
      return res.status(400).json({ error: error.message })
    }

    console.log(`✅ Returned ${data.length} records for ${month}`)

    res.json({ data, month })

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

/**
 * GET /api/monthly-trend/by-store/:store
 * Get data for specific store
 */
app.get('/api/monthly-trend/by-store/:store', async (req, res) => {
  try {
    const { store } = req.params
    console.log(`📡 [API] GET /api/monthly-trend/by-store/${store}`)

    const { data, error } = await supabase
      .from('Bottom to Top')
      .select('*')
      .eq('Store Name', store)
      .limit(10000)

    if (error) {
      return res.status(400).json({ error: error.message })
    }

    console.log(`✅ Returned ${data.length} records for ${store}`)

    res.json({ data, store })

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

/**
 * GET /api/monthly-trend/by-month-and-store
 * Get data for specific month and store
 */
app.get('/api/monthly-trend/by-month-and-store', async (req, res) => {
  try {
    const { month, store } = req.query
    console.log(`📡 [API] GET /api/monthly-trend/by-month-and-store?month=${month}&store=${store}`)

    const { data, error } = await supabase
      .from('Bottom to Top')
      .select('*')
      .eq('Month', month)
      .eq('Store Name', store)

    if (error) {
      return res.status(400).json({ error: error.message })
    }

    console.log(`✅ Returned ${data.length} records`)

    res.json({ data, month, store })

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

/**
 * GET /api/health
 * Check if API is running
 */
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  })
})

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SERVER STARTUP
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

app.listen(PORT, () => {
  console.log('╔════════════════════════════════════════════════╗')
  console.log('║        🚀 Vape Dashboard API Server           ║')
  console.log('╠════════════════════════════════════════════════╣')
  console.log(`║ ✅ Server running on http://localhost:${PORT}    ║`)
  console.log('╚════════════════════════════════════════════════╝')
  console.log('')
  console.log('📍 Available Endpoints:')
  console.log('   GET /api/health')
  console.log('   GET /api/monthly-trend')
  console.log('   GET /api/monthly-trend/months')
  console.log('   GET /api/monthly-trend/stores')
  console.log('   GET /api/monthly-trend/by-month/:month')
  console.log('   GET /api/monthly-trend/by-store/:store')
  console.log('   GET /api/monthly-trend/by-month-and-store?month=X&store=Y')
  console.log('')
})

module.exports = app
