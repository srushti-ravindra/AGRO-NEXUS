# Drone Image Segmentation Microservice

A Flask-based microservice that provides SAM (Segment Anything Model) segmentation for drone images and AI-powered agricultural report generation using Gemini 1.5 Flash.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

### 2. Configure Environment

Copy `.env.example` to `.env` and add your Gemini API key:

```bash
cp .env.example .env
```

Edit `.env`:

```
GEMINI_API_KEY=your_actual_api_key_here
```

### 3. Run the Server

```bash
python app.py
```

Server will start on `http://localhost:8002`

---

## 📡 API Endpoints

### 1. POST `/segment-drone-image`

Segments a drone image and classifies regions.

**Request:**

- Method: `POST`
- Content-Type: `multipart/form-data`
- Body: `image` (file)

**Example with cURL:**

```bash
curl -X POST http://localhost:8002/segment-drone-image \
  -F "image=@drone_photo.jpg"
```

**Response:**

```json
{
  "success": true,
  "summary": {
    "healthy": 40.5,
    "mature": 25.1,
    "dry": 10.0,
    "soil": 20.4,
    "water": 4.0,
    "other": 0.0
  },
  "segmented_image_base64": "iVBORw0KGgo...",
  "temporary_output_path": "outputs/segmented_abc123.png",
  "total_masks": 156
}
```

---

### 2. POST `/generate-drone-report`

Generates AI-powered agricultural report from segmentation data.

**Request:**

- Method: `POST`
- Content-Type: `application/json`
- Body:

```json
{
  "segmentation_json": {
    "healthy": 40.5,
    "mature": 25.1,
    "dry": 10.0,
    "soil": 20.4,
    "water": 4.0
  },
  "location": {
    "lat": 12.9716,
    "lon": 77.5946
  },
  "image_base64": "optional_base64_string"
}
```

**Example with cURL:**

```bash
curl -X POST http://localhost:8002/generate-drone-report \
  -H "Content-Type: application/json" \
  -d '{
    "segmentation_json": {
      "healthy": 40.5,
      "mature": 25.1,
      "dry": 10.0,
      "soil": 20.4,
      "water": 4.0
    },
    "location": {"lat": 12.9716, "lon": 77.5946}
  }'
```

**Response:**

```json
{
  "success": true,
  "report": {
    "overview": "Farmland analysis summary...",
    "crop_health_analysis": "...",
    "soil_condition": "...",
    "water_management": "...",
    "harvest_readiness": "...",
    "stress_indicators": "...",
    "recommendations": [
      "Increase irrigation in southeast zone",
      "Harvest mature crop within 3 days"
    ],
    "priority_actions": [
      "Address dry crop areas immediately",
      "Schedule harvest for mature sections"
    ]
  },
  "segmentation": {...}
}
```

---

### 3. GET `/health`

Health check endpoint.

**Response:**

```json
{
  "status": "healthy",
  "service": "drone-segmentation",
  "sam_loaded": true
}
```

---

## 🧪 Testing with Postman

### Import Collection

Create a new Postman collection with these requests:

**1. Segment Drone Image**

- Method: `POST`
- URL: `http://localhost:8002/segment-drone-image`
- Body: form-data
  - Key: `image` (File)
  - Value: Select your drone image file

**2. Generate Report**

- Method: `POST`
- URL: `http://localhost:8002/generate-drone-report`
- Headers: `Content-Type: application/json`
- Body: raw (JSON)

```json
{
  "segmentation_json": {
    "healthy": 40.5,
    "mature": 25.1,
    "dry": 10.0,
    "soil": 20.4,
    "water": 4.0
  },
  "location": {
    "lat": 12.9716,
    "lon": 77.5946
  }
}
```

---

## 📁 Project Structure

```
agro-seg/
├── app.py                      # Flask entry point
├── requirements.txt            # Python dependencies
├── .env.example               # Environment template
├── README.md                  # This file
│
├── segmenter/                 # Segmentation module
│   ├── __init__.py
│   ├── sam_loader.py          # SAM model loader with GPU/CPU fallback
│   ├── classifier.py          # Mask classification logic
│   └── segmenter.py           # Main segmentation pipeline
│
├── routes/                    # API routes
│   ├── __init__.py
│   ├── segment_routes.py      # /segment-drone-image endpoint
│   └── report_routes.py       # /generate-drone-report endpoint
│
├── utils/                     # Utilities
│   ├── __init__.py
│   ├── file_handler.py        # File upload/save/cleanup
│   └── base64_utils.py        # Base64 encoding/decoding
│
├── outputs/                   # Segmented images output
│   └── (generated files)
│
└── model_weights/             # SAM model weights
    └── sam_vit_b_01ec64.pth
```

---

## 🔧 Configuration

### GPU Support

The service automatically detects GPU availability:

- ✅ **CUDA available**: Uses GPU acceleration
- ⚠️ **No GPU**: Falls back to CPU (slower but functional)

### File Size Limits

Default: 16MB per upload. Configure in `.env`:

```
MAX_CONTENT_LENGTH=16777216
```

---

## 🐛 Troubleshooting

### Issue: "GEMINI_API_KEY not configured"

**Solution**: Set your API key in `.env` file

### Issue: SAM model not loading

**Solution**: Ensure `model_weights/sam_vit_b_01ec64.pth` exists

### Issue: Out of memory

**Solution**: Reduce image size or use CPU mode

### Issue: Slow segmentation

**Solution**: Enable GPU or reduce image resolution

---

## 🔗 Integration with Node.js Backend

Your Node.js backend should:

1. **Send image to Flask:**

```javascript
const formData = new FormData();
formData.append("image", droneImageFile);

const segmentResponse = await axios.post(
  "http://localhost:8002/segment-drone-image",
  formData
);
```

2. **Get segmentation data:**

```javascript
const segmentation = segmentResponse.data.summary;
const segmentedImage = segmentResponse.data.segmented_image_base64;
```

3. **Generate report with your Node.js Gemini service:**

```javascript
// Call YOUR Node.js Gemini service (not this Flask API)
const report = await geminiService.generateDroneReport({
  segmentation,
  segmentedImage,
  location: { lat, lon },
});
```

---

## 📝 Notes

- **Segmentation** runs in this Flask microservice
- **Report generation** can run here OR in your Node.js backend
- SAM model loads on first request (takes ~10 seconds)
- Subsequent requests are fast
- Outputs are saved to `outputs/` directory

---

## 🎯 Classification Logic

Images are segmented and classified as:

- **Healthy Crop** 🟢: Green dominant (g > r, g > b)
- **Mature Crop** 🟡: Bright yellow (high brightness)
- **Dry Crop** 🟠: Orange/brown (medium brightness)
- **Soil** 🟤: Dark areas (brightness < 70)
- **Water** 🔵: Blue dominant (b > r, b > g)
- **Other** ⚪: Unclassified regions

---

## 📄 License

MIT

---

## 🤝 Support

For issues or questions, check logs in the terminal where the Flask server is running.
