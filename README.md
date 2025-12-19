# Vape Time - React Native Dashboard

A fully functional React Native conversion of the Vape Time Monthly Trend Dashboard with Supabase integration.

## Features

✅ **Fully Working React Native App**
- Dark theme with modern UI
- Real-time data fetching from Supabase
- Interactive charts and metrics
- Store and month filtering
- Multi-tab dashboard interface
- Pull-to-refresh functionality
- Responsive design for all device sizes

## Project Structure

```
vape-dashboard-rn/
├── app/
│   ├── config/
│   │   ├── supabase.ts         # Supabase client & API functions
│   │   └── theme.ts            # Colors, spacing, typography
│   ├── screens/
│   │   └── DashboardScreen.tsx # Main dashboard screen
│   ├── components/
│   │   ├── Card.tsx            # Reusable card component
│   │   ├── Text.tsx            # Styled text wrapper
│   │   ├── MetricCard.tsx       # Metric display card
│   │   ├── FilterSelector.tsx   # Filter dropdown
│   │   └── BarChart.tsx         # Custom bar chart
│   ├── utils/
│   │   └── helpers.ts          # Data parsing & calculations
│   └── types/
│       └── index.ts            # TypeScript types
├── App.tsx                     # Root component
├── app.json                    # Expo configuration
├── package.json                # Dependencies
├── tsconfig.json               # TypeScript config
└── README.md
```

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Expo and React Native
- Supabase client
- React Native utilities
- TypeScript support

### 2. Start the Development Server

```bash
npm run dev
```

This starts the Expo development server. You'll see a QR code in the terminal.

### 3. Run on Device/Emulator

**For iOS:**
```bash
npm run ios
```
Requires Xcode and iOS simulator installed.

**For Android:**
```bash
npm run android
```
Requires Android Studio and emulator setup.

**For Web (testing):**
```bash
npm run web
```

## Available Scripts

```bash
npm run dev        # Start Expo development server
npm run ios        # Run on iOS simulator
npm run android    # Run on Android emulator
npm run web        # Run web version
npm run build      # Build for production
npm start          # Start development server
```

## How to Build the App

### Build for iOS

```bash
eas build --platform ios
```

### Build for Android

```bash
eas build --platform android
```

### For local builds:

```bash
# Install EAS CLI if not already installed
npm install -g eas-cli

# Configure your project
eas build:configure

# Build locally
eas build --local --platform android
# or
eas build --local --platform ios
```

## Features Included

### 1. Dashboard Overview
- Total sales metrics with trend indicators
- Total gallons consumption
- Previous period comparisons
- Month-to-month change percentages

### 2. Store Comparison
- Side-by-side comparison of sales and gallons
- Interactive bar charts
- Store performance filtering
- Current vs. previous period visualization

### 3. Decline Analysis
- Identifies stores with consistent decline
- Shows total loss over multiple months
- Severity assessment
- Historical decline tracking

### 4. Filtering & Navigation
- Month selector dropdown
- Real-time data filtering
- Tab-based navigation
- Pull-to-refresh functionality

## Data Structure

The app connects to Supabase with the following table structure:

```
Table: "Bottom to Top"
- Store Name (string)
- Month (string)
- Inside Sales NOV 25 (Projected) (string)
- Inside Sales NOV 24 (string)
- Gallons NOV 25 (Projected) (string)
- Gallons NOV 24 (string)
- DIFFERENCE (string)
- % CHANGE (string)
- [Additional columns as needed]
```

## Supabase Configuration

The app uses the following Supabase credentials:

```typescript
URL: https://nmhkkelxeswoucqcvnos.supabase.co
ANON_KEY: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

To change the database:
1. Edit `app/config/supabase.ts`
2. Replace `supabaseUrl` and `supabaseAnonKey`
3. Update table name if different
4. Restart the development server

## Theme Customization

Edit `app/config/theme.ts` to customize:
- Colors (primary, secondary, accent, etc.)
- Spacing values
- Border radius
- Font sizes
- Shadow effects

## API Functions

All database queries are in `app/config/supabase.ts`:

- `getAllMonthlyTrend()` - Fetch all data with pagination
- `getMonthlyTrendByMonth(month)` - Get data for specific month
- `getMonthlyTrendByStore(storeName)` - Get data for specific store
- `getMonthlyTrendByMonthAndStore(month, storeName)` - Filter by both
- `getUniqueMonths()` - Get all available months
- `getUniqueStores()` - Get all available stores

## Performance Notes

✅ **Data Handling:**
- Automatic pagination for large datasets (1000 rows per batch)
- Memoized calculations to prevent unnecessary re-renders
- Efficient filtering and sorting

✅ **UI Performance:**
- Native React Native components
- Optimized ScrollView with FlatList where applicable
- Lazy rendering of off-screen content
- Smooth animations and transitions

## Troubleshooting

### App won't start
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
npm run dev
```

### Supabase connection error
- Check internet connection
- Verify API keys in `app/config/supabase.ts`
- Ensure table name is correct ("Bottom to Top")
- Check Supabase project is active

### Build errors
```bash
# Clear Expo cache
expo start --clear

# Clear node modules
rm -rf node_modules
npm install
```

### Charts not displaying
- Ensure data is being fetched correctly
- Check browser console for errors
- Verify data format matches expected structure

## Dependencies

- **expo**: ^52.0.0 - React Native framework
- **react**: ^18.3.1 - React library
- **react-native**: ^0.76.1 - React Native
- **@supabase/supabase-js**: ^2.43.4 - Supabase client
- **react-native-gesture-handler**: ^2.17.0 - Gesture handling
- **react-native-reanimated**: ^3.8.0 - Animations
- **react-native-svg**: ^15.6.0 - SVG support

## Browser Compatibility

✅ Works on:
- iOS 11+
- Android 6+
- Web browsers (Chrome, Safari, Firefox, Edge)
- Tablets and large screens

## Notes for Deployment

1. **Generate app icons and splash screens**
   ```bash
   npx expo-cli generate assets
   ```

2. **Update app configuration in app.json**
   - Set correct package name
   - Configure bundle identifiers
   - Update app name and version

3. **Build for production**
   ```bash
   eas build --platform ios --release
   eas build --platform android --release
   ```

4. **Submit to stores**
   - iOS: Use Apple's TestFlight and App Store Connect
   - Android: Use Google Play Console

## Support & Documentation

- [Expo Documentation](https://docs.expo.dev)
- [React Native Docs](https://reactnative.dev)
- [Supabase Docs](https://supabase.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## License

Private - For Vape Time Business Use Only

## Contact

For questions or issues, please contact the development team.

---

**Version:** 1.0.0  
**Last Updated:** December 2025  
**Status:** ✅ Fully Working
