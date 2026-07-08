import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ToggleSwitch from "./ToggleSwitch";

export default function DiseaseUploader({
  selectedFile,
  setSelectedFile,
  preview,
  setPreview,
  onAnalyze,
  loading,
  result,
  useGemini,
  setUseGemini,
}) {
  const [showInfectedAreas, setShowInfectedAreas] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl shadow-lg rounded-2xl p-8"
    >
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">
        Leaf Detection
      </h2>

      {/* Toggle Switch */}
      <div className="mb-6">
        <ToggleSwitch
          enabled={useGemini}
          setEnabled={setUseGemini}
          leftLabel="Use ML Model"
          rightLabel="Use Gemini Vision"
        />
      </div>

      {/* File Upload Area */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl p-8 text-center hover:border-green-600 transition duration-300 cursor-pointer mb-6"
      >
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
          id="file-upload"
        />
        <label htmlFor="file-upload" className="cursor-pointer block">
          {!preview ? (
            <>
              <div className="text-6xl mb-4">🌿</div>
              <div className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-2">
                Click to upload or drag and drop
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400">
                PNG, JPG, JPEG up to 10MB
              </div>
            </>
          ) : (
            <div className="relative">
              <img
                src={preview}
                alt="Preview"
                className="max-h-64 mx-auto rounded-lg shadow-lg"
              />
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedFile(null);
                  setPreview(null);
                }}
                className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-600 transition"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>
          )}
        </label>
      </div>

      {/* Show Infected Areas Toggle (Only after analysis) */}
      {result && (
        <div className="mb-6 flex items-center justify-between bg-slate-100 dark:bg-slate-700/50 rounded-lg p-4">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Show Infected Areas
          </span>
          <ToggleSwitch
            enabled={showInfectedAreas}
            setEnabled={setShowInfectedAreas}
            leftLabel=""
            rightLabel=""
          />
        </div>
      )}

      {/* Analyze Button */}
      <button
        onClick={onAnalyze}
        disabled={!selectedFile || loading}
        className={`w-full py-4 rounded-xl font-semibold text-white transition-all duration-300 ${
          !selectedFile || loading
            ? "bg-slate-300 cursor-not-allowed"
            : "bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 shadow-lg hover:shadow-xl"
        }`}
      >
        {loading ? (
          <div className="flex items-center justify-center gap-2">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            <span>Analyzing...</span>
          </div>
        ) : (
          "Analyze Leaf"
        )}
      </button>

      {/* Analysis Result */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-6 p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl border border-green-200 dark:border-green-700"
          >
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-3">
              Analysis Result
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  Disease:
                </span>
                <span className="text-base font-semibold text-slate-800 dark:text-slate-100">
                  {result.disease}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  Confidence:
                </span>
                <span className="text-base font-semibold text-green-600 dark:text-green-400">
                  {(result.confidence * 100).toFixed(1)}%
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  Source:
                </span>
                <span className="text-xs font-medium px-3 py-1 bg-green-600 text-white rounded-full">
                  {result.source || (useGemini ? "GEMINI" : "LOCAL_MODEL")}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
