import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import DiseaseDetection from "./pages/DiseaseDetection";
import Disease from "./pages/Disease";
import DiseaseReport from "./pages/DiseaseReport";
import FullReport from "./pages/FullReport";
import NDVI from "./pages/NDVI";
import Pest from "./pages/Pest";
import Fertilizer from "./pages/Fertilizer";
import Weather from "./pages/Weather";
import History from "./pages/History";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import DroneAnalysis from "./pages/DroneAnalysis";
import Schemes from "./pages/Schemes";
import AIChatbot from "./pages/AIChatbot";
import KrishiProfessionals from "./pages/KrishiProfessionals";
import Policies from "./pages/Policies";
import ProtectedRoute from "./components/ProtectedRoute";
import { ThemeProvider } from "./context/ThemeContext";

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/disease"
            element={
              <ProtectedRoute>
                <Disease />
              </ProtectedRoute>
            }
          />
          <Route
            path="/disease-old"
            element={
              <ProtectedRoute>
                <DiseaseDetection />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ndvi"
            element={
              <ProtectedRoute>
                <NDVI />
              </ProtectedRoute>
            }
          />
          <Route
            path="/pest"
            element={
              <ProtectedRoute>
                <Pest />
              </ProtectedRoute>
            }
          />
          <Route
            path="/fertilizer"
            element={
              <ProtectedRoute>
                <Fertilizer />
              </ProtectedRoute>
            }
          />
          <Route
            path="/weather"
            element={
              <ProtectedRoute>
                <Weather />
              </ProtectedRoute>
            }
          />
          <Route
            path="/history"
            element={
              <ProtectedRoute>
                <History />
              </ProtectedRoute>
            }
          />
          <Route
            path="/drone-analysis"
            element={
              <ProtectedRoute>
                <DroneAnalysis />
              </ProtectedRoute>
            }
          />
          <Route
            path="/disease-report"
            element={
              <ProtectedRoute>
                <DiseaseReport />
              </ProtectedRoute>
            }
          />
          <Route
            path="/full-report"
            element={
              <ProtectedRoute>
                <FullReport />
              </ProtectedRoute>
            }
          />
          <Route
            path="/schemes"
            element={
              <ProtectedRoute>
                <Schemes />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ai-chatbot"
            element={
              <ProtectedRoute>
                <AIChatbot />
              </ProtectedRoute>
            }
          />
          <Route
            path="/professionals"
            element={
              <ProtectedRoute>
                <KrishiProfessionals />
              </ProtectedRoute>
            }
          />
          <Route
            path="/policies"
            element={
              <ProtectedRoute>
                <Policies />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </ThemeProvider>
  );
}
