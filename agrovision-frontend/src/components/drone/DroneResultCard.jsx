import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function DroneResultCard({
  result,
  originalImage,
  onReset,
  droneReport,
  reportLoading,
}) {
  const [showSegmented, setShowSegmented] = useState(true);
  const [expandedSections, setExpandedSections] = useState({
    overview: true,
    cropHealth: true,
    harvest: false,
    water: false,
    soil: false,
    stress: false,
    recommendations: true,
    priorities: true,
    yield: false,
    aiReport: true,
  });

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const segmentation = result.segmentation?.summary || {};
  const report = result.report || {};
  const metadata = result.metadata || {};

  // Segmentation card colors
  const segmentationColors = {
    healthy: { bg: "bg-green-100", text: "text-green-800", icon: "🌱" },
    mature: { bg: "bg-yellow-100", text: "text-yellow-800", icon: "🌾" },
    dry: { bg: "bg-orange-100", text: "text-orange-800", icon: "🍂" },
    soil: { bg: "bg-amber-100", text: "text-amber-800", icon: "🏜️" },
    water: { bg: "bg-blue-100", text: "text-blue-800", icon: "💧" },
    other: { bg: "bg-gray-100", text: "text-gray-800", icon: "🔲" },
  };

  const getHealthScoreColor = (score) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    if (score >= 40) return "text-orange-600";
    return "text-red-600";
  };

  const getHealthScoreBg = (score) => {
    if (score >= 80) return "bg-green-600";
    if (score >= 60) return "bg-yellow-600";
    if (score >= 40) return "bg-orange-600";
    return "bg-red-600";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-6"
    >
      {/* Header with Metadata */}
      <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl shadow-lg rounded-2xl p-6 border border-slate-200 dark:border-slate-600">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-3xl font-bold tracking-tight text-slate-800 dark:text-slate-100">
            📊 Analysis Results
          </h2>
          <div className="flex gap-3">
            {droneReport?.reportId && (
              <button
                onClick={() => {
                  const token = localStorage.getItem("token");
                  const reportId = droneReport.reportId;
                  window.open(
                    `http://localhost:5000?reportId=${reportId}&token=${token}`,
                    "_blank"
                  );
                }}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition font-medium shadow-md hover:shadow-lg flex items-center gap-2"
              >
                🌾 View in 3D
              </button>
            )}
            <button
              onClick={onReset}
              className="px-4 py-2 border-2 border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 dark:text-slate-100 transition font-medium"
            >
              🔄 Analyze Another Field
            </button>
          </div>
        </div>

        {/* Metadata */}
        {(metadata.cropType || metadata.location || metadata.area) && (
          <div className="flex flex-wrap gap-3">
            {metadata.cropType && (
              <div className="bg-green-50 dark:bg-green-900/30 px-4 py-2 rounded-lg">
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  Crop:{" "}
                </span>
                <span className="font-semibold text-slate-800 dark:text-slate-100">
                  {metadata.cropType}
                </span>
              </div>
            )}
            {metadata.area && (
              <div className="bg-blue-50 dark:bg-blue-900/30 px-4 py-2 rounded-lg">
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  Area:{" "}
                </span>
                <span className="font-semibold text-slate-800 dark:text-slate-100">
                  {metadata.area} ha
                </span>
              </div>
            )}
            {metadata.location?.lat && metadata.location?.lon && (
              <div className="bg-purple-50 dark:bg-purple-900/30 px-4 py-2 rounded-lg">
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  Location:{" "}
                </span>
                <span className="font-semibold text-slate-800 dark:text-slate-100">
                  {metadata.location.lat.toFixed(4)},{" "}
                  {metadata.location.lon.toFixed(4)}
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Image Toggle */}
      <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl shadow-lg rounded-2xl p-6 border border-slate-200 dark:border-slate-600">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">
            {showSegmented ? "🎨 Segmented Image" : "📸 Original Image"}
          </h3>
          <button
            onClick={() => setShowSegmented(!showSegmented)}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium"
          >
            {showSegmented ? "Show Original" : "Show Segmented"}
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.img
            key={showSegmented ? "segmented" : "original"}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            src={
              showSegmented
                ? `data:image/png;base64,${result.segmentation?.segmented_image_base64}`
                : originalImage
            }
            alt={showSegmented ? "Segmented field" : "Original field"}
            className="w-full rounded-xl border-2 border-slate-200 dark:border-slate-600"
          />
        </AnimatePresence>

        {showSegmented && result.segmentation?.total_masks && (
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-3 text-center">
            Detected {result.segmentation.total_masks} segments using SAM model
          </p>
        )}
      </div>

      {/* Segmentation Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {Object.entries(segmentation).map(([key, value]) => {
          const colors = segmentationColors[key] || segmentationColors.other;
          return (
            <motion.div
              key={key}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className={`${colors.bg} rounded-xl p-4 text-center shadow-md hover:shadow-lg transition`}
            >
              <div className="text-3xl mb-2">{colors.icon}</div>
              <div className="text-sm text-slate-600 dark:text-slate-400 capitalize mb-1">
                {key}
              </div>
              <div
                className={`text-2xl font-bold ${colors.text} dark:brightness-125`}
              >
                {typeof value === "number" ? `${value.toFixed(1)}%` : value}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* AI Report Sections */}
      <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl shadow-lg rounded-2xl p-6 space-y-4 border border-slate-200 dark:border-slate-600">
        <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">
          🤖 AI Analysis Report
        </h3>

        {/* Crop Health Score */}
        {report.crop_health_score !== undefined && (
          <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/30 dark:to-blue-900/30 rounded-xl p-6 border-2 border-green-200 dark:border-green-700">
            <div className="text-sm text-slate-600 dark:text-slate-400 mb-2">
              Overall Crop Health Score
            </div>
            <div
              className={`text-5xl font-bold ${getHealthScoreColor(
                report.crop_health_score
              )} mb-3`}
            >
              {report.crop_health_score}/100
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3">
              <div
                className={`${getHealthScoreBg(
                  report.crop_health_score
                )} h-3 rounded-full transition-all duration-500`}
                style={{ width: `${report.crop_health_score}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Overview */}
        {report.overview && (
          <CollapsibleSection
            title="📋 Overview"
            isExpanded={expandedSections.overview}
            onToggle={() => toggleSection("overview")}
          >
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              {report.overview}
            </p>
          </CollapsibleSection>
        )}

        {/* Crop Health Analysis */}
        {report.crop_health_analysis && (
          <CollapsibleSection
            title="🌱 Crop Health Analysis"
            isExpanded={expandedSections.cropHealth}
            onToggle={() => toggleSection("cropHealth")}
          >
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              {report.crop_health_analysis}
            </p>
          </CollapsibleSection>
        )}

        {/* Harvest Readiness */}
        {report.harvest_readiness && (
          <CollapsibleSection
            title="🌾 Harvest Readiness"
            isExpanded={expandedSections.harvest}
            onToggle={() => toggleSection("harvest")}
          >
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              {report.harvest_readiness}
            </p>
          </CollapsibleSection>
        )}

        {/* Water Management */}
        {report.water_management && (
          <CollapsibleSection
            title="💧 Water Management"
            isExpanded={expandedSections.water}
            onToggle={() => toggleSection("water")}
          >
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              {report.water_management}
            </p>
          </CollapsibleSection>
        )}

        {/* Soil Health */}
        {report.soil_health && (
          <CollapsibleSection
            title="🏜️ Soil Health"
            isExpanded={expandedSections.soil}
            onToggle={() => toggleSection("soil")}
          >
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              {report.soil_health}
            </p>
          </CollapsibleSection>
        )}

        {/* Stress Indicators */}
        {report.stress_indicators && report.stress_indicators.length > 0 && (
          <CollapsibleSection
            title="⚠️ Stress Indicators"
            isExpanded={expandedSections.stress}
            onToggle={() => toggleSection("stress")}
          >
            <ul className="space-y-2">
              {report.stress_indicators.map((indicator, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 bg-red-50 dark:bg-red-900/30 p-3 rounded-lg"
                >
                  <span className="text-red-600 dark:text-red-400 font-bold mt-0.5">
                    ⚠️
                  </span>
                  <span className="text-slate-700 dark:text-slate-300 flex-1">
                    {indicator}
                  </span>
                </li>
              ))}
            </ul>
          </CollapsibleSection>
        )}

        {/* Recommendations */}
        {report.recommendations && report.recommendations.length > 0 && (
          <CollapsibleSection
            title="💡 Recommendations"
            isExpanded={expandedSections.recommendations}
            onToggle={() => toggleSection("recommendations")}
          >
            <ul className="space-y-2">
              {report.recommendations.map((rec, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 bg-green-50 dark:bg-green-900/30 p-3 rounded-lg"
                >
                  <span className="text-green-600 dark:text-green-400 font-bold mt-0.5">
                    ✓
                  </span>
                  <span className="text-slate-700 dark:text-slate-300 flex-1">
                    {rec}
                  </span>
                </li>
              ))}
            </ul>
          </CollapsibleSection>
        )}

        {/* Priority Actions */}
        {report.priority_actions && report.priority_actions.length > 0 && (
          <CollapsibleSection
            title="🚨 Priority Actions"
            isExpanded={expandedSections.priorities}
            onToggle={() => toggleSection("priorities")}
          >
            <ul className="space-y-2">
              {report.priority_actions.map((action, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 bg-orange-50 dark:bg-orange-900/30 p-3 rounded-lg border-l-4 border-orange-500 dark:border-orange-400"
                >
                  <span className="text-orange-600 dark:text-orange-400 font-bold mt-0.5">
                    {index + 1}.
                  </span>
                  <span className="text-slate-700 dark:text-slate-300 flex-1">
                    {action}
                  </span>
                </li>
              ))}
            </ul>
          </CollapsibleSection>
        )}

        {/* Estimated Yield Impact */}
        {report.estimated_yield_impact && (
          <CollapsibleSection
            title="📈 Estimated Yield Impact"
            isExpanded={expandedSections.yield}
            onToggle={() => toggleSection("yield")}
          >
            <div className="bg-purple-50 dark:bg-purple-900/30 p-4 rounded-lg border-2 border-purple-200 dark:border-purple-700">
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                {report.estimated_yield_impact}
              </p>
            </div>
          </CollapsibleSection>
        )}
      </div>

      {/* 🧠 AI Drone Report Section
      <div className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 backdrop-blur-xl shadow-lg rounded-2xl p-6 border-2 border-purple-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            🧠 AI Drone Report
            <span className="text-sm font-normal text-slate-600">
              (Powered by Gemini)
            </span>
          </h3>
        </div>

        {reportLoading && (
          <div className="flex flex-col items-center justify-center py-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full mb-4"
            />
            <p className="text-slate-600 font-medium">
              ⚡ Generating AI insights with Gemini...
            </p>
            <p className="text-sm text-slate-500 mt-1">
              This may take 10-20 seconds
            </p>
          </div>
        )}

        {!reportLoading && !droneReport && (
          <div className="text-center py-8 text-slate-600">
            <p>🔍 No AI report generated yet</p>
            <p className="text-sm mt-2">
              Report will be automatically generated after segmentation
            </p>
          </div>
        )}

        {!reportLoading && droneReport && (
          <CollapsibleSection
            title="📄 Full AI Analysis"
            isExpanded={expandedSections.aiReport}
            onToggle={() => toggleSection("aiReport")}
          >
            <div className="space-y-4">
              {droneReport.report ? (
                <div className="bg-white/80 p-4 rounded-lg">
                  <pre className="whitespace-pre-wrap text-sm text-slate-700 leading-relaxed font-sans">
                    {typeof droneReport.report === "string"
                      ? droneReport.report
                      : JSON.stringify(droneReport.report, null, 2)}
                  </pre>
                </div>
              ) : (
                <p className="text-slate-600 italic">
                  No report content available
                </p>
              )}

              {droneReport.metadata && (
                <div className="mt-4 pt-4 border-t border-slate-200">
                  <p className="text-xs text-slate-500 mb-2">
                    📊 Report Metadata:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {droneReport.metadata.processingTime && (
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs">
                        ⏱️ {droneReport.metadata.processingTime}
                      </span>
                    )}
                    {droneReport.metadata.model && (
                      <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs">
                        🤖 {droneReport.metadata.model}
                      </span>
                    )}
                    {droneReport.metadata.timestamp && (
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs">
                        📅 {new Date(
                          droneReport.metadata.timestamp
                        ).toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </CollapsibleSection>
        )}
      </div> */}
    </motion.div>
  );
}

// Collapsible Section Component
function CollapsibleSection({ title, isExpanded, onToggle, children }) {
  return (
    <div className="border border-slate-200 dark:border-slate-600 rounded-xl overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 transition"
      >
        <span className="font-semibold text-slate-800 dark:text-slate-100">
          {title}
        </span>
        <motion.span
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-slate-600 dark:text-slate-400"
        >
          ▼
        </motion.span>
      </button>
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="p-4 bg-white dark:bg-slate-800">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
