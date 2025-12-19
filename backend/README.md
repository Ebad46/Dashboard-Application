# 🚀 Backend API Setup Guide

This is an **optional** Express.js backend API server that provides REST endpoints for your React Native app.

**Why use a backend?**
- ✅ Similar to Next.js API routes you're used to
- ✅ Easy to monitor API calls
- ✅ Can add authentication/authorization
- ✅ Better security (hide DB credentials)
- ✅ Can add caching, logging, etc.

---

## **Quick Start (5 minutes)**

### **Step 1: Install Dependencies**

```bash
cd backend
npm install
```

### **Step 2: Create .env File**

```bash
# Copy the example file
cp .env.example .env
```

Or create `backend/.env`:
```
SUPABASE_URL=https://nmhkkelxeswoucqcvnos.supabase.co
SUPABASE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
PORT=3000
```

### **Step 3: Start the Server**

```bash
npm start
```

You should see:
```
╔════════════════════════════════════════════════╗
║        🚀 Vape Dashboard API Server           ║
╠════════════════════════════════════════════════╣
║ ✅ Server running on http://localhost:3000    ║
╚════════════════════════════════════════════════╝
```

### **Step 4: Test the API**

Open in browser:
```
http://localhost:3000/api/health
```

Should show:
```json
{
  "status": "ok",
  "timestamp": "2025-12-11T23:30:00.000Z",
  "uptime": 12.345
}
```

---

## **Available API Endpoints**

### **1. Get All Data (Paginated)**
```bash
GET /api/monthly-trend?offset=0&pageSize=1000

Response:
{
  "data": [...],
  "total": 180000,
  "offset": 0,
  "pageSize": 1000,
  "hasMore": true
}
```

### **2. Get All Months**
```bash
GET /api/monthly-trend/months

Response:
{
  "months": ["FEBRUARY", "MARCH", "APRIL", ...]
}
```

### **3. Get All Stores**
```bash
GET /api/monthly-trend/stores

Response:
{
  "stores": ["Vape Time - Denver", "Vape Time - Austin", ...]
}
```

### **4. Get Data by Month**
```bash
GET /api/monthly-trend/by-month/FEBRUARY

Response:
{
  "data": [...],
  "month": "FEBRUARY"
}
```

### **5. Get Data by Store**
```bash
GET /api/monthly-trend/by-store/Vape%20Time%20-%20Denver

Response:
{
  "data": [...],
  "store": "Vape Time - Denver"
}
```

### **6. Get Data by Month AND Store**
```bash
GET /api/monthly-trend/by-month-and-store?month=FEBRUARY&store=Vape%20Time%20-%20Denver

Response:
{
  "data": [...],
  "month": "FEBRUARY",
  "store": "Vape Time - Denver"
}
```

### **7. Health Check**
```bash
GET /api/health

Response:
{
  "status": "ok",
  "timestamp": "2025-12-11T23:30:00.000Z",
  "uptime": 12.345
}
```

---

## **Testing API Endpoints**

### **Using cURL (Terminal)**

```bash
# Test health
curl http://localhost:3000/api/health

# Get all months
curl http://localhost:3000/api/monthly-trend/months

# Get February data
curl "http://localhost:3000/api/monthly-trend/by-month/FEBRUARY"

# Get store data
curl "http://localhost:3000/api/monthly-trend/by-store/Vape%20Time%20-%20Denver"
```

### **Using Postman (GUI)**

1. Download Postman from https://www.postman.com/
2. Create new request
3. Enter: `http://localhost:3000/api/monthly-trend/months`
4. Click Send
5. See response

### **Using Browser**

Just paste in address bar:
```
http://localhost:3000/api/monthly-trend/months
```

---

## **Update React Native App to Use Backend**

If you want to use this backend instead of direct Supabase:

1. Edit `app/config/supabase.ts`

2. Add new function:
```typescript
const API_BASE = 'http://localhost:3000/api'

export async function getAllMonthlyTrendViaAPI() {
  try {
    const response = await fetch(`${API_BASE}/monthly-trend`)
    const result = await response.json()
    
    if (!result.data) {
      return { data: null, error: { message: 'No data' } }
    }
    
    return { data: result.data, error: null }
  } catch (error) {
    return { data: null, error }
  }
}
```

3. Update `app/screens/DashboardScreen.tsx`:
```typescript
import { getAllMonthlyTrendViaAPI } from '../config/supabase'

// Then in fetchData():
const { data: fetchedData, error: fetchError } = await getAllMonthlyTrendViaAPI()
```

---

## **Monitor API Calls**

### **See Server Logs**

When you make API calls, the server logs them:

```
📡 [API] GET /api/monthly-trend/months
✅ Found 12 months
```

### **Check Network Requests**

In React Native app, open Expo DevTools to see network tab.

---

## **Troubleshooting**

### **Error: "Cannot find module 'express'"**
```bash
npm install
```

### **Error: "Port 3000 already in use"**

Use different port:
```bash
PORT=5000 npm start
```

Or kill the process:
```bash
# Mac/Linux
lsof -i :3000 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### **Error: "Cannot connect to Supabase"**

Check:
1. ✅ Internet connection
2. ✅ SUPABASE_URL in .env is correct
3. ✅ SUPABASE_KEY in .env is correct
4. ✅ Supabase project is active

### **API returns empty data**

Check:
1. ✅ Table "Bottom to Top" exists in Supabase
2. ✅ Table has data
3. ✅ RLS policies allow select for anon

---

## **Advanced Usage**

### **Auto-reload on Changes**

```bash
npm install -g nodemon
npm run dev
```

Now server restarts automatically when you edit files.

### **Add Authentication**

```typescript
// Example: Add API key validation
app.use((req, res, next) => {
  const apiKey = req.headers['x-api-key']
  if (apiKey !== process.env.API_KEY) {
    return res.status(401).json({ error: 'Unauthorized' })
  }
  next()
})
```

### **Add Request Logging**

```typescript
const morgan = require('morgan')
app.use(morgan('combined'))
```

### **Add Caching**

```typescript
const cache = {}

app.get('/api/monthly-trend/months', (req, res) => {
  if (cache.months) {
    return res.json(cache.months)
  }
  // ... fetch and cache
})
```

---

## **Deploy Backend**

### **To Heroku:**

1. Create Heroku account
2. `heroku create your-app-name`
3. Set environment: `heroku config:set SUPABASE_KEY=...`
4. `git push heroku main`
5. App runs at `https://your-app-name.herokuapp.com`

### **To AWS Lambda:**

Package as AWS Lambda function - Express works with `serverless-http`

### **To Railway/Render:**

1. Connect GitHub repo
2. Set environment variables
3. Deploy (auto-deploys on push)

---

## **Summary**

✅ **Optional** - You don't need this to run the app
✅ **Like Next.js** - Familiar REST API pattern
✅ **Easy to debug** - See all API calls
✅ **Deployable** - Can host on Heroku, AWS, etc.

**Start the backend:**
```bash
cd backend
npm install
npm start
```

**Then test:** http://localhost:3000/api/health

---

**Need help?** Check API_DEBUG_GUIDE.md for complete debugging instructions!
