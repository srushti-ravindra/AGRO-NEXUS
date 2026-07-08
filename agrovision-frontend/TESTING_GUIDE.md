# 🧪 Drone Analysis - Testing Guide

## 🚀 Quick Start

### 1. Start Backend Services

#### Terminal 1: Flask Microservice

```powershell
cd agro-seg
python app.py
```

Expected output:

```
 * Running on http://127.0.0.1:8002
```

#### Terminal 2: Node.js Backend

```powershell
cd agrovision-backend
npm run dev
```

Expected output:

```
Server running on port 3000
MongoDB connected successfully
```

#### Terminal 3: React Frontend

```powershell
cd agrovision-frontend
npm run dev
```

Expected output:

```
VITE ready in XXX ms
Local:   http://localhost:5173/
```

### 2. Open Browser

Navigate to: `http://localhost:5173`

## 📋 Test Scenarios

### ✅ Test 1: Basic Upload & Analysis

**Steps:**

1. Login with existing account
2. Click **"Drone Analysis"** in navbar
3. Drag & drop a drone image (or click to upload)
4. Click **"🚀 Analyze Field"**
5. Wait 10-30 seconds

**Expected Results:**

- ✓ Image preview shows immediately
- ✓ Loading spinner appears
- ✓ "This may take 10-30 seconds" message displays
- ✓ After 10-30s, results appear:
  - Segmented image displays
  - 6 colored cards show percentages
  - Health score shows (0-100)
  - AI report sections appear
  - All collapsible sections work

---

### ✅ Test 2: File Validation

**Test 2a: Invalid File Type**

1. Try uploading a PDF or TXT file
2. **Expected**: Alert: "Please upload only JPG or PNG images"

**Test 2b: File Too Large**

1. Try uploading a file > 15MB
2. **Expected**: Alert: "File size must be less than 15MB"

**Test 2c: Valid File Types**

1. Upload `.jpg` → ✓ Works
2. Upload `.jpeg` → ✓ Works
3. Upload `.png` → ✓ Works

---

### ✅ Test 3: Optional Metadata

**Steps:**

1. Upload a valid image
2. Fill in optional fields:
   - Latitude: `12.9716`
   - Longitude: `77.5946`
   - Crop Type: Select "Wheat"
   - Area: `2.5`
3. Click **"🚀 Analyze Field"**

**Expected Results:**

- ✓ All metadata appears in results header:
  ```
  Crop: Wheat | Area: 2.5 ha | Location: 12.9716, 77.5946
  ```

---

### ✅ Test 4: Image Toggle

**Steps:**

1. After receiving results, locate the segmented image
2. Click **"Show Original"** button
3. Click **"Show Segmented"** button again

**Expected Results:**

- ✓ Button text toggles between "Show Original" and "Show Segmented"
- ✓ Image smoothly transitions (fade effect)
- ✓ Original image shows when clicked
- ✓ Segmented image shows when toggled back

---

### ✅ Test 5: Collapsible Sections

**Steps:**

1. After results appear, locate the AI Report section
2. Click on each section header:
   - 📋 Overview
   - 🌱 Crop Health Analysis
   - 🌾 Harvest Readiness
   - 💧 Water Management
   - 🏜️ Soil Health
   - ⚠️ Stress Indicators
   - 💡 Recommendations
   - 🚨 Priority Actions
   - 📈 Estimated Yield Impact

**Expected Results:**

- ✓ Arrow icon rotates 180° when expanded
- ✓ Content slides down smoothly
- ✓ Content hides when collapsed
- ✓ Multiple sections can be open simultaneously

---

### ✅ Test 6: Segmentation Cards

**Verify all 6 cards display:**

- 🌱 **Healthy** → Green background, green text
- 🌾 **Mature** → Yellow background, yellow text
- 🍂 **Dry** → Orange background, orange text
- 🏜️ **Soil** → Amber background, amber text
- 💧 **Water** → Blue background, blue text
- 🔲 **Other** → Gray background, gray text

**Expected:**

- ✓ All percentages add up to ~100%
- ✓ Each card shows correct icon
- ✓ Percentages formatted as "X.X%"

---

### ✅ Test 7: Health Score Visualization

**Steps:**

1. Locate "Overall Crop Health Score" section
2. Note the score value and progress bar

**Expected Results:**

- Score 80-100: Green color
- Score 60-79: Yellow color
- Score 40-59: Orange color
- Score 0-39: Red color
- Progress bar fills to correct percentage
- Smooth animation on load

---

### ✅ Test 8: Lists Rendering

**Stress Indicators:**

- ✓ Each item has ⚠️ red icon
- ✓ Red-50 background
- ✓ Properly formatted text

**Recommendations:**

- ✓ Each item has ✓ green checkmark
- ✓ Green-50 background
- ✓ Properly formatted text

**Priority Actions:**

- ✓ Numbered list (1., 2., 3.)
- ✓ Orange-50 background
- ✓ Orange left border (border-l-4)
- ✓ Properly formatted text

---

### ✅ Test 9: Reset Functionality

**Steps:**

1. After viewing results, click **"🔄 Analyze Another Field"**

**Expected Results:**

- ✓ Results disappear
- ✓ Form resets to initial state
- ✓ Image preview clears
- ✓ All metadata fields clear
- ✓ Upload area reappears

---

### ✅ Test 10: Error Handling

**Test 10a: Flask Service Down**

1. Stop Flask service (Ctrl+C in Terminal 1)
2. Try to analyze an image
3. **Expected**: Alert: "Flask segmentation service is unavailable..."

**Test 10b: Invalid Image**

1. Upload a corrupted image file
2. **Expected**: Error message from backend

**Test 10c: No Authentication**

1. Clear localStorage: `localStorage.removeItem("token")`
2. Try to access `/drone-analysis`
3. **Expected**: Redirect to `/login`

---

### ✅ Test 11: Drag & Drop

**Steps:**

1. Open file explorer
2. Drag an image file over the upload area
3. Drop the file

**Expected Results:**

- ✓ Upload area border turns green on drag enter
- ✓ Background changes to green-50
- ✓ Border returns to normal on drag leave
- ✓ Image uploads and previews on drop

---

### ✅ Test 12: Responsive Design

**Mobile (375px width):**

- ✓ Single column layout
- ✓ Segmentation cards: 2 columns
- ✓ Metadata fields: 1 column
- ✓ Buttons full width
- ✓ Image fits screen

**Tablet (768px width):**

- ✓ Segmentation cards: 3 columns
- ✓ Metadata fields: 2 columns
- ✓ Proper spacing

**Desktop (1440px width):**

- ✓ Segmentation cards: 6 columns (single row)
- ✓ Max width: 1152px
- ✓ Centered layout

---

### ✅ Test 13: Navigation

**Steps:**

1. From home page, click **"Drone Analysis"** in navbar
2. Verify URL changes to `/drone-analysis`
3. Click other navbar items
4. Return to Drone Analysis

**Expected Results:**

- ✓ Navbar highlight shows on active page
- ✓ All links work
- ✓ Protected route enforced (redirects if not logged in)

---

### ✅ Test 14: Loading States

**During Analysis (10-30s):**

- ✓ Button text: "Analyzing Field..."
- ✓ Spinning loader icon
- ✓ Button disabled
- ✓ Info box: "⏱️ This may take 10-30 seconds"
- ✓ Button pulses (scale animation)

---

### ✅ Test 15: Performance

**First Request:**

- Expected: 15-25 seconds (SAM model loading)
- Check Flask terminal for "Loading SAM model..." message

**Second Request:**

- Expected: 5-10 seconds (model cached)
- Faster processing time

---

## 🐛 Common Issues & Solutions

### Issue 1: "Flask service unavailable"

**Solution:**

```powershell
cd agro-seg
python app.py
```

Verify Flask is running on port 8002

### Issue 2: "401 Unauthorized"

**Solution:**

1. Login again: `/login`
2. Check token in localStorage:
   ```javascript
   console.log(localStorage.getItem("token"));
   ```

### Issue 3: Image not uploading

**Solution:**

- Check file size < 15MB
- Verify file type is JPG/PNG
- Check browser console for errors

### Issue 4: No results after 30s

**Solution:**

1. Check Flask terminal for errors
2. Verify GEMINI_API_KEY is set in Flask .env
3. Check Node.js terminal for connection errors

### Issue 5: Segmented image not displaying

**Solution:**

- Verify base64 string is present in response
- Check browser console for rendering errors
- Ensure `segmented_image_base64` field exists

---

## 📊 Sample Test Data

### Good Test Image Characteristics:

- Drone aerial view of crops
- Clear field boundaries
- Good lighting
- Resolution: 1920x1080 or higher
- Size: 2-10 MB

### Test Coordinates:

```
India (Bangalore):  lat: 12.9716, lon: 77.5946
India (Delhi):      lat: 28.7041, lon: 77.1025
USA (Iowa):         lat: 42.0308, lon: -93.6319
```

### Test Crop Types:

- Rice (paddy fields)
- Wheat (dry fields)
- Maize (corn fields)
- Cotton (white flowers)

---

## ✅ Pre-Production Checklist

- [ ] All 15 test scenarios pass
- [ ] No console errors
- [ ] No network errors (check Network tab)
- [ ] Responsive on 3 screen sizes
- [ ] All animations smooth (60fps)
- [ ] All collapsible sections work
- [ ] Image toggle works
- [ ] File validation works
- [ ] Error handling works
- [ ] Loading states display correctly
- [ ] Lists render properly
- [ ] Health score shows correct color
- [ ] Metadata displays when provided
- [ ] Reset button works
- [ ] Navbar integration works
- [ ] Protected route works

---

## 🎯 Success Criteria

**Frontend:**

- ✅ Page loads in < 2 seconds
- ✅ Drag & drop works smoothly
- ✅ Upload validates correctly
- ✅ Loading state shows for 10-30s
- ✅ Results display all data correctly
- ✅ Responsive on all devices
- ✅ No console errors

**Backend:**

- ✅ Flask service running on 8002
- ✅ Node.js service running on 3000
- ✅ MongoDB connected
- ✅ First analysis: 15-25s
- ✅ Subsequent: 5-10s
- ✅ Data saved to MongoDB

**Integration:**

- ✅ Frontend → Node.js → Flask → SAM → Gemini flow works
- ✅ All response fields match exactly
- ✅ No 502 errors (Flask unavailable)
- ✅ JWT authentication works
- ✅ File upload works correctly

---

## 📝 Test Log Template

```
Date: ___________
Tester: ___________

Test 1: Basic Upload ..................... [ PASS / FAIL ]
Test 2: File Validation .................. [ PASS / FAIL ]
Test 3: Optional Metadata ................ [ PASS / FAIL ]
Test 4: Image Toggle ..................... [ PASS / FAIL ]
Test 5: Collapsible Sections ............. [ PASS / FAIL ]
Test 6: Segmentation Cards ............... [ PASS / FAIL ]
Test 7: Health Score ..................... [ PASS / FAIL ]
Test 8: Lists Rendering .................. [ PASS / FAIL ]
Test 9: Reset Functionality .............. [ PASS / FAIL ]
Test 10: Error Handling .................. [ PASS / FAIL ]
Test 11: Drag & Drop ..................... [ PASS / FAIL ]
Test 12: Responsive Design ............... [ PASS / FAIL ]
Test 13: Navigation ...................... [ PASS / FAIL ]
Test 14: Loading States .................. [ PASS / FAIL ]
Test 15: Performance ..................... [ PASS / FAIL ]

Notes:
_____________________________________________
_____________________________________________

Overall Status: [ PASS / FAIL ]
```

---

**Testing Status**: ✅ All scenarios documented  
**Ready for**: Production deployment  
**Last Updated**: November 21, 2025
