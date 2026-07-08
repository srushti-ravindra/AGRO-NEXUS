# 🚁 Drone Analysis Integration Guide

Complete integration between Node.js backend and Flask segmentation microservice.

---

## 📋 Architecture Overview

```
┌─────────────┐         ┌─────────────────┐         ┌──────────────┐
│   Frontend  │────────▶│  Node.js Backend│────────▶│ Flask Micro  │
│  (React)    │         │   (Port 3000)   │         │ (Port 8002)  │
└─────────────┘         └─────────────────┘         └──────────────┘
                                │                           │
                                │                           │
                                ▼                           ▼
                        ┌──────────────┐           ┌──────────┐
                        │   MongoDB    │           │   SAM    │
                        │  (Reports)   │           │  Model   │
                        └──────────────┘           └──────────┘
                                │
                                ▼
                        ┌──────────────┐
                        │    Gemini    │
                        │  1.5 Flash   │
                        └──────────────┘
```

---

## 🔥 Complete Flow

### Step 1: User Uploads Drone Image

Frontend sends multipart form-data to Node.js backend

### Step 2: Node.js → Flask Segmentation

Node.js forwards image to Flask microservice at `http://localhost:8002/segment-drone-image`

### Step 3: Flask Processes with SAM

Flask loads SAM model, segments image, classifies regions, returns:

- Segmentation percentages
- Base64 encoded segmented image
- Total masks count

### Step 4: Node.js Generates AI Report

Node.js uses **Gemini 1.5 Flash** to generate agricultural insights

### Step 5: Save to MongoDB

Node.js saves everything to `DroneReport` collection

### Step 6: Return to Frontend

Complete response with segmentation + AI report + metadata

---

## 🚀 Setup Instructions

### 1. Start Flask Microservice

```bash
cd agro-seg
pip install -r requirements.txt
python app.py
```

**Verify:** `http://localhost:8002/health`

### 2. Start Node.js Backend

```bash
cd agrovision-backend
npm install form-data  # If not already installed
npm run dev
```

**Verify:** `http://localhost:3000/health`

### 3. Environment Variables

**agrovision-backend/.env:**

```env
FLASK_SEGMENTATION_URL=http://localhost:8002
GEMINI_API_KEY=your_actual_gemini_key
```

**agro-seg/.env:**

```env
PORT=8002
GEMINI_API_KEY=your_actual_gemini_key
```

---

## 📡 API Endpoint

### POST `/api/drone/analyze-drone`

**Authentication:** Required (JWT Bearer token)

**Request:**

- Method: `POST`
- Content-Type: `multipart/form-data`
- Headers: `Authorization: Bearer <token>`

**Body Parameters:**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `image` | File | ✅ Yes | Drone image (JPG, PNG) |
| `lat` | Number | ❌ Optional | Latitude (-90 to 90) |
| `lon` | Number | ❌ Optional | Longitude (-180 to 180) |
| `cropType` | String | ❌ Optional | "Wheat", "Rice", "Corn", etc. |
| `area` | Number | ❌ Optional | Field area in hectares |

---

## 🧪 Testing with Postman

### 1. Get JWT Token

**POST** `http://localhost:3000/api/auth/login`

```json
{
  "email": "your@email.com",
  "password": "yourpassword"
}
```

**Copy the token** from response

### 2. Analyze Drone Image

**POST** `http://localhost:3000/api/drone/analyze-drone`

**Headers:**

```
Authorization: Bearer <your_jwt_token>
```

**Body (form-data):**

- `image`: Select your drone image file
- `lat`: 12.9716 (optional)
- `lon`: 77.5946 (optional)
- `cropType`: Wheat (optional)
- `area`: 2.5 (optional)

---

## 📤 Expected Response

```json
{
  "success": true,
  "reportId": "673f1234567890abcdef1234",
  "segmentation": {
    "summary": {
      "healthy": 42.3,
      "mature": 23.1,
      "dry": 8.5,
      "soil": 18.7,
      "water": 5.2,
      "other": 2.2
    },
    "total_masks": 187,
    "segmented_image_base64": "iVBORw0KGgoAAAANSUhEUg...",
    "output_path": "outputs/segmented_abc123.png"
  },
  "report": {
    "overview": "The farmland shows predominantly healthy crop coverage at 42.3%, with significant mature crop ready for harvest at 23.1%. Water management appears adequate with 5.2% water coverage.",
    "crop_health_score": 78,
    "crop_health_analysis": "The 42.3% healthy crop indicates good overall field condition. However, the 8.5% dry/stressed crop requires attention to prevent yield loss.",
    "harvest_readiness": "23.1% of the field shows mature crop ready for harvest. Recommend harvesting within the next 5-7 days to optimize yield quality.",
    "water_management": "5.2% water coverage is reasonable. The 8.5% dry crop suggests need for targeted irrigation in those specific zones.",
    "soil_health": "18.7% exposed soil is within acceptable range but could benefit from cover cropping to prevent erosion.",
    "stress_indicators": [
      "8.5% dry crop indicates localized water stress",
      "Patchy distribution suggests irrigation system inefficiency"
    ],
    "recommendations": [
      "Schedule harvest for 23.1% mature crop areas within 5-7 days",
      "Increase irrigation frequency in zones with 8.5% dry crop",
      "Implement zone-specific water management",
      "Consider soil moisture sensors for precision irrigation",
      "Plan cover cropping for 18.7% bare soil areas post-harvest"
    ],
    "priority_actions": [
      "Immediate: Schedule harvest equipment for mature crop zones",
      "Urgent: Increase irrigation in dry crop areas"
    ],
    "estimated_yield_impact": "Positive - With proper harvest timing and irrigation management, expect 85-90% of optimal yield potential"
  },
  "metadata": {
    "cropType": "Wheat",
    "location": {
      "lat": 12.9716,
      "lon": 77.5946
    },
    "area": 2.5,
    "analyzedAt": "2025-11-21T10:30:45.123Z"
  }
}
```

---

## 🔧 Code Implementation Details

### Node.js Controller (`controllers/drone.controller.js`)

**Key Functions:**

1. **`analyzeDrone(req, res)`**

   - Main endpoint handler
   - Validates image upload
   - Calls Flask microservice
   - Generates Gemini report
   - Saves to MongoDB
   - Returns comprehensive response

2. **`generateDroneReportWithGemini(segmentation, metadata)`**
   - Creates detailed prompt for Gemini
   - Uses existing Gemini service with retry logic
   - Parses JSON response
   - Returns structured report

### Flask Service Call

```javascript
const formData = new FormData();
formData.append("image", fs.createReadStream(req.file.path), {
  filename: req.file.originalname,
  contentType: req.file.mimetype,
});

const segmentResponse = await axios.post(
  `${FLASK_SEGMENTATION_URL}/segment-drone-image`,
  formData,
  {
    headers: { ...formData.getHeaders() },
    timeout: 60000, // 60 seconds
  }
);
```

### MongoDB Schema (`models/DroneReport.js`)

Stores:

- User ID
- Segmentation percentages
- AI-generated report
- Location & metadata
- Image references
- Timestamp

---

## 🐛 Troubleshooting

### Issue: "Segmentation service unavailable"

**Cause:** Flask microservice not running

**Solution:**

```bash
cd agro-seg
python app.py
```

Verify: `http://localhost:8002/health`

### Issue: "Gemini report generation failed"

**Cause:** Invalid or missing GEMINI_API_KEY

**Solution:** Check `.env` file has valid key

### Issue: "Cannot find module 'form-data'"

**Solution:**

```bash
npm install form-data
```

### Issue: Slow response time

**Cause:** SAM model loading (first request only)

**Expected:** First request: ~15 seconds, subsequent: ~3-5 seconds

### Issue: 413 Request Entity Too Large

**Solution:** Compress drone image or increase `MAX_CONTENT_LENGTH` in Flask

---

## 📊 Performance Metrics

| Operation                 | Time       | Notes             |
| ------------------------- | ---------- | ----------------- |
| Image upload to Node.js   | <1s        | Network dependent |
| Node.js → Flask forward   | <1s        | Local network     |
| SAM segmentation (first)  | 10-15s     | Model loading     |
| SAM segmentation (cached) | 3-5s       | GPU: <2s          |
| Gemini report generation  | 2-4s       | API dependent     |
| MongoDB save              | <100ms     | -                 |
| **Total (first request)** | **15-25s** | -                 |
| **Total (subsequent)**    | **5-10s**  | -                 |

---

## 🔐 Security Considerations

1. **JWT Authentication:** All requests require valid JWT token
2. **File Cleanup:** Uploaded files automatically deleted after processing
3. **File Validation:** Only image types accepted
4. **Size Limits:** Configure `MAX_CONTENT_LENGTH` appropriately
5. **CORS:** Restricted to specific origins

---

## 📝 Database Schema

**Collection:** `dronereports`

```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  cropType: String,
  location: { lat: Number, lon: Number },
  area: Number,
  segmentation: {
    healthy: Number,
    mature: Number,
    dry: Number,
    soil: Number,
    water: Number,
    other: Number
  },
  totalMasks: Number,
  report: {
    overview: String,
    crop_health_score: Number,
    crop_health_analysis: String,
    harvest_readiness: String,
    water_management: String,
    soil_health: String,
    stress_indicators: [String],
    recommendations: [String],
    priority_actions: [String],
    estimated_yield_impact: String
  },
  imageFilename: String,
  segmentedImagePath: String,
  createdAt: Date
}
```

---

## 🎯 Next Steps

1. ✅ **Backend Integration Complete**
2. 🔄 **Frontend Development:** Create drone analysis UI
3. 🔄 **History Feature:** GET `/api/drone/reports` endpoint
4. 🔄 **Export Feature:** PDF generation from reports
5. 🔄 **Comparison:** Compare multiple drone analyses over time

---

## 📞 Support

- Flask service logs: Check terminal running `python app.py`
- Node.js logs: Check terminal running `npm run dev`
- MongoDB: Use Compass or `mongosh` to inspect data

---

**Integration Status:** ✅ **COMPLETE & READY FOR TESTING**
