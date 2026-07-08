import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import apiClient from "../api/axios";

export default function DiseaseDetection() {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
    }
  }, [navigate]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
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

  const handleSubmit = async () => {
    if (!selectedFile) return;

    setLoading(true);
    const formData = new FormData();
    formData.append("image", selectedFile);

    try {
      const response = await apiClient.post("/disease/predict", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setResult(response.data);
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to analyze image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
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
            <h1 className="text-5xl font-bold tracking-tight text-slate-800 mb-4">
              AI Disease Detection
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Upload an image of your plant leaf to detect diseases using our
              advanced AI model
            </p>
          </motion.div>

          {/* Upload Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/60 backdrop-blur-xl shadow-lg rounded-2xl p-8 mb-8"
          >
            <div className="space-y-6">
              {/* File Input */}
              <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-green-600 transition duration-300">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload" className="cursor-pointer block">
                  <div className="text-6xl mb-4">🌿</div>
                  <div className="text-lg font-semibold text-slate-800 mb-2">
                    Click to upload or drag and drop
                  </div>
                  <div className="text-sm text-slate-600">
                    PNG, JPG or JPEG (MAX. 10MB)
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
                    alt="Preview"
                    className="w-full max-h-96 object-contain rounded-xl"
                  />
                  <button
                    onClick={() => {
                      setSelectedFile(null);
                      setPreview(null);
                      setResult(null);
                    }}
                    className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                  >
                    Remove
                  </button>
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
                  className="w-full px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition duration-300 font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading && (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                    />
                  )}
                  {loading ? "Analyzing..." : "Analyze Image"}
                </motion.button>
              )}
            </div>
          </motion.div>

          {/* Result Card */}
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white/60 backdrop-blur-xl shadow-lg rounded-2xl p-8"
            >
              <h2 className="text-3xl font-bold tracking-tight text-slate-800 mb-6">
                Analysis Results
              </h2>

              <div className="space-y-4">
                {/* Disease Name */}
                <div className="bg-green-50 rounded-xl p-4">
                  <div className="text-sm text-slate-600 mb-1">
                    Detected Disease
                  </div>
                  <div className="text-2xl font-bold tracking-tight text-green-600">
                    {result.disease || "Unknown"}
                  </div>
                </div>

                {/* Confidence */}
                <div className="bg-slate-50 rounded-xl p-4">
                  <div className="text-sm text-slate-600 mb-1">
                    Confidence Level
                  </div>
                  <div className="text-2xl font-bold tracking-tight text-slate-800">
                    {result.confidence
                      ? `${(result.confidence * 100).toFixed(1)}%`
                      : "N/A"}
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2 mt-2">
                    <div
                      className="bg-green-600 h-2 rounded-full transition-all duration-500"
                      style={{
                        width: `${(result.confidence * 100).toFixed(0)}%`,
                      }}
                    ></div>
                  </div>
                </div>

                {/* Advice */}
                {result.advice && (
                  <div className="bg-blue-50 rounded-xl p-4">
                    <div className="text-sm text-slate-600 mb-2">
                      Recommendations
                    </div>
                    <div className="text-slate-800 leading-relaxed">
                      {result.advice}
                    </div>
                  </div>
                )}

                {/* Try Again Button */}
                <button
                  onClick={() => {
                    setSelectedFile(null);
                    setPreview(null);
                    setResult(null);
                  }}
                  className="w-full px-6 py-3 border border-slate-300 rounded-xl hover:bg-slate-100 transition duration-300 font-semibold"
                >
                  Analyze Another Image
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
