# 📐 Technical Architecture - Vape Dashboard RN

## System Overview

```
┌─────────────────────────────────────────┐
│     React Native App (Expo)              │
│  ┌─────────────────────────────────────┐ │
│  │   DashboardScreen                    │ │
│  │  ┌─────────────────────────────────┐ │ │
│  │  │   State Management              │ │ │
│  │  │  - Data, Month, Stores, Filters │ │ │
│  │  └─────────────────────────────────┘ │ │
│  │  ┌─────────────────────────────────┐ │ │
│  │  │   Components                    │ │ │
│  │  │  - Card, Text, Metrics, Charts  │ │ │
│  │  └─────────────────────────────────┘ │ │
│  └─────────────────────────────────────┘ │
│  ┌─────────────────────────────────────┐ │
│  │   Config & Services                 │ │
│  │  - Supabase Client                  │ │
│  │  - Theme Configuration              │ │
│  │  - Helper Functions                 │ │
│  └─────────────────────────────────────┘ │
└────────────┬────────────────────────────┘
             │
             │ HTTP/HTTPS
             ▼
    ┌──────────────────┐
    │   Supabase       │
    │   PostgreSQL DB  │
    │  (Cloud)         │
    └──────────────────┘
```

## Component Hierarchy

```
App.tsx (Root)
└── DashboardScreen
    ├── Header
    ├── ErrorCard (if error)
    ├── FilterCard
    │   └── FilterSelector
    ├── TabNavigation
    │   ├── Overview Tab
    │   │   ├── MetricCard (Sales)
    │   │   ├── MetricCard (Gallons)
    │   │   ├── MetricCard (Previous Sales)
    │   │   └── MetricCard (Previous Gallons)
    │   ├── Comparison Tab
    │   │   └── Card
    │   │       └── BarChart
    │   └── Decline Tab
    │       └── Card[] (Store Cards)
    └── Footer
```

## Data Flow

### 1. Initial Data Load

```
┌──────────────────────┐
│   App Mounts         │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  useEffect Hook      │
│  Calls fetchData()   │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────────────┐
│  getAllMonthlyTrend()        │
│  Paginated Query (1000/batch)│
└──────────┬───────────────────┘
           │
           ▼
┌──────────────────────────────┐
│  Supabase API Response       │
│  180K+ Transactions          │
└──────────┬───────────────────┘
           │
           ▼
┌──────────────────────────────┐
│  Process & Store in State    │
│  - Extract Months            │
│  - Extract Stores            │
│  - Set Loading = false       │
└──────────┬───────────────────┘
           │
           ▼
┌──────────────────────┐
│  Render Dashboard    │
└──────────────────────┘
```

### 2. User Interaction (Month Selection)

```
User Selects Month
       │
       ▼
setSelectedMonth(month)
       │
       ▼
filteredData useMemo dependency changes
       │
       ▼
Filter data by month & stores
       │
       ▼
chartData & metrics recalculate
       │
       ▼
Components re-render with new data
```

### 3. Pull-to-Refresh

```
User Pulls Down
       │
       ▼
onRefresh() called
       │
       ▼
setRefreshing(true)
       │
       ▼
fetchData() executes
       │
       ▼
Update state with fresh data
       │
       ▼
setRefreshing(false)
       │
       ▼
RefreshControl stops spinner
```

## State Management

```typescript
interface DashboardState {
  data: any[]                    // Raw data from Supabase
  loading: boolean               // Initial load state
  refreshing: boolean            // Pull-to-refresh state
  error: string | null           // Error message
  months: string[]               // Unique months
  stores: string[]               // Unique stores
  selectedMonth: string          // Selected month
  selectedStores: string[]        // Selected stores (array)
  activeTab: 'overview' | 'comparison' | 'decline'
}
```

## Computed Values (useMemo)

```typescript
filteredData = data.filter(
  month matches selectedMonth AND 
  store in selectedStores
)

overviewMetrics = {
  totalSales: sum of all sales in filtered data
  totalGallons: sum of all gallons
  salesChange: percent change vs previous
  gallonsChange: percent change vs previous
}

chartData = filteredData.map(item => ({
  label: store name
  value: current sales
  value2: previous sales
}))

declineAnalysis = stores with 3+ months decline
  sorted by total loss descending
```

## Supabase Queries

### getAllMonthlyTrend() - Main Query
```sql
SELECT * FROM "Bottom to Top"
LIMIT 1000 OFFSET 0
-- Paginated to handle 180K+ records
```

**Response Structure:**
```json
{
  "Store Name": "Vape Time - Denver",
  "Month": "NOVEMBER",
  "Inside Sales NOV 25 (Projected)": "45000",
  "Inside Sales NOV 24": "50000",
  "DIFFERENCE": "-5000",
  "% CHANGE": "-10%",
  "Gallons NOV 25 (Projected)": "1234",
  "Gallons NOV 24": "1567",
  ...
}
```

### Data Processing

```typescript
parseNumber() {
  Remove $ signs and % signs
  Handle parentheses as negative
  Extract numeric value
  Return as number
}

Example: "($5,000)" → -5000
Example: "$45,000.50" → 45000.5
Example: "1,234" → 1234
```

## Performance Optimization

### 1. Memoization
```typescript
useMemo(() => {
  // Recalculates only when dependencies change
  return complexCalculation()
}, [dependency1, dependency2])
```

Applied to:
- filteredData
- overviewMetrics
- chartData
- declineAnalysis

### 2. Pagination
- Fetches 1000 records per batch
- Continues until all data loaded
- Prevents memory overload
- Automatically concatenates results

### 3. Lazy Rendering
- Only visible components rendered
- ScrollView optimizes off-screen content
- Tab switching doesn't re-fetch data
- Charts rendered on-demand

### 4. Event Debouncing
- Month/store selection filtered efficiently
- No unnecessary re-renders
- State updates batched

## Error Handling

```typescript
try {
  await getAllMonthlyTrend()
} catch (error) {
  if (error instanceof Error) {
    setError(error.message)
  } else {
    setError('Unknown error')
  }
}

// Display error in Card with red border
// User can retry with pull-to-refresh
```

## Theme System

```typescript
colors = {
  primary: '#00d4ff',      // Cyan
  secondary: '#4caf50',    // Green
  accent: '#ff6b6b',       // Red
  background: '#0f1419',   // Dark
  surface: '#1a1f24',      // Slightly lighter
  text: '#ffffff',         // White
  textSecondary: '#b0b0b0' // Gray
}

spacing = {
  xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24, xxxl: 32
}

sizes = {
  xs: 12, sm: 14, md: 16, lg: 18, xl: 20, xxl: 24, xxxl: 32
}
```

Applied consistently across:
- Component padding
- Typography sizes
- Border radius
- Shadows and elevation

## Component API

### DashboardScreen
```typescript
Props: none
State: 
  - data, loading, error, months, stores, etc.
Methods:
  - fetchData(): Promise<void>
  - onRefresh(): void
Renders:
  - Header, Filters, Tabs, Content, Footer
```

### MetricCard
```typescript
interface MetricCardProps {
  title: string
  value: string | number
  icon?: string
  trend?: { value: number; isPositive: boolean }
  variant?: 'default' | 'primary' | 'success' | 'error'
}
```

### BarChart
```typescript
interface BarChartProps {
  data: Array<{ label: string; value: number; value2?: number }>
  title: string
  color?: string
  color2?: string
  maxValue?: number
}
```

### FilterSelector
```typescript
interface FilterSelectorProps {
  label: string
  options: string[]
  selectedValue?: string
  onSelect: (value: string) => void
}
```

## Styling Approach

### StyleSheet.create()
```typescript
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  // ... more styles
})
```

Benefits:
- Optimized performance
- Type-safe with TypeScript
- Consistent across platforms
- No runtime parsing

## Platform Support

| Platform | Status | Notes |
|----------|--------|-------|
| iOS 11+ | ✅ Full | Uses native components |
| Android 6+ | ✅ Full | Uses native components |
| Web | ✅ Full | Runs in browser |
| macOS | ⚠️ Limited | Untested |
| Windows | ⚠️ Limited | Untested |

## Deployment Strategy

### Development
```bash
npm run dev
# Expo DevTools
# Live reload on file save
```

### Testing
```bash
npm run ios    # iOS Simulator
npm run android # Android Emulator
npm run web    # Browser testing
```

### Production
```bash
eas build --platform android  # APK/AAB
eas build --platform ios      # IPA
```

## Security Considerations

1. **Supabase Keys**
   - Public anon key (safe for client)
   - Row-level security enforced on DB
   - No sensitive data in queries

2. **Data Transmission**
   - All requests over HTTPS
   - Supabase handles encryption
   - No localStorage of sensitive data

3. **Input Validation**
   - Month/store filtering sanitized
   - Number parsing safe
   - No SQL injection risk

## Scalability

### Current Capacity
- ✅ 180K+ transactions
- ✅ 100+ stores
- ✅ 12 months data
- ✅ Handles pagination

### Improvements for Future
- Implement data caching
- Add local database (SQLite)
- Implement infinite scroll
- Add search functionality
- Consider Redux for complex state

## Monitoring & Debugging

### Console Logs
```typescript
console.log(`✅ Successfully fetched ${data.length} records`)
console.error('Supabase error:', error)
```

### Error Tracking
```typescript
if (error) {
  setError(`Database error: ${error.message}`)
  console.error('Full error:', error)
}
```

### Performance Profiling
```bash
# In Expo DevTools
- Toggle DevTools
- Performance
- Check frame rate
```

---

**Version:** 1.0.0
**Architecture Pattern:** Component-based with hook-based state
**State Management:** React Hooks (useState, useEffect, useMemo)
**Data Fetching:** Supabase Client with pagination
**Styling:** React Native StyleSheet
**Type Safety:** TypeScript
