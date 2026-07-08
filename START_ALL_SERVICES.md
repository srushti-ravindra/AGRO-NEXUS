# 🚀 Start All AgroVision Services

## Quick Start Commands

### Terminal 1: Node.js Backend (Port 3000)

```powershell
cd C:\Users\sahil\OneDrive\Desktop\hackkk\agrovision-backend
npm run dev
```

### Terminal 2: Flask SAM Service (Port 8002)

```powershell
cd C:\Users\sahil\OneDrive\Desktop\hackkk\agro-seg
.venv\Scripts\activate
python app.py
```

### Terminal 3: TensorFlow ML Service (Port 8001)

```powershell
cd C:\Users\sahil\OneDrive\Desktop\hackkk\agrovision-ml
.venv\Scripts\activate
uvicorn main:app --host 0.0.0.0 --port 8001 --reload
```

### Terminal 4: React Frontend (Port 5173)

```powershell
cd C:\Users\sahil\OneDrive\Desktop\hackkk\agrovision-frontend
npm run dev
```

---

## ✅ Service Status Check

Once all services are running, verify:

1. **Backend**: http://localhost:3000
2. **Flask SAM**: http://localhost:8002/health
3. **TensorFlow ML**: http://localhost:8001
4. **Frontend**: http://localhost:5173

---

## 🎯 Feature Pages

- **Drone Analysis** (uses Flask SAM + Gemini): http://localhost:5173/drone-analysis
- **Disease Detection** (uses TensorFlow ML): http://localhost:5173/disease-detection

---

## 📋 Notes

- **Flask SAM** takes 60-90 seconds on first image (model loading)
- Both Python services use Python 3.13
- Flask uses numpy 2.2.6 + opencv 4.12.0
- TensorFlow uses TensorFlow 2.20.0
- Gemini model: `gemini-2.5-flash` (can switch to `gemini-2.5-pro` in drone.controller.js)
