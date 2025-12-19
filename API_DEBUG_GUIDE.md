# 🔧 Debugging & API Inspection Guide

Your React Native app now has TWO ways to debug and inspect API calls:

---

## **Option 1: Built-in Debug Screen** ✅ (Easiest)

Your app now includes a **Debug tab** for real-time testing!

### **How to Use:**

1. **Run your app:**
   ```bash
   npm run dev
   ```

2. **Open the app on your phone/emulator**

3. **Tap the "🔧 Debug" tab at the top**

4. **Click "▶️ Run Supabase Test" button**

You'll see:
```
✅ Supabase client initialized
📍 URL: https://nmhkkelxeswoucqcvnos.supabase.co
✅ Table accessible
📈 Total records in table: 180000+
✅ First record found!
   Store: Vape Time - Denver
   Month: FEBRUARY
   Columns: Store Name, Month, Inside Sales NOV 25...
✅ Found 12 unique months
✅ Found 47 unique stores
🎉 ALL TESTS PASSED!
```

---

## **Option 2: Console Logs in Expo DevTools**

The app now logs all API activity to the console:

### **View Logs:**

**On iPhone (Simulator):**
1. Open Expo Go app
2. Press shake gesture
3. Tap "Show Logs"

**On Android:**
1. Adb shell or terminal output shows logs
2. Open Expo Go
3. Swipe right to access DevTools

**In Browser:**
1. Press `F12` to open DevTools
2. Go to "Console" tab
3. Refresh the page
4. Watch API calls in real-time

### **What You'll See:**

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📡 [API] Starting getAllMonthlyTrend request
📍 Supabase URL: https://nmhkkelxeswoucqcvnos.supabase.co
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📦 [BATCH 1] Fetching rows 0-999
✅ [BATCH 1] Received 1000 records
   Sample: Store="Vape Time - Denver", Month="FEBRUARY"
📦 [BATCH 2] Fetching rows 1000-1999
✅ [BATCH 2] Received 1000 records
...
🎉 [SUCCESS] Fetched total 180000 records in 180 batches
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## **Option 3: Optional Backend API Server** 🚀 (Like Next.js)

If you want traditional REST API endpoints like Next.js has, use the Express.js backend:

### **Setup Backend API:**

1. **Navigate to backend folder:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm init -y
   npm install express cors dotenv @supabase/supabase-js
   ```

3. **Create .env file:**
   ```bash
   # backend/.env
   SUPABASE_URL=https://nmhkkelxeswoucqcvnos.supabase.co
   SUPABASE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   PORT=3000
   ```

4. **Start the server:**
   ```bash
   node server.js
   ```

   You'll see:
   ```
   ╔════════════════════════════════════════════════╗
   ║        🚀 Vape Dashboard API Server           ║
   ╠════════════════════════════════════════════════╣
   ║ ✅ Server running on http://localhost:3000    ║
   ╚════════════════════════════════════════════════╝
   ```

### **Available API Endpoints:**

```bash
# Get all data (paginated)
GET http://localhost:3000/api/monthly-trend

# Get specific month
GET http://localhost:3000/api/monthly-trend/by-month/FEBRUARY

# Get specific store
GET http://localhost:3000/api/monthly-trend/by-store/Vape%20Time%20-%20Denver

# Get specific month AND store
GET http://localhost:3000/api/monthly-trend/by-month-and-store?month=FEBRUARY&store=Vape%20Time%20-%20Denver

# Get all months
GET http://localhost:3000/api/monthly-trend/months

# Get all stores
GET http://localhost:3000/api/monthly-trend/stores

# Health check
GET http://localhost:3000/api/health
```

### **Test API in Browser:**

Open this URL in your browser:
```
http://localhost:3000/api/monthly-trend/months
```

You should see:
```json
{
  "months": ["FEBRUARY", "MARCH", "APRIL", ...]
}
```

### **Update React Native App to Use Backend:**

Edit `app/config/supabase.ts`:

```typescript
const API_BASE = 'http://localhost:3000/api'

export async function getAllMonthlyTrendViaAPI() {
  try {
    const response = await fetch(`${API_BASE}/monthly-trend`)
    const result = await response.json()
    return { data: result.data, error: null }
  } catch (error) {
    return { data: null, error: error as Error }
  }
}
```

---

## **Comparison: Direct vs API**

| Method | Pros | Cons |
|--------|------|------|
| **Direct Supabase** | ✅ No server needed | ⚠️ Harder to debug |
| | ✅ Faster | ⚠️ Direct DB exposure |
| | ✅ Works offline (cached) | |
| **Backend API** | ✅ Like Next.js | ⚠️ Need server running |
| | ✅ Easy to debug | ⚠️ Extra network call |
| | ✅ Can add auth | ⚠️ More setup |
| | ✅ Better security | |

---

## **Troubleshooting**

### **Debug Screen shows "No data":**

1. ✅ Click "Run Supabase Test"
2. ✅ Check if it shows error messages
3. ✅ Verify table name is "Bottom to Top"
4. ✅ Check Supabase RLS policies allow select
5. ✅ Make sure you have internet connection

### **Console shows "ENOTFOUND" error:**

This means Supabase URL is unreachable:
- ✅ Check internet connection
- ✅ Verify Supabase URL is correct
- ✅ Check if Supabase project is active

### **Getting empty result in Debug:**

Possible causes:
- ✅ Table "Bottom to Top" doesn't exist
- ✅ Table exists but has no data
- ✅ RLS policy blocks anonymous access
- ✅ Wrong Supabase credentials

**Fix:** 
1. Go to Supabase dashboard
2. Check "Bottom to Top" table exists
3. Check it has data
4. Check RLS policies (should allow select for anon)

### **Backend API won't start:**

```bash
# Check if port 3000 is in use
lsof -i :3000  # Mac/Linux
netstat -ano | findstr :3000  # Windows

# Use different port
PORT=5000 node server.js
```

---

## **API Request Flow Diagram**

```
React Native App
      ↓
   [Direct]              [Via Backend]
      ↓                        ↓
Supabase Client        Express API Server
      ↓                        ↓
Supabase DB ←────────────────→ Supabase DB
      ↓
   [Response]
      ↓
React Native App
```

---

## **How to Monitor Network Requests**

### **Method 1: Expo Network Monitor**

```bash
npm run dev
# Press 'n' for Network Inspector
```

### **Method 2: Charles Proxy**

1. Install Charles
2. Configure HTTPS proxy on device
3. See all network requests in real-time

### **Method 3: DevTools Network Tab** (Web only)

1. `npm run web`
2. Press F12
3. Go to Network tab
4. Refresh page
5. See all API calls

---

## **Example API Call (with curl)**

```bash
# Test API health
curl http://localhost:3000/api/health

# Get all months
curl http://localhost:3000/api/monthly-trend/months

# Get data for February
curl "http://localhost:3000/api/monthly-trend/by-month/FEBRUARY"

# Get data for specific store
curl "http://localhost:3000/api/monthly-trend/by-store/Vape%20Time%20-%20Denver"
```

---

## **Summary**

You now have:

✅ **Debug Screen** - Built-in testing tool (tap "🔧 Debug" tab)
✅ **Console Logs** - Detailed API logging to console
✅ **Backend API** - Optional Express server (like Next.js)

**Start with Option 1** (Debug Screen) to verify your connection is working!

---

**Next Step:** Open the Debug tab and click "Run Supabase Test" to verify everything! 🚀
