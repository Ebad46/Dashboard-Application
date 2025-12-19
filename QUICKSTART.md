# 🚀 Quick Start Guide - Vape Time React Native Dashboard

## ⚡ STEP 1: Initial Setup (5 minutes)

### Install Node.js
If you don't have Node.js installed:
- Download from https://nodejs.org/ (v18 or higher)
- Verify installation:
  ```bash
  node --version
  npm --version
  ```

### Navigate to Project
```bash
cd vape-dashboard-rn
```

### Install Dependencies
```bash
npm install
```
This installs all required packages. Takes 2-5 minutes depending on internet speed.

---

## 🏃 STEP 2: Run on Your Device/Emulator

### Option A: Development Server (Easiest)
```bash
npm run dev
```

You'll see a QR code in the terminal. Then:
- **iOS**: Scan QR code with Camera app → Open in Expo Go app
- **Android**: Scan QR code with Expo Go app
- **Web**: Automatically opens browser

### Option B: Native Emulator (Requires Setup)

**Android Emulator:**
```bash
npm run android
```
Requires Android Studio with emulator installed.

**iOS Simulator:**
```bash
npm run ios
```
Requires Xcode installed (Mac only).

---

## 📱 STEP 3: View the App

The dashboard will load automatically and show:
1. Dashboard Overview with metrics
2. Month selector dropdown
3. Tab navigation (Overview, Comparison, Decline)
4. Real data from Supabase

**Data is being fetched LIVE** from your Supabase database!

---

## 🔨 STEP 4: Build for App Stores (Optional)

### Install EAS CLI
```bash
npm install -g eas-cli
```

### Build for Android APK (Google Play)
```bash
eas build --platform android
```

### Build for iOS (App Store)
```bash
eas build --platform ios
```

Follow prompts to create your account and configure builds.

---

## ✅ Verification Checklist

After running `npm run dev`, verify:

- [ ] Terminal shows "Expo DevTools is running"
- [ ] QR code is visible in terminal
- [ ] App loads in Expo Go or emulator
- [ ] Dashboard title appears
- [ ] Data loads from Supabase
- [ ] Month dropdown shows months
- [ ] Charts display properly
- [ ] Can switch between tabs
- [ ] Pull-to-refresh works

If any step fails, see **Troubleshooting** below.

---

## 🐛 Troubleshooting

### Issue: "npm command not found"
**Solution:** Install Node.js from nodejs.org

### Issue: "Port 8081 already in use"
**Solution:**
```bash
# Kill the process on port 8081
lsof -ti:8081 | xargs kill -9
# Or use different port
npm run dev -- --port 8082
```

### Issue: "No data loading"
**Solution:**
1. Check internet connection
2. Verify Supabase is accessible
3. Check "Bottom to Top" table exists in Supabase
4. Review browser console (F12) for errors

### Issue: "Module not found errors"
**Solution:**
```bash
rm -rf node_modules
npm install
npm run dev
```

### Issue: "EADDRINUSE" error
**Solution:**
```bash
npm run dev -- --clear
```

### Issue: QR code won't scan
**Solution:**
1. Make sure phone and computer are on same WiFi
2. Check camera permissions
3. Manually enter IP address shown in terminal

---

## 📦 Project Structure Explained

```
vape-dashboard-rn/
├── app/
│   ├── screens/          ← Main dashboard screen
│   ├── components/       ← UI components (Card, Text, Charts)
│   ├── config/          ← Configuration (Supabase, Theme)
│   └── utils/           ← Helper functions
├── App.tsx              ← Root component (entry point)
├── app.json             ← Expo configuration
├── package.json         ← Dependencies list
└── README.md            ← Full documentation
```

---

## 🎨 Customization Guide

### Change App Name
Edit `app.json`:
```json
{
  "expo": {
    "name": "Your App Name",
    "slug": "your-app-slug"
  }
}
```

### Change Colors
Edit `app/config/theme.ts`:
```typescript
export const colors = {
  primary: '#your-color',
  secondary: '#your-color',
  // ... more colors
}
```

### Connect Different Database
Edit `app/config/supabase.ts`:
```typescript
const supabaseUrl = 'your-url'
const supabaseAnonKey = 'your-key'
```

---

## 🚀 Advanced Usage

### Build Locally (No EAS Required)
```bash
# Android
eas build --local --platform android

# iOS (Mac only)
eas build --local --platform ios
```

### Create Signed APK for Google Play
```bash
eas build --platform android --release
```

### Test on Physical Device
1. Install Expo Go app (iOS App Store or Google Play)
2. Run: `npm run dev`
3. Scan QR code with Expo Go

### Debug in Browser
```bash
npm run web
# Opens browser devtools with F12
```

---

## 📊 Data Structure

The app fetches from this Supabase table:

| Column | Type | Example |
|--------|------|---------|
| Store Name | string | "Vape Time - Denver" |
| Month | string | "NOVEMBER" |
| Inside Sales NOV 25 | string | "$45,000" |
| Gallons NOV 25 | string | "1,234" |
| DIFFERENCE | string | "-5,000" |

The app automatically:
- Parses numbers from formatted strings
- Calculates trends and percentages
- Filters by month and store
- Displays in interactive charts

---

## 📞 Support

### Common Questions

**Q: Do I need to create native apps in Xcode/Android Studio?**
A: No! Expo handles everything. You only need npm and Node.js.

**Q: Can I use this on web?**
A: Yes! Run `npm run web` to test in browser.

**Q: How do I update the app after changes?**
A: Just save your files. The app hot-reloads automatically!

**Q: Can I build without EAS CLI?**
A: Yes, use local builds with `eas build --local`

**Q: What if Supabase is down?**
A: App shows error message. Data won't load until Supabase is back.

---

## 🎯 Next Steps

1. ✅ **Run the app** - `npm run dev`
2. 📱 **View on device** - Scan QR code
3. 🎨 **Customize** - Edit colors and text
4. 📊 **View data** - Check Supabase table
5. 🚀 **Build** - Use `eas build` for production

---

**That's it! Your React Native app is ready to use!** 🎉

For more details, see README.md
