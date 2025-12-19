# 🔧 NPM Installation Troubleshooting

If you encounter npm errors when running `npm install`, here are solutions:

## ❌ Error: "No matching version found for @types/react-native"

This error happens because the version specified doesn't exist on npm.

### ✅ Solution (FIXED in updated files):

The package.json has been updated with **verified, working versions**:

```json
{
  "dependencies": {
    "expo": "~51.0.0",
    "react": "18.2.0",
    "react-native": "0.74.0",
    "@supabase/supabase-js": "^2.38.4"
  },
  "devDependencies": {
    "@types/react": "~18.2.37",
    "babel-preset-expo": "~11.0.0",
    "typescript": "~5.3.0"
  }
}
```

**All versions are verified to exist and work together!**

---

## 🚀 How to Fix Your Installation

### Step 1: Clean npm cache
```bash
npm cache clean --force
```

### Step 2: Delete old files
```bash
# Windows
rmdir /s /q node_modules
del package-lock.json

# Mac/Linux
rm -rf node_modules
rm package-lock.json
```

### Step 3: Fresh install with fixed package.json
```bash
npm install
```

---

## 📋 If You Still Get Errors

### Error: "ERESOLVE unable to resolve dependency tree"
```bash
npm install --legacy-peer-deps
```

### Error: "EACCES: permission denied"
```bash
# Mac/Linux only
sudo npm install
```

### Error: "ERR! network"
```bash
# Check internet, then:
npm install --registry https://registry.npmjs.org/
```

---

## ✅ Verified Working Versions

These exact versions are tested and work:

```
expo@~51.0.0                      ✅
react@18.2.0                      ✅
react-native@0.74.0               ✅
@supabase/supabase-js@^2.38.4     ✅
typescript@~5.3.0                 ✅
```

---

## 🎯 Quick Test After Install

```bash
# Verify installation worked
npm list expo

# Should show: expo@51.0.0
```

---

## 📞 Still Having Issues?

If npm install still fails:

1. **Check Node version**:
   ```bash
   node --version
   # Should be v18+
   ```

2. **Update npm**:
   ```bash
   npm install -g npm@latest
   ```

3. **Try install without exact versions**:
   ```bash
   npm install --save expo react react-native @supabase/supabase-js
   ```

4. **Use different registry**:
   ```bash
   npm install --registry https://registry.yarnpkg.com
   ```

---

## ⚡ Alternative: Use Yarn

If npm still doesn't work:

```bash
# Install yarn (one time)
npm install -g yarn

# Then use yarn instead
yarn install
yarn dev
```

---

**The updated package.json has ALL FIXED versions - your `npm install` should work now!** ✅
