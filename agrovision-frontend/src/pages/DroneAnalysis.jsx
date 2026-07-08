import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import apiClient from "../api/axios";
import DroneResultCard from "../components/drone/DroneResultCard";

export default function DroneAnalysis() {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [droneReport, setDroneReport] = useState(null);
  const [reportLoading, setReportLoading] = useState(false);

  // Form fields
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [cropType, setCropType] = useState("");
  const [area, setArea] = useState("");

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
    }
  }, [navigate]);

  const handleFileChange = (file) => {
    if (file) {
      // Validate file type
      const validTypes = ["image/jpeg", "image/jpg", "image/png"];
      if (!validTypes.includes(file.type)) {
        alert("Please upload only JPG or PNG images");
        return;
      }

      // Validate file size (15MB max)
      const maxSize = 15 * 1024 * 1024; // 15MB in bytes
      if (file.size > maxSize) {
        alert("File size must be less than 15MB");
        return;
      }

      setSelectedFile(file);
      setResult(null);

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (e) => {
    handleFileChange(e.target.files[0]);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = async () => {
    if (!selectedFile) return;

    setLoading(true);
    const formData = new FormData();
    formData.append("image", selectedFile);

    // Add optional fields only if they have values
    if (latitude) formData.append("lat", latitude);
    if (longitude) formData.append("lon", longitude);
    if (cropType) formData.append("cropType", cropType);
    if (area) formData.append("area", area);

    try {
      const response = await apiClient.post(
        "/drone/analyze-drone",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setResult(response.data);

      // ✅ Set droneReport with reportId from the main response
      if (response.data?.reportId) {
        setDroneReport({
          reportId: response.data.reportId,
          report: response.data.report,
          metadata: response.data.metadata,
          segmentation: response.data.segmentation,
        });
      }
    } catch (error) {
      console.error("Error:", error);
      if (error.response?.status === 502) {
        alert(
          "Flask segmentation service is unavailable. Please ensure it's running on port 8002."
        );
      } else {
        alert(
          error.response?.data?.error ||
            "Failed to analyze image. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setSelectedFile(null);
    setPreview(null);
    setResult(null);
    setDroneReport(null);
    setReportLoading(false);
    setLatitude("");
    setLongitude("");
    setCropType("");
    setArea("");
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Navbar />

      <section className="py-20 px-6 pt-32">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-block mb-4">
              <div className="text-7xl">🛸</div>
            </div>
            <h1 className="text-5xl font-bold tracking-tight text-slate-800 dark:text-slate-100 mb-4">
              Drone Field Analysis
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
              Upload drone imagery for AI-powered field segmentation and crop
              health analysis
            </p>
          </motion.div>

          {/* Upload Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl shadow-lg rounded-2xl p-8 mb-8"
          >
            <div className="space-y-6">
              {/* File Upload - Drag & Drop */}
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-8 text-center transition duration-300 ${
                  dragActive
                    ? "border-green-600 bg-green-50 dark:bg-green-900/20"
                    : "border-slate-300 dark:border-slate-600 hover:border-green-600"
                }`}
              >
                <input
                  type="file"
                  accept="image/jpeg,image/jpg,image/png"
                  onChange={handleInputChange}
                  className="hidden"
                  id="drone-file-upload"
                />
                <label
                  htmlFor="drone-file-upload"
                  className="cursor-pointer block"
                >
                  <div className="text-6xl mb-4">🛸</div>
                  <div className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-2">
                    Click to upload or drag and drop
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    PNG or JPG (MAX. 15MB)
                  </div>
                </label>
              </div>

              {/* Preview */}
              {preview && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="relative"
                >
                  <img
                    src={preview}
                    alt="Drone image preview"
                    className="w-full max-h-96 object-contain rounded-xl border border-slate-200 dark:border-slate-700"
                  />
                  <button
                    onClick={resetForm}
                    className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition shadow-lg"
                  >
                    ✕ Remove
                  </button>
                </motion.div>
              )}

              {/* Optional Metadata Fields */}
              {selectedFile && !result && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-200"
                >
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Latitude (Optional)
                    </label>
                    <input
                      type="number"
                      step="any"
                      value={latitude}
                      onChange={(e) => setLatitude(e.target.value)}
                      placeholder="e.g., 12.9716"
                      className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Longitude (Optional)
                    </label>
                    <input
                      type="number"
                      step="any"
                      value={longitude}
                      onChange={(e) => setLongitude(e.target.value)}
                      placeholder="e.g., 77.5946"
                      className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Crop Type (Optional)
                    </label>
                    <select
                      value={cropType}
                      onChange={(e) => setCropType(e.target.value)}
                      className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition bg-white"
                    >
                      <option value="">Select crop type</option>
                      <option value="Rice">Rice</option>
                      <option value="Wheat">Wheat</option>
                      <option value="Tomato">Tomato</option>
                      <option value="Sugarcane">Sugarcane</option>
                      <option value="Cotton">Cotton</option>
                      <option value="Maize">Maize</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Field Area (Hectares, Optional)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder="e.g., 2.5"
                      className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition"
                    />
                  </div>
                </motion.div>
              )}

              {/* Analyze Button */}
              {selectedFile && !result && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={
                    loading
                      ? { opacity: 1, y: 0, scale: [1, 1.02, 1] }
                      : { opacity: 1, y: 0 }
                  }
                  transition={
                    loading
                      ? { duration: 0.8, repeat: Infinity }
                      : { duration: 0.3 }
                  }
                  onClick={handleSubmit}
                  disabled={loading}
                  className="w-full px-6 py-4 bg-green-600 text-white rounded-xl hover:bg-green-700 transition duration-300 font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg"
                >
                  {loading && (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="w-6 h-6 border-3 border-white border-t-transparent rounded-full"
                    />
                  )}
                  {loading ? "Analyzing Field..." : "🚀 Analyze Field"}
                </motion.button>
              )}

              {/* Loading Info */}
              {loading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center text-sm text-slate-600 bg-blue-50 p-4 rounded-lg"
                >
                  <p className="font-medium">⏱️ This may take 10-30 seconds</p>
                  <p className="mt-1">
                    AI is segmenting your field using SAM model...
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Results */}
          {result && (
            <DroneResultCard
              result={result}
              originalImage={preview}
              onReset={resetForm}
              droneReport={droneReport}
              reportLoading={reportLoading}
            />
          )}
        </div>
      </section>
    </div>
  );
}
