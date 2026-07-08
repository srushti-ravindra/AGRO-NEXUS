# ✅ TEST VERIFICATION CHECKLIST

## Before Testing - Start All Services

Run these commands in **4 separate terminals**:

### Terminal 1: Backend

```powershell
cd e:\PROJECTS\AGRO-VISION\AGRO-VISION\agrovision-backend
npm start
# Wait for: "✅ MongoDB Connected" and "🚀 Server running"
```

### Terminal 2: Frontend

```powershell
cd e:\PROJECTS\AGRO-VISION\AGRO-VISION\agrovision-frontend
npm run dev
# Wait for: "➜  Local:   http://localhost:5173/"
```

### Terminal 3: SAM Service

```powershell
cd e:\PROJECTS\AGRO-VISION\AGRO-VISION\agro-seg
python app.py
# Wait for: "Running on http://127.0.0.1:8002"
```

### Terminal 4: farm-3d

```powershell
cd e:\PROJECTS\AGRO-VISION\AGRO-VISION\farm-3d
npm start
# Wait for: "Compiled successfully!"
```

---

## Test Steps

### ✅ Step 1: Login

- [ ] Open: http://localhost:5173
- [ ] Click "Login"
- [ ] Enter credentials and login
- [ ] Verify you see "Logout" button (not "Login")

### ✅ Step 2: Navigate to Drone Analysis

- [ ] Click "Drone Analysis" in navbar
- [ ] URL should be: http://localhost:5173/drone-analysis
- [ ] See upload form with drag & drop area

### ✅ Step 3: Upload Image

- [ ] Choose a drone/farm image (JPG/PNG, max 15MB)
- [ ] Fill in metadata:
  ```
  Crop Type: Rice (or any crop)
  Area: 2.5
  Latitude: 28.6139
  Longitude: 77.2090
  ```
- [ ] Click "🚀 Analyze Field"
- [ ] Wait 10-30 seconds (SAM processing)

### ✅ Step 4: Verify Results Page

After analysis completes, check:

**A. Header Section:**

- [ ] "📊 Analysis Results" title visible
- [ ] **"🌾 View in 3D" button visible** ← KEY CHECK!
- [ ] Button is purple/blue gradient
- [ ] "🔄 Analyze Another Field" button visible
- [ ] Metadata badges show: Crop, Area, Location

**B. Images:**

- [ ] Can toggle between Original and Segmented image
- [ ] Segmented image has colored regions

**C. Segmentation Cards:**

- [ ] 6 cards with percentages:
  - 🌱 Healthy: XX%
  - 🌾 Mature: XX%
  - 🍂 Dry: XX%
  - 🏜️ Soil: XX%
  - 💧 Water: XX%
  - 🔲 Other: XX%

**D. AI Report:**

- [ ] Crop Health Score (0-100) visible
- [ ] Collapsible sections with recommendations

### ✅ Step 5: Test "View in 3D" Button

- [ ] Click the "🌾 View in 3D" button
- [ ] New browser tab opens
- [ ] URL format: `http://localhost:5000?reportId=XXXXX&token=YYYYY`
- [ ] Loading screen appears with progress text

### ✅ Step 6: Verify 3D Scene Loads

Wait 2-5 seconds, then check:

**A. Mode Badge (top center):**

- [ ] Shows: "🌾 Real Data Loaded - {CropType} Field"
- [ ] Badge is GREEN (not yellow "DEMO MODE")

**B. 3D Scene Elements:**

- [ ] Background is dark (space-like with fog)
- [ ] See grid of soil tiles (10x10 = 100 tiles)
- [ ] See plants (small tree-like 3D objects)
- [ ] Plants have different colors:
  - Green plants (healthy)
  - Yellow plants (stressed)
  - Red plants (critical)

**C. Plant Count Matches Segmentation:**

- [ ] If segmentation showed 45% healthy → see ~45 green plants
- [ ] If segmentation showed 20% dry → see ~20 yellow/red plants
- [ ] Total plant count roughly matches total vegetation %

**D. Hotspots (if dry% is high):**

- [ ] See 1-3 red/orange pulsing spheres
- [ ] Spheres float above stressed areas
- [ ] Spheres rotate and pulse

### ✅ Step 7: Test 3D Interaction

Try these controls:

- [ ] **Left-click + Drag** → Camera rotates smoothly
- [ ] **Mouse Wheel** → Zoom in/out works
- [ ] **Right-click + Drag** → Pan camera works
- [ ] **Click a Plant** → Popup card appears (bottom right)
- [ ] **Click a Tile** → Popup shows zone info
- [ ] Popup shows real data (not generic)

### ✅ Step 8: Browser Console Check

- [ ] Press F12 to open Developer Console
- [ ] Check "Console" tab
- [ ] Should see NO red errors
- [ ] Should see green success messages like:
  ```
  ✓ SceneData loaded: {gridSize: 10, hotspots: [...], ...}
  ✓ Generated 45 plants, 100 tiles, 2 hotspots
  ```

### ✅ Step 9: Network Tab Check (Optional)

- [ ] Press F12 → Network tab
- [ ] Refresh 3D page if needed
- [ ] Find request: `/api/drone/report/{reportId}/3d-data`
- [ ] Status should be: **200 OK** (green)
- [ ] Response Preview should show:
  ```json
  {
    "success": true,
    "reportId": "...",
    "scene3DData": {
      "gridSize": 10,
      "hotspots": [...],
      "plantHealthMap": [...],
      "tileMap": [...]
    }
  }
  ```

---

## ❌ Troubleshooting

### Issue: "View in 3D" button STILL doesn't appear

**Debug Steps:**

1. **Check browser console (F12)** on results page:

   ```javascript
   console.log(droneReport);
   // Should show: { reportId: "675...", report: {...}, metadata: {...} }
   ```

2. **Check backend terminal** for this line:

   ```
   ✅ Drone report saved to MongoDB: 675...
   ```

3. **Check the response** in Network tab:

   - Press F12 → Network tab
   - Find: `/api/drone/analyze-drone` request
   - Check Response → Should have `reportId` field

4. **If reportId is missing**, check backend code:
   ```javascript
   // In drone.controller.js line ~130
   res.status(200).json({
     success: true,
     reportId: droneReport._id,  // ← This line MUST exist
     segmentation: {...},
     ...
   });
   ```

### Issue: farm-3d shows "DEMO MODE" instead of "REAL DATA"

**Causes:**

- Backend not running (port 5000 for backend API)
- CORS error
- Network error

**Fix:**

1. Check backend terminal is running
2. Check browser console for errors:
   ```
   ❌ Failed to fetch 3D data: 401 Unauthorized
   ❌ CORS error: blocked by CORS policy
   ```
3. Verify CORS config in `agrovision-backend/index.js`:
   ```javascript
   origin: ["http://localhost:5173", "http://localhost:5000"];
   ```

### Issue: 3D scene is empty (no plants)

**Debug:**

1. Open browser console (F12) in farm-3d tab
2. Check:

   ```javascript
   console.log(sceneData);
   // Should show: { plantHealthMap: [45 items], tileMap: [100 items], ... }
   ```

3. If plantHealthMap is empty, check backend terminal:
   ```
   📊 Segmentation: healthy=45%, dry=20%, ...
   📊 Generated 45 plants, 100 tiles, 2 hotspots
   ```

---

## ✅ Success Criteria

Your integration is **WORKING** if ALL of these are true:

1. ✅ "View in 3D" button appears after drone analysis
2. ✅ Clicking button opens farm-3d in new tab
3. ✅ farm-3d shows "REAL DATA" badge (not "DEMO MODE")
4. ✅ Plant count matches segmentation percentages
5. ✅ Plant colors reflect health (green/yellow/red)
6. ✅ Clicking plants shows accurate info
7. ✅ No errors in browser console (F12)
8. ✅ Backend API returns 200 OK for `/3d-data` endpoint

---

## 🎯 Expected Results

### Segmentation Example:

```
Healthy: 45%
Mature: 25%
Dry: 20%
Soil: 8%
Water: 2%
```

### 3D Scene Should Show:

```
✓ ~45 GREEN plants (healthy)
✓ ~25 BRIGHT GREEN plants (mature)
✓ ~20 YELLOW/RED plants (stressed)
✓ 100 colored tiles (soil grid)
✓ 1-2 RED pulsing hotspots (stress areas)
✓ Badge: "🌾 Real Data Loaded - Rice Field"
```

---

## 📝 Quick Test Data

Use this for consistent testing:

```
Crop Type: Rice
Area: 2.5
Latitude: 28.6139
Longitude: 77.2090

Expected:
- Plants: 80-100 total
- Colors: Mix of green, yellow, red
- Hotspots: 1-3 markers
- Tiles: 100 (10x10 grid)
```

---

## 🚨 Critical Files to Check

If something breaks, check these files:

### Frontend:

- `agrovision-frontend/src/pages/DroneAnalysis.jsx` (line 106-115)
- `agrovision-frontend/src/components/drone/DroneResultCard.jsx` (line 60-75)

### Backend:

- `agrovision-backend/controllers/drone.controller.js` (line 130-146)
- `agrovision-backend/services/3d-transform.service.js`
- `agrovision-backend/index.js` (CORS config)

### farm-3d:

- `farm-3d/src/App.js` (line 548-604: URL loading)
- `farm-3d/src/App.js` (line 817-870: rendering)
- `farm-3d/src/api/droneAPI.js`

---

**After completing all tests, reply with:**

- Which step failed (if any)
- Error messages from console
- Screenshots if helpful

Good luck! 🚀
