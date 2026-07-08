# AgroVision Unified Analysis API - Setup & Testing Guide

## Installation Steps

### 1. Install Required Dependencies

```bash
cd agrovision-backend
npm install @google/generative-ai axios
```

### 2. Configure Environment Variables

Add to your `.env` file:

```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

### 3. Start the Server

```bash
npm run dev
```

---

## API Documentation

### Endpoint: Unified Analysis

**POST** `/api/analysis/analyze`

**Authentication:** Required (Bearer token)

**Content-Type:** `multipart/form-data`

### Request Parameters

| Field        | Type   | Required | Description                        | Example        |
| ------------ | ------ | -------- | ---------------------------------- | -------------- |
| `image`      | File   | Yes      | Leaf image file                    | (binary file)  |
| `mode`       | String | Yes      | Analysis mode: "model" or "gemini" | "gemini"       |
| `cropType`   | String | Yes      | Type of crop                       | "Tomato"       |
| `lat`        | Number | Yes      | Latitude (-90 to 90)               | 12.9716        |
| `lon`        | Number | Yes      | Longitude (-180 to 180)            | 77.5946        |
| `nitrogen`   | Number | Yes      | Nitrogen level (ppm)               | 15             |
| `phosphorus` | Number | Yes      | Phosphorus level (ppm)             | 10             |
| `potassium`  | Number | Yes      | Potassium level (ppm)              | 25             |
| `sulphur`    | Number | No       | Sulphur level (ppm)                | 8              |
| `zn`         | Number | No       | Zinc level (ppm)                   | 2              |
| `fe`         | Number | No       | Iron level (ppm)                   | 5              |
| `ph`         | Number | Yes      | Soil pH (0-14)                     | 6.5            |
| `area`       | Number | Yes      | Field area in hectares             | 0.5            |
| `extraNotes` | String | No       | Additional notes                   | "First season" |

---

## Postman Collection

### Import this JSON into Postman:

```json
{
  "info": {
    "name": "AgroVision Unified Analysis",
    "description": "Complete farm analysis with AI-powered insights",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Unified Analysis - Model Mode",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Authorization",
            "value": "Bearer {{auth_token}}",
            "type": "text"
          }
        ],
        "body": {
          "mode": "formdata",
          "formdata": [
            {
              "key": "image",
              "type": "file",
              "src": "/path/to/your/leaf-image.jpg",
              "description": "Replace with actual leaf image path"
            },
            {
              "key": "mode",
              "value": "model",
              "type": "text"
            },
            {
              "key": "cropType",
              "value": "Tomato",
              "type": "text"
            },
            {
              "key": "lat",
              "value": "12.9716",
              "type": "text"
            },
            {
              "key": "lon",
              "value": "77.5946",
              "type": "text"
            },
            {
              "key": "nitrogen",
              "value": "15",
              "type": "text"
            },
            {
              "key": "phosphorus",
              "value": "10",
              "type": "text"
            },
            {
              "key": "potassium",
              "value": "25",
              "type": "text"
            },
            {
              "key": "sulphur",
              "value": "8",
              "type": "text"
            },
            {
              "key": "zn",
              "value": "2",
              "type": "text"
            },
            {
              "key": "fe",
              "value": "5",
              "type": "text"
            },
            {
              "key": "ph",
              "value": "6.5",
              "type": "text"
            },
            {
              "key": "area",
              "value": "0.5",
              "type": "text"
            },
            {
              "key": "extraNotes",
              "value": "First season planting",
              "type": "text"
            }
          ]
        },
        "url": {
          "raw": "http://localhost:5000/api/analysis/analyze",
          "protocol": "http",
          "host": ["localhost"],
          "port": "5000",
          "path": ["api", "analysis", "analyze"]
        },
        "description": "Complete farm analysis using TensorFlow model for leaf analysis"
      }
    },
    {
      "name": "Unified Analysis - Gemini Mode",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Authorization",
            "value": "Bearer {{auth_token}}",
            "type": "text"
          }
        ],
        "body": {
          "mode": "formdata",
          "formdata": [
            {
              "key": "image",
              "type": "file",
              "src": "/path/to/your/leaf-image.jpg"
            },
            {
              "key": "mode",
              "value": "gemini",
              "type": "text"
            },
            {
              "key": "cropType",
              "value": "Wheat",
              "type": "text"
            },
            {
              "key": "lat",
              "value": "28.7041",
              "type": "text"
            },
            {
              "key": "lon",
              "value": "77.1025",
              "type": "text"
            },
            {
              "key": "nitrogen",
              "value": "20",
              "type": "text"
            },
            {
              "key": "phosphorus",
              "value": "15",
              "type": "text"
            },
            {
              "key": "potassium",
              "value": "30",
              "type": "text"
            },
            {
              "key": "ph",
              "value": "7.0",
              "type": "text"
            },
            {
              "key": "area",
              "value": "1.0",
              "type": "text"
            }
          ]
        },
        "url": {
          "raw": "http://localhost:5000/api/analysis/analyze",
          "protocol": "http",
          "host": ["localhost"],
          "port": "5000",
          "path": ["api", "analysis", "analyze"]
        },
        "description": "Complete farm analysis using Gemini AI for all analysis tasks"
      }
    }
  ],
  "variable": [
    {
      "key": "auth_token",
      "value": "your_jwt_token_here"
    }
  ]
}
```

---

## Expected Response Structure

```json
{
  "message": "Analysis completed successfully",
  "leafAnalysis": {
    "diagnosis": "Early Blight (Alternaria solani)",
    "confidence": 0.87,
    "severity": "Moderate",
    "infectedAreaPercent": 35,
    "explanation": "- Brown spots with concentric rings on older leaves\n- Yellowing around infected areas\n- Progressive leaf death from bottom up",
    "chemicalTreatment": "- Apply Mancozeb 75% WP @ 2.5g/L\n- Chlorothalonil 500ml/acre\n- Spray every 7-10 days",
    "organicTreatment": "- Neem oil spray @ 5ml/L\n- Copper fungicide\n- Remove infected leaves"
  },
  "fertilizerRecommendation": {
    "reasoning": "Based on current NPK levels and tomato requirements, phosphorus is deficient. Disease stress requires balanced nutrition.",
    "nutrientAmounts": {
      "n": 40,
      "p": 60,
      "k": 35,
      "s": 10,
      "zn": 3,
      "fe": 2
    },
    "totalFertilizer": {
      "n": 20,
      "p": 30,
      "k": 17.5,
      "s": 5,
      "zn": 1.5,
      "fe": 1
    },
    "applicationSchedule": "Split application: 50% basal, 25% at flowering, 25% at fruit set",
    "totalCost": 2500
  },
  "weatherAdvisory": {
    "summary": "Partly cloudy with moderate temperatures, good for tomato growth",
    "temperature": 28,
    "precipitation": 5,
    "wind": 12,
    "humidity": 65,
    "impact": "Moderate humidity increases disease pressure. Monitor for fungal growth.",
    "recommendations": {
      "irrigation": "Water early morning, 25mm every 3-4 days",
      "fertilizer": "Ideal conditions for foliar application",
      "pesticide": "Apply fungicide in evening when humidity peaks"
    }
  },
  "pestPrediction": [
    {
      "name": "Tomato Fruit Borer",
      "risk": "High",
      "description": "Common during fruit formation stage",
      "prevention": "Install pheromone traps, remove infected fruits"
    },
    {
      "name": "Whitefly",
      "risk": "Moderate",
      "description": "Vector for viral diseases",
      "prevention": "Yellow sticky traps, neem oil spray"
    },
    {
      "name": "Aphids",
      "risk": "Low",
      "description": "Sap-sucking pest",
      "prevention": "Maintain field hygiene, natural predators"
    }
  ],
  "yieldPrediction": {
    "crop": "Tomato",
    "expectedYield": 12.5,
    "yieldUnit": "tons",
    "yieldPerHectare": 25,
    "potentialLossPercent": 15,
    "lossReason": "Moderate early blight infection and suboptimal phosphorus levels",
    "mitigationAdvice": [
      "Apply recommended fungicide immediately",
      "Correct phosphorus deficiency with DAP",
      "Improve drainage to reduce humidity",
      "Regular monitoring and early intervention"
    ]
  },
  "agroReport": {
    "overview": "Your 0.5 ha tomato field shows moderate early blight infection (35% affected area). Soil phosphorus is deficient. Weather conditions favor disease spread. Immediate action required to prevent yield loss.",
    "leafSummary": "Early blight detected with 87% confidence. Moderate severity affecting 35% of foliage. Requires immediate chemical or organic fungicide application.",
    "soilSummary": "pH at 6.5 is optimal for tomatoes. Phosphorus significantly below required levels (10 ppm vs required 40-60 ppm). Nitrogen and potassium adequate.",
    "weatherSummary": "Current weather (28°C, 65% humidity) supports tomato growth but increases fungal disease risk. Rainfall expected minimal (5mm).",
    "fertilizerSummary": "Apply 30kg phosphorus, 20kg nitrogen, 17.5kg potassium over 0.5 ha. Total cost: ₹2,500. Split application recommended for efficiency.",
    "pestSummary": "High risk for fruit borers during fruiting stage. Moderate whitefly risk. Install traps and monitor regularly.",
    "yieldSummary": "Expected yield: 12.5 tons (25 tons/ha). Potential 15% loss due to disease if untreated. Timely intervention can minimize losses.",
    "priorityActions": [
      "Apply fungicide for early blight within 24-48 hours",
      "Apply phosphorus-rich fertilizer (DAP) immediately",
      "Install fruit borer pheromone traps",
      "Improve field drainage and air circulation"
    ],
    "sevenDayPlan": {
      "day1": "Apply Mancozeb fungicide. Remove heavily infected leaves. Install 5 pheromone traps.",
      "day2": "Apply basal dose of fertilizer (50% of recommended). Prepare land for better drainage.",
      "day3": "Monitor disease progression. Check trap catches. Water deeply if needed.",
      "day4": "Foliar spray of micronutrients (Zn, Fe). Inspect for new pest activity.",
      "day5": "Second fungicide application if disease persists. Remove infected fruits.",
      "day6": "Apply neem oil spray in evening. Check soil moisture levels.",
      "day7": "Review progress. Plan next fertilizer split application. Document changes."
    },
    "finalRecommendations": "Your tomato crop requires immediate attention for disease control and nutrient management. Follow the 7-day action plan strictly. With proper intervention, you can achieve 85-90% of potential yield (10.5-11 tons from 0.5 ha). Monitor daily for next 2 weeks. Consider soil testing for detailed nutrient analysis. Maintain field records for future reference."
  },
  "savedRecords": {
    "diseasePredictionId": "673e2f1a8b4c5d6e7f8a9b0c",
    "fertilizerRequestId": "673e2f1b8b4c5d6e7f8a9b0d",
    "weatherAdvisoryId": "673e2f1c8b4c5d6e7f8a9b0e",
    "pestPredictionId": "673e2f1d8b4c5d6e7f8a9b0f",
    "yieldPredictionId": "673e2f1e8b4c5d6e7f8a9b10",
    "agroReportId": "673e2f1f8b4c5d6e7f8a9b11"
  },
  "generatedAt": "2025-11-21T10:30:45.123Z"
}
```

---

## Error Responses

### 400 - Bad Request

```json
{
  "message": "mode is required and must be 'model' or 'gemini'"
}
```

### 401 - Unauthorized

```json
{
  "message": "No token provided"
}
```

### 502 - Service Unavailable

```json
{
  "message": "Failed to connect to disease prediction model",
  "error": "connect ECONNREFUSED 127.0.0.1:8001"
}
```

### 207 - Partial Success

```json
{
  "message": "Partial analysis completed. Some AI services failed.",
  "leafAnalysis": { ... },
  "savedRecords": {
    "diseasePredictionId": "..."
  },
  "error": "Gemini API rate limit exceeded"
}
```

---

## Testing Checklist

- [ ] Install dependencies: `npm i @google/generative-ai axios`
- [ ] Configure `GEMINI_API_KEY` in `.env`
- [ ] Start backend server: `npm run dev`
- [ ] Start TensorFlow model server (for mode=model): `uvicorn main:app --port 8001`
- [ ] Get JWT token from `/api/auth/login`
- [ ] Import Postman collection
- [ ] Replace image file path with actual leaf image
- [ ] Test with `mode=model` (requires TF server running)
- [ ] Test with `mode=gemini` (requires GEMINI_API_KEY)
- [ ] Verify all database records are created
- [ ] Check response contains all expected fields

---

## Troubleshooting

### "GEMINI_API_KEY is not set"

- Add `GEMINI_API_KEY=your_key` to `.env` file
- Restart the server

### "Failed to connect to disease prediction model"

- Ensure TensorFlow FastAPI server is running on port 8001
- Or use `mode=gemini` instead

### "Rate limit exceeded"

- Gemini API has usage limits
- Wait a few minutes and retry
- Check your API quota in Google AI Studio

### MongoDB connection errors

- Verify `MONGO_URI` in `.env`
- Check MongoDB Atlas IP whitelist
- Ensure database user has correct permissions

---

## Architecture Overview

```
Client (Postman/Frontend)
    │
    ├─ POST /api/analysis/analyze (multipart/form-data)
    │
    ▼
auth.middleware (JWT validation)
    │
    ▼
multer (image upload to uploads/)
    │
    ▼
analysis.controller.js
    │
    ├─ Validate inputs (lat, lon, pH, nutrients, etc.)
    │
    ├─ mode === "model"?
    │   ├─ YES → axios.post to TensorFlow @ localhost:8001
    │   └─ NO  → geminiService.analyzeLeafGemini(base64)
    │
    ├─ Call Gemini Services:
    │   ├─ getFertilizerRecommendation()
    │   ├─ getWeatherAdvisory()
    │   ├─ getPestPredictions()
    │   ├─ getYieldPrediction()
    │   └─ generateAgroReport()
    │
    ├─ Save to MongoDB:
    │   ├─ DiseasePrediction
    │   ├─ FertilizerRequest
    │   ├─ WeatherAdvisory
    │   ├─ PestPrediction
    │   ├─ YieldPrediction
    │   └─ AgroReport
    │
    └─ Return comprehensive JSON response
```

---

## Notes

- All Gemini service calls include retry logic for 429 errors (2 retries with exponential backoff)
- Field-level data is stored with each analysis record (no dependency on FieldProfile)
- Image files are saved in `uploads/` directory with multer-generated filenames
- The `gemini.service.js` has been created with all required functions
- Models have been backed up to `migrations/backup/` before modifications

---

## Next Steps

1. Review generated code files in your editor
2. Test the endpoint with sample data
3. Adjust Gemini prompts if JSON parsing fails
4. Add frontend integration
5. Deploy to production environment
