import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import apiClient from "../api/axios";
import { useAppContext } from "../context/AppContext";

export default function Schemes() {
  const { reportData } = useAppContext();
  const [loading, setLoading] = useState(false);
  const [schemes, setSchemes] = useState([]);
  const [totalMatches, setTotalMatches] = useState(0);
  const [profileSummary, setProfileSummary] = useState(null);
  const [error, setError] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    cropType: "",
    area: "",
    state: "",
    soilStatus: "",
  });

  // Auto-fill from report context if available
  useEffect(() => {
    if (reportData?.metadata) {
      setFormData((prev) => ({
        ...prev,
        cropType: reportData.metadata.cropType || "",
        area: reportData.metadata.area || "",
      }));
    }
  }, [reportData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSchemes([]);

    try {
      // Build payload - use drone segmentation data if available
      const payload = {
        cropType: formData.cropType,
        area: parseFloat(formData.area) || 0,
        state: formData.state,
        soilStatus: formData.soilStatus,
        segmentationSummary: reportData?.result?.summary || {},
      };

      const response = await apiClient.post(
        "/farmer/get-scheme-recommendations",
        payload
      );

      if (response.data.success) {
        setSchemes(response.data.recommendations || []);
        setTotalMatches(response.data.total_matches || 0);
        setProfileSummary(response.data.farmer_profile_summary);
      }
    } catch (err) {
      console.error("Error fetching schemes:", err);
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Failed to fetch schemes. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "bg-emerald-50 dark:bg-emerald-900/20 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-100";
      case "medium":
        return "bg-blue-50 dark:bg-blue-900/20 border-blue-300 dark:border-blue-700 text-blue-900 dark:text-blue-100";
      default:
        return "bg-slate-50 dark:bg-slate-800/40 border-slate-300 dark:border-slate-600 text-slate-900 dark:text-slate-100";
    }
  };

  const getPriorityBadgeColor = (priority) => {
    switch (priority) {
      case "high":
        return "bg-emerald-600 dark:bg-emerald-500 text-white shadow-lg shadow-emerald-500/50";
      case "medium":
        return "bg-blue-600 dark:bg-blue-500 text-white shadow-lg shadow-blue-500/50";
      default:
        return "bg-slate-600 dark:bg-slate-500 text-white shadow-md";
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
            <div className="inline-block mb-4">
              <div className="text-7xl">🏛️</div>
            </div>
            <h1 className="text-5xl font-bold tracking-tight text-slate-800 dark:text-slate-100 mb-4">
              Government Schemes
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl mx-auto">
              Discover government schemes and subsidies you're eligible for
              based on your farm details
            </p>
          </motion.div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl shadow-lg p-8 mb-8"
          >
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">
              📝 Enter Your Farm Details
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Crop Type */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    🌾 Crop Type
                  </label>
                  <input
                    type="text"
                    value={formData.cropType}
                    onChange={(e) =>
                      setFormData({ ...formData, cropType: e.target.value })
                    }
                    placeholder="e.g., Rice, Wheat, Cotton, Vegetables"
                    className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                  />
                </div>

                {/* Land Area */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    📏 Land Area (hectares)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.area}
                    onChange={(e) =>
                      setFormData({ ...formData, area: e.target.value })
                    }
                    placeholder="e.g., 2.5"
                    className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                  />
                </div>

                {/* State */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    📍 State
                  </label>
                  <input
                    type="text"
                    value={formData.state}
                    onChange={(e) =>
                      setFormData({ ...formData, state: e.target.value })
                    }
                    placeholder="e.g., Punjab, Maharashtra, Tamil Nadu"
                    className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                  />
                </div>

                {/* Soil Status */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    🌱 Soil Status
                  </label>
                  <input
                    type="text"
                    value={formData.soilStatus}
                    onChange={(e) =>
                      setFormData({ ...formData, soilStatus: e.target.value })
                    }
                    placeholder="e.g., Low nitrogen, Good, Dry soil"
                    className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 rounded-xl font-bold text-lg hover:from-green-700 hover:to-emerald-700 transition shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg
                      className="animate-spin h-5 w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Finding Schemes...
                  </span>
                ) : (
                  "🔍 Find Eligible Schemes"
                )}
              </button>
            </form>

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-6 p-4 bg-red-50 dark:bg-red-900/30 border border-red-300 dark:border-red-700 text-red-700 dark:text-red-400 rounded-xl"
              >
                <p className="font-semibold flex items-center gap-2">
                  <span>⚠️</span>
                  {error}
                </p>
              </motion.div>
            )}
          </motion.div>

          {/* Profile Summary */}
          {profileSummary && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl p-6 mb-8 border border-blue-300 dark:border-blue-700"
            >
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-3">
                📊 Your Profile Summary
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                    Crop
                  </p>
                  <p className="font-semibold text-slate-800 dark:text-slate-100">
                    {profileSummary.crop}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                    Area
                  </p>
                  <p className="font-semibold text-slate-800 dark:text-slate-100">
                    {profileSummary.area}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                    State
                  </p>
                  <p className="font-semibold text-slate-800 dark:text-slate-100">
                    {profileSummary.state}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                    Land Condition
                  </p>
                  <p className="font-semibold text-slate-800 dark:text-slate-100">
                    {profileSummary.land_condition}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Results */}
          {schemes.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="mb-6">
                <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-2">
                  🎯 {totalMatches} Eligible Schemes Found
                </h2>
                <p className="text-slate-600 dark:text-slate-300">
                  Schemes are sorted by priority - high priority schemes appear
                  first
                </p>
              </div>

              <div className="space-y-6">
                {schemes.map((scheme, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className={`border-2 rounded-2xl p-6 shadow-lg hover:shadow-xl transition ${getPriorityColor(
                      scheme.priority
                    )}`}
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex-1 pr-4">
                        {scheme.scheme_name}
                      </h3>
                      <span
                        className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wide ${getPriorityBadgeColor(
                          scheme.priority
                        )}`}
                      >
                        {scheme.priority === "high" ? "⭐ " : ""}
                        {scheme.priority}
                      </span>
                    </div>

                    {/* Why Eligible */}
                    <div className="mb-4 bg-white/60 dark:bg-slate-800/60 rounded-lg p-4">
                      <p className="text-sm font-bold text-slate-700 dark:text-slate-200 mb-2 flex items-center gap-2">
                        <span>✅</span> Why You're Eligible:
                      </p>
                      <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {scheme.why_eligible}
                      </p>
                    </div>

                    {/* Benefits */}
                    <div className="mb-4 bg-white/60 dark:bg-slate-800/60 rounded-lg p-4">
                      <p className="text-sm font-bold text-slate-700 dark:text-slate-200 mb-2 flex items-center gap-2">
                        <span>💰</span> Benefits:
                      </p>
                      <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {scheme.benefits_summary}
                      </p>
                    </div>

                    {/* Description */}
                    <div className="mb-4">
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {scheme.description}
                      </p>
                    </div>

                    {/* Documents */}
                    <div className="mb-4 bg-white/60 dark:bg-slate-800/60 rounded-lg p-4">
                      <p className="text-sm font-bold text-slate-700 dark:text-slate-200 mb-2 flex items-center gap-2">
                        <span>📄</span> Required Documents:
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {scheme.required_documents}
                      </p>
                    </div>

                    {/* Category Badge */}
                    <div className="mb-4">
                      <span className="inline-block px-3 py-1 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-full">
                        {scheme.category?.replace(/_/g, " ").toUpperCase()}
                      </span>
                    </div>

                    {/* Apply Button */}
                    <a
                      href={scheme.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block w-full text-center bg-slate-800 dark:bg-slate-700 text-white py-3 rounded-xl font-semibold hover:bg-slate-900 dark:hover:bg-slate-600 transition shadow-md"
                    >
                      🔗 Visit Official Website & Apply
                    </a>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* No Results */}
          {!loading && schemes.length === 0 && !error && totalMatches === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-xl text-slate-600 dark:text-slate-300">
                Enter your farm details above to find eligible government
                schemes
              </p>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
