import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import DiseaseUploader from "../components/DiseaseUploader";
import SoilCropForm from "../components/SoilCropForm";
import apiClient from "../api/axios";
import axios from "axios";

export default function Disease() {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [useGemini, setUseGemini] = useState(false);
  const [metadata, setMetadata] = useState({
    cropType: "",
    nitrogen: "",
    phosphorus: "",
    potassium: "",
    sulphur: "",
    zinc: "",
    iron: "",
    ph: "",
    area: "",
    lat: "",
    lon: "",
  });
  const [reportLoading, setReportLoading] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
    }
  }, [navigate]);

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    console.log("Analyze button clicked. useGemini state:", useGemini);

    setLoading(true);
    const formData = new FormData();
    formData.append("image", selectedFile);

    try {
      let response;

      if (useGemini) {
        // Call Gemini Vision API via backend
        console.log(
          "Using Gemini Vision - calling /api/disease/gemini-predict"
        );
        formData.append("cropType", metadata.cropType || "Unknown");
        response = await apiClient.post(
          "/disease/gemini-predict",
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
      } else {
        // Call local ML model (FastAPI)
        console.log(
          "Using Local Model - calling http://localhost:8001/predict-disease"
        );
        response = await axios.post(
          "http://localhost:8001/predict-disease",
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        // Add source to response
        response.data = {
          ...response.data,
          source: "LOCAL_MODEL",
          success: true,
        };
      }

      setResult(response.data);
    } catch (error) {
      console.error("Error:", error);
      if (
        error.code === "ERR_NETWORK" ||
        error.message.includes("Network Error")
      ) {
        if (useGemini) {
          alert(
            "Failed to connect to backend server. Please ensure the backend is running on port 3000."
          );
        } else {
          alert(
            "Failed to connect to ML service. Please ensure the FastAPI server is running on port 8001."
          );
        }
      } else if (error.response) {
        // Server responded with error
        const errorMsg =
          error.response.data?.message ||
          error.response.data?.error ||
          "Failed to analyze image";
        alert(`Error: ${errorMsg}`);
      } else {
        alert("Failed to analyze image. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGetRecommendation = async () => {
    if (!result || !metadata.cropType) {
      alert("Please complete disease analysis and fill in all required fields");
      return;
    }

    setReportLoading(true);

    try {
      const payload = {
        disease: result.disease,
        confidence: result.confidence,
        cropType: metadata.cropType,
        nutrients: {
          nitrogen: parseFloat(metadata.nitrogen) || 0,
          phosphorus: parseFloat(metadata.phosphorus) || 0,
          potassium: parseFloat(metadata.potassium) || 0,
          sulphur: parseFloat(metadata.sulphur) || 0,
          zinc: parseFloat(metadata.zinc) || 0,
          iron: parseFloat(metadata.iron) || 0,
        },
        soilPh: parseFloat(metadata.ph) || 7.0,
        fieldArea: parseFloat(metadata.area) || 1.0,
        lat: parseFloat(metadata.lat) || 0,
        lon: parseFloat(metadata.lon) || 0,
      };

      const response = await apiClient.post(
        "/reports/disease-report",
        payload
      );

      //       // Navigate to full report page with the report data
      //       console.log("🔥 REPORT SENT TO FULL REPORT:", {
      //   fullReport: report.fullReport,
      //   overview: report.overview,
      //   fertilizer: report.fullReport?.fertilizerRecommendation
      // });
      navigate("/full-report", {
        state: { report: response.data, metadata, result },
      });
    } catch (error) {
      console.error("Error generating report:", error);
      alert("Failed to generate report. Please try again.");
    } finally {
      setReportLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Navbar />

      <section className="py-20 px-6 pt-32">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl font-bold tracking-tight text-slate-800 dark:text-slate-100 mb-4">
              AI Disease Detection
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl mx-auto">
              Upload a leaf image and get comprehensive disease analysis with
              personalized recommendations for your farm
            </p>
          </motion.div>

          {/* Main Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left: Disease Uploader */}
            <DiseaseUploader
              selectedFile={selectedFile}
              setSelectedFile={setSelectedFile}
              preview={preview}
              setPreview={setPreview}
              onAnalyze={handleAnalyze}
              loading={loading}
              result={result}
              useGemini={useGemini}
              setUseGemini={setUseGemini}
            />

            {/* Right: Soil & Crop Form */}
            <SoilCropForm
              metadata={metadata}
              setMetadata={setMetadata}
              onGetRecommendation={handleGetRecommendation}
              analysisComplete={!!result}
              loading={reportLoading}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
