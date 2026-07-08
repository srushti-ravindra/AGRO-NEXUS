# 🚀 SAM 3D Integration - Quick Start Guide

## Start All Services

### 1. Start Backend (Terminal 1)

```powershell
cd e:\PROJECTS\AGRO-VISION\AGRO-VISION\agrovision-backend
npm start
```

✅ Running on `http://localhost:3000`

### 2. Start SAM Service (Terminal 2)

```powershell
cd e:\PROJECTS\AGRO-VISION\AGRO-VISION\agro-seg
.\start_service.ps1
```

✅ Running on `http://localhost:8002`

### 3. Start Frontend (Terminal 3)

```powershell
cd e:\PROJECTS\AGRO-VISION\AGRO-VISION\agrovision-frontend
npm run dev
```

✅ Running on `http://localhost:5173`

### 4. Start farm-3d (Terminal 4)

```powershell
cd e:\PROJECTS\AGRO-VISION\AGRO-VISION\farm-3d
npm start
```

✅ Running on `http://localhost:5000`

---

## Usage Flow

### Step 1: Upload Drone Image

1. Navigate to `http://localhost:5173`
2. Login with your account
3. Go to "Drone Analysis" page
4. Upload a drone image (JPG/PNG, max 15MB)
5. Fill in metadata (optional):
   - Latitude & Longitude
   - Crop Type
   - Field Area
6. Click "🚀 Analyze Field"
7. Wait 10-30 seconds for SAM segmentation

### Step 2: View Results

- Segmented image appears with color overlay
- Summary cards show percentages:
  - 🌱 Healthy vegetation
  - 🌾 Mature crops
  - 🍂 Dry/stressed areas
  - 🏜️ Soil exposure
  - 💧 Water bodies
- AI report with recommendations

### Step 3: View in 3D

1. Click "🌾 View in 3D" button (purple gradient button)
2. New tab opens with farm-3d app
3. Loading screen appears while fetching data
4. 3D scene renders with:
   - 🟢 Green plants = Healthy
   - 🟡 Yellow plants = Stressed/Dry
   - 🔴 Red plants = Critical
   - 🔵 Blue tiles = High moisture
   - 🔴 Red spheres = Stress hotspots

### Step 4: Interact with 3D Scene

- **Rotate**: Left-click + drag
- **Zoom**: Scroll wheel
- **Pan**: Right-click + drag
- **Click plants**: View health details in sidebar
- **Click tiles**: View soil moisture/nutrients

---

## Test Without Real Data (Demo Mode)

Navigate directly to farm-3d without parameters:

```
http://localhost:5000
```

- Shows "⚡ DEMO MODE" badge
- Uses mock data for visualization
- Good for testing 3D interaction

---

## Troubleshooting

### "View in 3D" button missing

- Wait for AI report generation to complete
- Check browser console for errors
- Refresh the page

### farm-3d shows error screen

- Verify backend is running on port 3000
- Check JWT token is valid (try logging out/in)
- Verify reportId exists

### 3D scene empty

- Check browser console for errors
- Verify API response contains plantHealthMap and tileMap
- Try demo mode to test rendering

---

## API Endpoint

**Endpoint**: `GET /api/drone/report/:reportId/3d-data`

**Headers**:

```
Authorization: Bearer {your-jwt-token}
```

**Response**:

```json
{
  "success": true,
  "reportId": "...",
  "scene3DData": {
    "gridSize": 10,
    "hotspots": [...],
    "plantHealthMap": [...],
    "tileMap": [...],
    "metadata": {...}
  }
}
```

---

## Quick Test

1. **Login**: `http://localhost:5173/login`
2. **Upload**: Go to Drone Analysis
3. **Analyze**: Upload any farm image
4. **View 3D**: Click button when ready
5. **Interact**: Explore the 3D scene

---

## Files to Check

If something doesn't work, check these files:

### Backend

- `agrovision-backend/services/3d-transform.service.js`
- `agrovision-backend/controllers/drone.controller.js`
- `agrovision-backend/index.js` (CORS config)

### farm-3d

- `farm-3d/src/api/droneAPI.js`
- `farm-3d/src/App.js`
- `farm-3d/src/components/LoadingScreen.jsx`
- `farm-3d/src/components/ErrorScreen.jsx`

### Frontend

- `agrovision-frontend/src/components/drone/DroneResultCard.jsx`

---

## Success Indicators

✅ Backend responds to `/api/drone/report/:id/3d-data`  
✅ farm-3d shows loading screen when opening with params  
✅ 3D scene renders with colored plants  
✅ Mode indicator shows "🌾 Real Data Loaded"  
✅ Clicking plants shows health info

---

**Need Help?** Check `SAM_3D_INTEGRATION_COMPLETE.md` for full documentation.
