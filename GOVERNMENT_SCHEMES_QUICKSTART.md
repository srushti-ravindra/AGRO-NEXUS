# Government Schemes Feature - Quick Start Guide 🚀

## What's New?

Your AgroVision platform now has an intelligent **Government Farmer Schemes Recommendation System** that helps farmers discover relevant government schemes based on their farm profile!

---

## 🎯 Key Features

✅ **Intelligent Matching** - Matches schemes based on crop type, land area, soil status  
✅ **Priority Scoring** - HIGH/MEDIUM/LOW priority badges for quick decisions  
✅ **Auto-Fill** - Uses data from previous drone/disease analysis  
✅ **Real-Time Web Scraping** - Fetches latest schemes from government websites  
✅ **Fallback Database** - 12 hardcoded schemes if scraping fails  
✅ **Segmentation Intelligence** - Recommends schemes based on land condition

---

## 🔧 Setup (5 minutes)

### Step 1: Install Dependencies

```powershell
# Navigate to backend
cd e:\PROJECTS\AGRO-VISION\AGRO-VISION\agrovision-backend

# Install packages (cheerio for web scraping)
npm install
```

### Step 2: Verify Package.json

Check that `package.json` includes:

```json
"cheerio": "^1.0.0-rc.12"
```

### Step 3: Start Services

```powershell
# Terminal 1 - Backend
cd agrovision-backend
npm run dev

# Terminal 2 - Frontend
cd agrovision-frontend
npm run dev
```

---

## 📋 How to Use

### Option 1: Basic Search (Manual Entry)

1. Login to AgroVision
2. Click **"Gov Schemes"** in the navigation bar
3. Fill the form:
   - **Crop Type:** e.g., "Rice", "Wheat", "Cotton"
   - **Land Area:** e.g., "2.5" (in hectares)
   - **State:** Select from dropdown
   - **Soil Status:** e.g., "Poor nutrients" or "Healthy"
4. Click **"Find Matching Schemes"**
5. View results with priority badges

### Option 2: Smart Search (Auto-Fill)

1. First, run a **Drone Analysis** or **Disease Detection**
2. Navigate to **"Gov Schemes"**
3. Notice fields are **auto-filled** from previous analysis
4. Review and submit
5. Get **context-aware recommendations**

---

## 🎨 Understanding Results

### Priority Badges

- 🔴 **HIGH** (Red) - Critical schemes you should apply for immediately
- 🟡 **MEDIUM** (Yellow) - Important schemes worth considering
- 🟢 **LOW** (Green) - General schemes for future reference

### Scheme Cards Display

- **Scheme Name** - Official government scheme name
- **Why Eligible** - Reasons why you match this scheme
- **Benefits** - What you'll receive
- **Required Documents** - What to prepare for application
- **Link** - Direct link to government portal

---

## 🧪 Testing Examples

### Test Case 1: Small Rice Farmer

```
Crop Type: Rice
Land Area: 1.5
State: Punjab
Soil Status: Low nitrogen
```

**Expected:** PM-KISAN, PMFBY, Soil Health Card (HIGH priority)

### Test Case 2: Large Cotton Farmer

```
Crop Type: Cotton
Land Area: 5
State: Gujarat
Soil Status: Dry land
```

**Expected:** PMFBY, PM Krishi Sinchai Yojana (HIGH priority)

### Test Case 3: Vegetable Grower

```
Crop Type: Vegetables
Land Area: 0.8
State: Maharashtra
Soil Status: Healthy
```

**Expected:** National Horticulture Mission, e-NAM (MEDIUM/HIGH)

---

## 🌐 Available Schemes

### Income Support

- **PM-KISAN** - ₹6000/year direct benefit

### Insurance

- **PMFBY** - Crop insurance against natural disasters

### Soil Health

- **Soil Health Card** - Free soil testing + fertilizer recommendations

### Irrigation

- **PMKSY** - Subsidy on drip/sprinkler irrigation

### Credit

- **Kisan Credit Card** - Easy loans at 4% interest

### Marketing

- **e-NAM** - Online trading platform for better prices

### Organic Farming

- **PKVY** - ₹50,000/hectare for organic farming

### And 5+ more schemes...

---

## 🔍 Smart Matching Logic

The system analyzes:

1. **Crop Type** - Matches schemes supporting your crop
2. **Land Area** - Checks size eligibility (small/large farmer)
3. **Soil Status** - Recommends soil health schemes if poor
4. **Segmentation Data** - Uses drone analysis:
   - High dry land % → Irrigation schemes
   - Low water body % → Water conservation
   - Healthy crops → Marketing schemes
   - Mature crops → Insurance schemes

---

## 🚨 Troubleshooting

### Issue: "No schemes found"

**Solution:** Check if backend is running on port 5000

### Issue: Form fields are empty

**Solution:** Run drone/disease analysis first for auto-fill, or enter manually

### Issue: "Failed to fetch schemes"

**Solution:**

1. Verify backend is running
2. Check network connection
3. Verify JWT token is valid

### Issue: Scraping timeout

**Solution:** System automatically falls back to hardcoded schemes

---

## 📊 API Endpoint

### POST `/api/farmer/get-scheme-recommendations`

**Authentication:** Required (JWT Bearer token)

**Request Body:**

```json
{
  "cropType": "Rice",
  "area": 2.5,
  "state": "Punjab",
  "soilStatus": "Poor nutrients",
  "segmentationSummary": {
    "healthy_crop": 45.2,
    "dry_land": 15.3
  }
}
```

**Response:**

```json
{
  "success": true,
  "recommendations": [...],
  "total_matches": 8,
  "farmer_profile_summary": {...}
}
```

---

## 🎯 Integration Points

### With Drone Analysis

- Auto-fills crop type from segmentation
- Uses land condition data (dry/water)
- Provides contextual recommendations

### With Disease Detection

- Auto-fills crop type
- Considers soil health status
- Recommends preventive schemes

### With AppContext

- Stores analysis data globally
- Enables auto-fill across pages
- Maintains state during navigation

---

## ✅ Verification Steps

1. **Backend Check:**

   ```powershell
   # Verify server is running
   curl http://localhost:5000/
   ```

2. **Frontend Check:**

   - Open http://localhost:5173
   - See "Gov Schemes" link in navbar

3. **Feature Check:**
   - Click "Gov Schemes"
   - Fill form
   - Click "Find Matching Schemes"
   - See results with priority badges

---

## 📝 Tips for Best Results

1. **Be Specific** - Provide crop type, area, and state for better matches
2. **Use Analysis Data** - Run drone/disease analysis first for auto-fill
3. **Check Priority** - Focus on HIGH priority schemes first
4. **Read Eligibility** - "Why Eligible" section explains your match
5. **Keep Documents Ready** - Check "Required Documents" before applying

---

## 🔒 Security Notes

- All endpoints are JWT-protected
- Input sanitization prevents injection
- Timeouts prevent scraping abuse
- Graceful fallback ensures availability

---

## 📞 Support

If you encounter issues:

1. Check console logs (F12 in browser)
2. Verify backend terminal for errors
3. Check GOVERNMENT_SCHEMES_FEATURE.md for detailed docs
4. Review BACKEND_ROUTES_REFERENCE.md

---

## 🎉 You're Ready!

The Government Schemes feature is now live and ready to help farmers discover relevant government benefits. Start by running an analysis or manually entering farm details!

**Happy Farming! 🌾**

---

**Feature Version:** 1.0.0  
**Last Updated:** 2025  
**Status:** ✅ Production Ready
