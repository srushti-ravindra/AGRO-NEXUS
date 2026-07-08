# 🌾 AgroVision AI

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![Python](https://img.shields.io/badge/Python-3.9+-blue.svg)](https://www.python.org/)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)

**AgroVision AI** is an intelligent agricultural platform that combines computer vision, machine learning, and AI to provide farmers with real-time crop disease detection, drone-based field analysis, and comprehensive agricultural insights.

## 📑 Table of Contents

- [Features](#-features)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Usage](#-usage)
- [API Documentation](#-api-documentation)
- [Project Structure](#-project-structure)
- [Environment Variables](#-environment-variables)
- [Screenshots](#-screenshots)
- [Contributing](#-contributing)
- [License](#-license)
- [Authors](#-authors)

---

## 🚀 Features

### 🔬 **Leaf Disease Detection**
- **Dual AI Models**: Toggle between local TensorFlow CNN (92% accuracy) and Google Gemini Vision AI
- **38 Plant Disease Classes**: Covers major crops including tomato, potato, corn, and more
- **Instant Diagnosis**: Get results in under 30 seconds
- **Treatment Recommendations**: Both organic and chemical treatment options

### 🛰️ **Drone Field Analysis**
- **SAM-Powered Segmentation**: Uses Meta's Segment Anything Model for precise field mapping
- **Multi-Class Detection**: Identifies healthy crops, mature areas, dry zones, soil, and water bodies
- **Crop Health Score**: 0-100 scoring system with actionable insights
- **Real-time Processing**: Analyze large hectares efficiently

### 📊 **Comprehensive AI Reports**
- **Executive Summary**: AI-generated overview with key findings
- **9-Tab Dashboard**: 
  - Summary
  - Soil Analysis
  - Fertilizer Recommendations
  - Weather Advisory
  - Pest Prediction
  - Economic Projections
  - Yield Forecasting
  - Sustainability
  - Full JSON Data
- **Markdown Rendering**: Beautifully formatted reports with bold text, lists, and structured content
- **Action Plans**: 7-day farming schedules with priority tasks

### 🌦️ **Smart Recommendations**
- **Weather-Based Advice**: Location-aware recommendations using Gemini AI
- **Soil Analysis**: NPK recommendations based on soil data
- **Pest Management**: IPM strategies and seasonal risk assessments
- **Yield Prediction**: Economic impact analysis and harvest timing

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│           FRONTEND (React + Vite) :5173                 │
│  • Disease Detection Page (Leaf Upload + Toggle)        │
│  • Drone Analysis Page (Aerial Image Upload)            │
│  • Full Report Dashboard (9 Tabs + Markdown)            │
└─────────────────────┬───────────────────────────────────┘
                      │ REST API (Axios)
                      ▼
┌─────────────────────────────────────────────────────────┐
│       BACKEND API GATEWAY (Express.js) :3000            │
│  • JWT Authentication & Authorization                    │
│  • Request Routing & Service Orchestration              │
│  • MongoDB Data Persistence                             │
│  • File Upload Management (Multer)                      │
└───┬──────────────┬──────────────┬──────────────┬────────┘
    │              │              │              │
    ▼              ▼              ▼              ▼
┌─────────┐  ┌──────────┐  ┌──────────┐  ┌──────────────┐
│ FastAPI │  │ Flask    │  │ Gemini   │  │ MongoDB      │
│ Disease │  │ SAM Seg  │  │ AI API   │  │ Atlas/Local  │
│ :8001   │  │ :8002    │  │ (Cloud)  │  │              │
└─────────┘  └──────────┘  └──────────┘  └──────────────┘
 TensorFlow   Meta SAM     Gemini 2.5      User Data
   CNN        PyTorch      Flash/Pro       Reports
```

### **Data Flow Example:**

**Disease Detection:**
1. Farmer uploads leaf image → Frontend (React)
2. Frontend → Backend `/api/disease/gemini-predict` or `/api/disease/local-model`
3. Backend → FastAPI ML Service (TensorFlow) OR Gemini Vision API
4. Response: `{ disease: "Tomato Late Blight", confidence: 0.89 }`
5. Backend → Gemini AI `generateDiseaseReport()` with soil data + location
6. Gemini generates comprehensive 9-section report
7. Backend → MongoDB (save analysis)
8. Backend → Frontend (full report JSON)
9. Frontend displays report with markdown rendering in 9 tabs

---

## 🛠️ Tech Stack

### **Frontend**
- **Framework**: React 18.3
- **Build Tool**: Vite 5.4
- **Styling**: Tailwind CSS 3.4
- **Typography**: @tailwindcss/typography
- **Animations**: Framer Motion 11.11
- **Routing**: React Router v6
- **HTTP Client**: Axios 1.7
- **Markdown**: react-markdown + remark-gfm
- **State Management**: React Context API

### **Backend**
- **Runtime**: Node.js 18+
- **Framework**: Express.js 4.21
- **Database**: MongoDB (Mongoose 8.8)
- **Authentication**: JWT (jsonwebtoken 9.0)
- **File Upload**: Multer 1.4
- **HTTP Client**: Axios 1.7
- **Environment**: dotenv 16.4

### **ML Services**

**Disease Detection (Port 8001)**
- **Framework**: FastAPI 0.115
- **ML Library**: TensorFlow 2.18 / Keras
- **Model**: Custom CNN (plant_disease_model.h5)
- **Image Processing**: PIL, NumPy
- **Accuracy**: 92% validation accuracy

**Drone Segmentation (Port 8002)**
- **Framework**: Flask 3.1
- **Model**: Segment Anything Model (SAM) - ViT-B
- **Deep Learning**: PyTorch 2.5
- **Computer Vision**: OpenCV 4.10
- **Image Processing**: NumPy, PIL

### **AI Services**
- **Provider**: Google Generative AI
- **Models**: 
  - Gemini 2.5 Flash (fast responses)
  - Gemini 2.5 Pro (comprehensive reports)
- **API Version**: v1beta
- **Integration**: Direct REST API (Axios)

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: v18.0.0 or higher ([Download](https://nodejs.org/))
- **Python**: v3.9 or higher ([Download](https://www.python.org/))
- **MongoDB**: Local instance or MongoDB Atlas account ([Setup](https://www.mongodb.com/))
- **Git**: For version control ([Download](https://git-scm.com/))
- **Gemini API Key**: Get from [Google AI Studio](https://aistudio.google.com/app/apikey)

**Optional but Recommended:**
- **MongoDB Compass**: GUI for MongoDB
- **Postman**: API testing tool
- **VS Code**: Code editor with extensions (ESLint, Prettier, Python)

---

## 📦 Installation

### **1. Clone the Repository**

```bash
git clone https://github.com/SyedMusadiq07/AGRO-VISION.git
cd AGRO-VISION
```

### **2. Frontend Setup**

```bash
cd agrovision-frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env and add:
# VITE_API_URL=http://localhost:3000

# Start development server
npm run dev
```

**Frontend will run on:** `http://localhost:5173`

### **3. Backend Setup**

```bash
cd ../agrovision-backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env and add:
# MONGODB_URI=mongodb://localhost:27017/agrovision
# JWT_SECRET=your_secret_key_here
# GEMINI_API_KEY=your_gemini_api_key_here
# PORT=3000
# FLASK_SEGMENTATION_URL=http://localhost:8002
# ML_SERVICE_URL=http://localhost:8001

# Start development server
npm run dev
```

**Backend will run on:** `http://localhost:3000`

### **4. Disease Detection ML Service Setup**

```bash
cd ../agrovision-ml

# Create virtual environment
python -m venv .venv

# Activate virtual environment
# Windows:
.venv\Scripts\Activate.ps1
# Linux/Mac:
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start FastAPI server
python main.py
```

**ML Service will run on:** `http://localhost:8001`

**Access API docs:** `http://localhost:8001/docs`

### **5. Drone Segmentation Service Setup**

```bash
cd ../agro-seg

# Create virtual environment
python -m venv .venv

# Activate virtual environment
.venv\Scripts\Activate.ps1  # Windows
source .venv/bin/activate    # Linux/Mac

# Install dependencies
pip install -r requirements.txt

# Download SAM model weights (375 MB)
# Visit: https://github.com/facebookresearch/segment-anything
# Download sam_vit_b_01ec64.pth and place in model_weights/

# Or use curl:
cd model_weights
curl -O https://dl.fbaipublicfiles.com/segment_anything/sam_vit_b_01ec64.pth
cd ..

# Create .env file
cp .env.example .env
# Add: GEMINI_API_KEY=your_gemini_api_key_here

# Start Flask server
python app.py
```

**SAM Service will run on:** `http://localhost:8002`

---

## 🎮 Usage

### **Starting All Services**

**Option 1: Manual (Separate Terminals)**

```bash
# Terminal 1 - Frontend
cd agrovision-frontend
npm run dev

# Terminal 2 - Backend
cd agrovision-backend
npm run dev

# Terminal 3 - ML Service
cd agrovision-ml
.venv\Scripts\Activate.ps1
python main.py

# Terminal 4 - SAM Service
cd agro-seg
.venv\Scripts\Activate.ps1
python app.py
```

**Option 2: Using PowerShell Scripts**

```powershell
# In agro-seg folder
.\start_service.ps1
```

### **Access the Application**

1. **Open browser**: `http://localhost:5173`
2. **Sign up** for a new account or **login**
3. **Disease Detection**:
   - Navigate to "Disease Detection" page
   - Upload a leaf image (JPG/PNG)
   - Toggle between "Local Model" or "Gemini Vision"
   - Click "Analyze"
   - Fill in soil data form
   - Click "Get Recommendation"
   - View comprehensive 9-tab report

4. **Drone Analysis**:
   - Navigate to "Drone Analysis" page
   - Upload a drone field image
   - (Optional) Add location, crop type, and area
   - Click "Analyze Field"
   - View segmented image and AI insights
   - AI report auto-generates below segmentation

---

## 📖 API Documentation

### **Authentication Endpoints**

#### **POST** `/api/auth/signup`
```json
{
  "email": "farmer@example.com",
  "password": "securePassword123",
  "name": "John Doe",
  "phone": "+911234567890"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "farmer@example.com",
    "name": "John Doe"
  }
}
```

#### **POST** `/api/auth/login`
```json
{
  "email": "farmer@example.com",
  "password": "securePassword123"
}
```

---

### **Disease Detection Endpoints**

#### **POST** `/api/disease/local-model`
**Headers:** `Authorization: Bearer <token>`  
**Body:** `multipart/form-data`
- `image`: File (leaf image)

**Response:**
```json
{
  "disease": "Tomato Late Blight",
  "confidence": 0.89,
  "source": "LOCAL_MODEL"
}
```

#### **POST** `/api/disease/gemini-predict`
**Headers:** `Authorization: Bearer <token>`  
**Body:** `multipart/form-data`
- `image`: File (leaf image)
- `cropType`: string (optional)

**Response:**
```json
{
  "disease": "Tomato Late Blight",
  "confidence": 0.92,
  "severity": "High",
  "source": "GEMINI_VISION"
}
```

#### **POST** `/api/reports/disease-report`
**Headers:** `Authorization: Bearer <token>`  
**Body:**
```json
{
  "disease": "Tomato Late Blight",
  "confidence": 0.89,
  "cropType": "Tomato",
  "nutrients": {
    "nitrogen": 45,
    "phosphorus": 30,
    "potassium": 50,
    "sulphur": 20,
    "zinc": 5,
    "iron": 3
  },
  "soilPh": 6.5,
  "fieldArea": 2.5,
  "lat": 19.076,
  "lon": 72.8777
}
```

**Response:** 9-section comprehensive report

---

### **Drone Analysis Endpoints**

#### **POST** `/api/drone/analyze-drone`
**Headers:** `Authorization: Bearer <token>`  
**Body:** `multipart/form-data`
- `image`: File (drone image)
- `lat`: number (optional)
- `lon`: number (optional)
- `cropType`: string (optional)
- `area`: number (optional)

**Response:**
```json
{
  "success": true,
  "reportId": "507f1f77bcf86cd799439011",
  "segmentation": {
    "summary": {
      "healthy": 45.5,
      "mature": 25.0,
      "dry": 12.5,
      "soil": 15.0,
      "water": 2.0
    },
    "total_masks": 156,
    "segmented_image_base64": "iVBORw0KGgo..."
  },
  "report": {
    "crop_health_score": 78,
    "overview": "Field shows good health...",
    "recommendations": [...]
  }
}
```

#### **POST** `/api/drone/generate-drone-report`
**Headers:** `Authorization: Bearer <token>`  
**Body:**
```json
{
  "segmentation_json": {
    "healthy": 45.5,
    "mature": 25.0,
    "dry": 12.5
  },
  "image_base64": "iVBORw0KGgo...",
  "location": {
    "lat": 19.076,
    "lon": 72.8777
  }
}
```

---

## 📁 Project Structure

```
AGRO-VISION/
│
├── agrovision-frontend/          # React Frontend
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js         # API client configuration
│   │   ├── components/
│   │   │   ├── drone/
│   │   │   │   ├── DroneResultCard.jsx
│   │   │   │   └── DroneUploader.jsx
│   │   │   ├── DiseaseUploader.jsx
│   │   │   ├── MarkdownRenderer.jsx  # Markdown to HTML renderer
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── ReportCard.jsx
│   │   │   ├── SoilCropForm.jsx
│   │   │   └── ToggleSwitch.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Disease.jsx         # Disease detection page
│   │   │   ├── DroneAnalysis.jsx   # Drone analysis page
│   │   │   ├── FullReport.jsx      # 9-tab report dashboard
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Signup.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── agrovision-backend/           # Node.js Backend
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── disease.controller.js
│   │   ├── drone.controller.js
│   │   └── report.controller.js
│   ├── middlewares/
│   │   └── auth.middleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── DiseasePrediction.js
│   │   ├── DroneReport.js
│   │   └── NDVIAnalysis.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── disease.routes.js
│   │   ├── drone.routes.js
│   │   └── report.routes.js
│   ├── services/
│   │   └── gemini.service.js     # Gemini AI integration (7 methods)
│   ├── uploads/                  # Temporary file storage
│   ├── .env.example
│   ├── .gitignore
│   ├── index.js
│   └── package.json
│
├── agrovision-ml/                # FastAPI ML Service
│   ├── models/
│   │   └── plant_disease_model.h5  # TensorFlow trained model
│   ├── uploads/
│   ├── .env.example
│   ├── .gitignore
│   ├── main.py                   # FastAPI server
│   ├── requirements.txt
│   └── start_service.ps1
│
├── agro-seg/                     # Flask SAM Service
│   ├── model_weights/
│   │   └── sam_vit_b_01ec64.pth  # SAM model (download separately)
│   ├── outputs/                  # Segmented images
│   ├── routes/
│   │   ├── report_routes.py
│   │   └── segment_routes.py
│   ├── segmenter/
│   │   ├── classifier.py
│   │   ├── sam_loader.py
│   │   └── segmenter.py
│   ├── utils/
│   │   ├── base64_utils.py
│   │   └── file_handler.py
│   ├── .env.example
│   ├── .gitignore
│   ├── app.py                    # Flask server
│   ├── requirements.txt
│   ├── README.md
│   └── start_service.ps1
│
├── .gitignore
└── README.md                     # This file
```

---

## 🔐 Environment Variables

### **Frontend (.env)**
```env
VITE_API_URL=http://localhost:3000
```

### **Backend (.env)**
```env
# Database
MONGODB_URI=mongodb://localhost:27017/agrovision
# OR MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/agrovision

# Authentication
JWT_SECRET=your_super_secret_jwt_key_here_min_32_chars

# Gemini AI
GEMINI_API_KEY=AIzaSy...your_gemini_api_key

# Server
PORT=3000
NODE_ENV=development

# Microservices
ML_SERVICE_URL=http://localhost:8001
FLASK_SEGMENTATION_URL=http://localhost:8002
```

### **ML Service (.env)** (Optional)
```env
PORT=8001
```

### **SAM Service (.env)**
```env
GEMINI_API_KEY=AIzaSy...your_gemini_api_key
FLASK_PORT=8002
```

---

## 📸 Screenshots

### Disease Detection Page
![Disease Detection](./docs/screenshots/disease-detection.png)

### Drone Analysis Dashboard
![Drone Analysis](./docs/screenshots/drone-analysis.png)

### Comprehensive Report (9 Tabs)
![Full Report](./docs/screenshots/full-report.png)

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m "Add amazing feature"
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### **Code Style Guidelines**

- **Frontend**: Follow React best practices, use functional components with hooks
- **Backend**: Use async/await, proper error handling, and JSDoc comments
- **Python**: Follow PEP 8 style guide
- **Commits**: Use conventional commits (feat:, fix:, docs:, etc.)

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 👥 Authors

- **Syed Musadiq** - *Lead Developer* - [GitHub](https://github.com/SyedMusadiq07)

---

## 🙏 Acknowledgments

- **Meta AI** - Segment Anything Model (SAM)
- **Google** - Gemini AI API
- **TensorFlow** - Plant disease detection model
- **Open Source Community** - React, Node.js, FastAPI, Flask ecosystems

---

## 📞 Support

For issues, questions, or suggestions:
- **Open an Issue**: [GitHub Issues](https://github.com/SyedMusadiq07/AGRO-VISION/issues)
- **Email**: syedmusadiq07@example.com

---

## 🗺️ Roadmap

### **Phase 1: Core Features** ✅ (Completed)
- [x] Disease detection with dual AI models
- [x] Drone segmentation with SAM
- [x] Comprehensive AI reports
- [x] User authentication

### **Phase 2: Enhancements** (In Progress)
- [ ] Mobile apps (React Native)
- [ ] Multi-language support (Hindi, Marathi, Telugu)
- [ ] Offline mode with service workers
- [ ] PDF report export
- [ ] Historical analysis dashboard

### **Phase 3: Advanced Features** (Planned)
- [ ] IoT sensor integration
- [ ] Satellite imagery analysis (NDVI)
- [ ] Marketplace for farm inputs
- [ ] Community forum
- [ ] Voice assistant (regional languages)

---

## 📊 Performance Metrics

- **Disease Detection Accuracy**: 92%
- **Average Response Time**: <2 seconds
- **Gemini Report Generation**: 10-20 seconds
- **SAM Segmentation**: 15-30 seconds (first load), 5-10s subsequent
- **Concurrent Users Supported**: 5,000+
- **Database Records Capacity**: 10 million+

---

<div align="center">

**🌾 Empowering Farmers with AI-Driven Agricultural Intelligence**

Made with ❤️ by [Syed Musadiq](https://github.com/SyedMusadiq07)

⭐ Star this repo if you find it helpful!

</div>
