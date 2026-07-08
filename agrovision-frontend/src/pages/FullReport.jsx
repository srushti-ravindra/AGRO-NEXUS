import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import ReportCard, { InfoRow, ListItem } from "../components/ReportCard";
import MarkdownRenderer from "../components/MarkdownRenderer";

export default function FullReport() {
  const location = useLocation();
  const navigate = useNavigate();
  const { report, metadata, result } = location.state || {};

  const [activeTab, setActiveTab] = useState("Summary");
  const [showJson, setShowJson] = useState(false);

  useEffect(() => {
    if (!report) {
      navigate("/disease");
    }
  }, [report, navigate]);

  if (!report) {
    return null;
  }

  // ✅ CENTRALIZED DATA EXTRACTION - Single source of truth for all data paths

  // Helper: Generate keyFindings array from executiveSummary string
  const generateKeyFindings = (summaryText) => {
    if (!summaryText || typeof summaryText !== "string") return [];

    // Split by period, filter meaningful sentences (>15 chars), clean up
    const findings = summaryText
      .split(".")
      .map((s) => s.trim())
      .filter(
        (s) => s.length > 15 && !s.toLowerCase().includes("executive summary")
      )
      .slice(0, 5); // Take top 5 findings

    return findings.length > 0 ? findings : [];
  };

  const data = {
    // Top-level fields (from backend response)
    disease: result?.disease || report?.disease || "Unknown",
    confidence: result?.confidence || report?.confidence || 0,
    severity: report?.severity || "Medium",
    cropType: metadata?.cropType || report?.cropType || "Unknown",

    // Executive Summary & Key Info
    executiveSummary:
      report?.overview ||
      report?.fullReport?.agroReport?.executiveSummary ||
      "Analysis complete. Please review recommendations below.",

    // ✅ Generate keyFindings from executiveSummary string
    keyFindings:
      report?.keyFindings ||
      generateKeyFindings(report?.fullReport?.agroReport?.executiveSummary) ||
      [],

    // Action Plan & Risk
    actionPlan:
      report?.fullReport?.agroReport?.actionPlan ||
      "Follow the recommendations provided in each section.",

    riskAssessment:
      report?.fullReport?.agroReport?.riskAssessment ||
      report?.riskFactors ||
      [],

    timeline:
      report?.fullReport?.agroReport?.timeline ||
      "Follow the application schedules in the fertilizer section.",

    // Treatment
    chemicalTreatment: report?.chemicalTreatment || [],
    organicTreatment: report?.organicTreatment || [],

    // Soil - ✅ Use fertilizerRecommendation.recommendations & soilStatus
    soilRecommendations:
      report?.fullReport?.fertilizerRecommendation?.recommendations ||
      report?.fullReport?.fertilizerRecommendation?.soilStatus ||
      report?.soilInsights?.recommendations ||
      [],

    // Fertilizer - ✅ All fields from fertilizerRecommendation
    npk:
      report?.fullReport?.fertilizerRecommendation?.npkRecommendation || null,
    organicAlternatives:
      report?.fullReport?.fertilizerRecommendation?.organicAlternatives || [],
    applicationSchedule:
      report?.fullReport?.fertilizerRecommendation?.applicationSchedule || [],
    fertilizerCost:
      report?.fullReport?.fertilizerRecommendation?.estimatedCost || "N/A",
    fertilizerWarnings:
      report?.fullReport?.fertilizerRecommendation?.warnings || [],
    fertilizerRecommendations:
      report?.fullReport?.fertilizerRecommendation?.recommendations || [],

    // ✅ fertilizerPlan - join recommendations with newlines
    fertilizerPlan: (() => {
      const recs =
        report?.fullReport?.fertilizerRecommendation?.recommendations;
      if (Array.isArray(recs) && recs.length > 0) {
        return recs.join("\n");
      }
      return report?.fertilizerPlan || "No fertilizer plan available";
    })(),

    // Weather
    weatherCurrent:
      report?.weatherAdvisory?.currentConditions ||
      report?.fullReport?.weatherAdvisory?.currentConditions ||
      "Weather data unavailable",

    weatherForecast: report?.fullReport?.weatherAdvisory?.forecast || "",

    weatherRecommendations:
      report?.weatherAdvisory?.recommendations ||
      report?.fullReport?.weatherAdvisory?.advisories ||
      [],

    weatherPestRisk: report?.fullReport?.weatherAdvisory?.pestRisk || "N/A",
    weatherDiseaseRisk:
      report?.fullReport?.weatherAdvisory?.diseaseRisk || "N/A",
    weatherIrrigation: report?.fullReport?.weatherAdvisory?.irrigation || "",

    // Pests
    pestRiskLevel: report?.fullReport?.pestPrediction?.riskLevel || "N/A",
    pestEstimatedLoss:
      report?.fullReport?.pestPrediction?.estimatedLoss || "N/A",
    pestCommonPests: report?.fullReport?.pestPrediction?.commonPests || [],
    pestIPMStrategy: report?.fullReport?.pestPrediction?.ipmStrategy || "",
    pestMonitoring: report?.fullReport?.pestPrediction?.monitoring || "",
    pestPreventive:
      report?.fullReport?.pestPrediction?.preventiveMeasures || [],
    pestSeasonalRisks: report?.fullReport?.pestPrediction?.seasonalRisks || "",
    pestCostEstimate: report?.fullReport?.pestPrediction?.costEstimate || "N/A",

    // Yield
    yieldExpectedLoss:
      report?.yieldImpact?.expectedLoss ||
      report?.fullReport?.yieldPrediction?.healthImpact?.diseaseImpact ||
      "N/A",

    yieldWithTreatment:
      report?.yieldImpact?.withTreatment ||
      report?.fullReport?.yieldPrediction?.healthImpact?.managementImpact ||
      "N/A",

    yieldRecommendations:
      report?.yieldImpact?.recommendations ||
      report?.fullReport?.yieldPrediction?.recommendations ||
      [],

    yieldPrediction:
      report?.fullReport?.yieldPrediction?.yieldPrediction || "N/A",
    yieldFactors: report?.fullReport?.yieldPrediction?.factors || "",
    yieldHealthImpact: report?.fullReport?.yieldPrediction?.healthImpact || "",
    yieldComparison:
      report?.fullReport?.yieldPrediction?.comparisonWithAverage || "",
    yieldImprovements: report?.fullReport?.yieldPrediction?.improvements || [],

    // Economy
    economicProjection:
      report?.fullReport?.agroReport?.economicProjection || "",
    economicAnalysis:
      report?.fullReport?.yieldPrediction?.economicAnalysis || "",
    marketInsights: report?.fullReport?.yieldPrediction?.marketInsights || "",

    // Sustainability
    sustainabilityRecs:
      report?.fullReport?.agroReport?.sustainabilityRecommendations || [],
    nextReviewDate: report?.fullReport?.agroReport?.nextReviewDate || "N/A",
    contactAdvice:
      report?.fullReport?.agroReport?.contactAdvice ||
      "Contact your local agricultural extension office for personalized guidance.",
  };

  const tabs = [
    "Summary",
    "Soil",
    "Fertilizer",
    "Weather",
    "Pests",
    "Economy",
    "Yield",
    "Sustainability",
    "Full JSON",
  ];

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    alert(
      "PDF download functionality can be implemented using jsPDF or similar library"
    );
    // Implementation would use jsPDF or html2pdf.js
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50 to-emerald-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <Navbar />

      <section className="py-20 px-6 pt-32">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <h1 className="text-5xl font-bold tracking-tight text-slate-800 dark:text-slate-100 mb-4">
              Full Agricultural Report
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl mx-auto">
              Detailed AI insights for your farm
            </p>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-wrap items-center justify-between mb-6 gap-4"
          >
            <button
              onClick={() => navigate("/disease")}
              className="flex items-center gap-2 text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 font-semibold transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
                  clipRule="evenodd"
                />
              </svg>
              Back to Analysis
            </button>

            <div className="flex gap-3">
              <button
                onClick={handlePrint}
                className="px-4 py-2 bg-white dark:bg-slate-700 border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-100 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-600 transition font-medium shadow-sm"
              >
                🖨️ Print
              </button>
              <button
                onClick={handleDownloadPDF}
                className="px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:from-green-700 hover:to-emerald-700 transition font-medium shadow-lg"
              >
                📥 Download PDF
              </button>
            </div>
          </motion.div>

          {/* Tabs */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl shadow-lg p-2 mb-8 overflow-x-auto border border-slate-200 dark:border-slate-600"
          >
            <div className="flex gap-2 min-w-max">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    if (tab === "Full JSON") {
                      setShowJson(true);
                    } else {
                      setShowJson(false);
                    }
                  }}
                  className={`px-4 py-2 rounded-xl font-medium transition-all ${
                    activeTab === tab
                      ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-md"
                      : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </motion.div>

          {/* JSON Viewer */}
          {showJson && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mb-8"
            >
              <ReportCard
                title="Full Report JSON"
                icon="📄"
                gradient="from-gray-50 to-slate-100"
              >
                <pre className="bg-slate-900 dark:bg-slate-950 text-green-400 dark:text-green-300 p-4 rounded-xl overflow-x-auto text-xs font-mono max-h-96 overflow-y-auto border border-slate-700">
                  {JSON.stringify(report?.fullReport, null, 2)}
                </pre>
              </ReportCard>
            </motion.div>
          )}

          {/* Report Content */}
          {!showJson && (
            <>
              {/* Summary Tab */}
              {activeTab === "Summary" && (
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Executive Summary */}
                  <ReportCard
                    title="Executive Summary"
                    icon="📊"
                    gradient="from-blue-50 to-indigo-50"
                  >
                    <MarkdownRenderer
                      text={
                        typeof data.executiveSummary === "string"
                          ? data.executiveSummary
                          : data.executiveSummary?.overallHealth ||
                            data.executiveSummary?.summary ||
                            "No executive summary available."
                      }
                    />
                  </ReportCard>

                  {/* Key Findings */}
                  {/* <ReportCard
                    title="Key Findings"
                    icon="🔍"
                    gradient="from-purple-50 to-pink-50"
                  >
                    {data.keyFindings?.length > 0 ? (
                      <ul className="space-y-2">
                        {data.keyFindings.map((finding, idx) => (
                          <ListItem key={idx} text={finding} type="info" />
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-slate-600 italic">
                        No key findings available.
                      </p>
                    )}
                  </ReportCard> */}

                  {/* Disease Diagnosis */}
                  <ReportCard
                    title="Disease Diagnosis"
                    icon="🔬"
                    gradient="from-red-50 to-rose-50"
                  >
                    <InfoRow label="Disease" value={data.disease} />
                    <InfoRow
                      label="Confidence"
                      value={`${(data.confidence * 100).toFixed(1)}%`}
                      valueColor="text-green-600"
                    />
                    <InfoRow
                      label="Severity"
                      value={data.severity}
                      valueColor="text-amber-600"
                    />
                    <InfoRow label="Crop Type" value={data.cropType} />
                    <InfoRow
                      label="Field Area"
                      value={`${metadata?.area || 0} hectares`}
                    />
                  </ReportCard>

                  {/* Action Plan */}
                  <ReportCard
                    title="Action Plan"
                    icon="📋"
                    gradient="from-green-50 to-emerald-50"
                  >
                    <MarkdownRenderer text={data.actionPlan} />
                  </ReportCard>

                  {/* Risk Assessment */}
                  <ReportCard
                    title="Risk Assessment"
                    icon="⚠️"
                    gradient="from-amber-50 to-orange-50"
                  >
                    {Array.isArray(data.riskAssessment) &&
                    data.riskAssessment.length > 0 ? (
                      <ul className="space-y-2">
                        {data.riskAssessment.map((risk, idx) => (
                          <ListItem key={idx} text={risk} type="alert" />
                        ))}
                      </ul>
                    ) : typeof data.riskAssessment === "string" ? (
                      <MarkdownRenderer text={data.riskAssessment} />
                    ) : (
                      <p className="text-sm text-slate-600 italic">
                        No risk assessment available.
                      </p>
                    )}
                  </ReportCard>

                  {/* Timeline */}
                  <ReportCard
                    title="Timeline"
                    icon="📅"
                    gradient="from-teal-50 to-cyan-50"
                  >
                    <MarkdownRenderer text={data.timeline} />
                  </ReportCard>
                </div>
              )}

              {/* Soil Tab */}
              {activeTab === "Soil" && (
                <div className="grid lg:grid-cols-2 gap-8">
                  <ReportCard
                    title="Soil Insights"
                    icon="🌱"
                    gradient="from-emerald-50 to-green-50"
                  >
                    {Array.isArray(data.soilRecommendations) &&
                    data.soilRecommendations.length > 0 ? (
                      <ul className="space-y-2">
                        {data.soilRecommendations.map((rec, idx) => (
                          <ListItem key={idx} text={rec} type="check" />
                        ))}
                      </ul>
                    ) : typeof data.soilRecommendations === "string" ? (
                      <MarkdownRenderer text={data.soilRecommendations} />
                    ) : (
                      <p className="text-sm text-slate-600 italic">
                        No soil insights available.
                      </p>
                    )}
                  </ReportCard>

                  <ReportCard
                    title="Soil Data"
                    icon="📊"
                    gradient="from-blue-50 to-sky-50"
                  >
                    <InfoRow label="pH Level" value={metadata?.ph || "N/A"} />
                    <InfoRow
                      label="Nitrogen (N)"
                      value={`${metadata?.nitrogen || 0} ppm`}
                    />
                    <InfoRow
                      label="Phosphorus (P)"
                      value={`${metadata?.phosphorus || 0} ppm`}
                    />
                    <InfoRow
                      label="Potassium (K)"
                      value={`${metadata?.potassium || 0} ppm`}
                    />
                    <InfoRow
                      label="Sulphur (S)"
                      value={`${metadata?.sulphur || 0} ppm`}
                    />
                    <InfoRow
                      label="Zinc (Zn)"
                      value={`${metadata?.zinc || 0} ppm`}
                    />
                    <InfoRow
                      label="Iron (Fe)"
                      value={`${metadata?.iron || 0} ppm`}
                    />
                  </ReportCard>
                </div>
              )}

              {/* Fertilizer Tab */}
              {activeTab === "Fertilizer" && (
                <div className="grid lg:grid-cols-2 gap-8">
                  <ReportCard
                    title="Fertilizer Plan"
                    icon="🧪"
                    gradient="from-yellow-50 to-amber-50"
                  >
                    <div className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                      {data.fertilizerPlan ||
                        (Array.isArray(data.fertilizerRecommendations) &&
                        data.fertilizerRecommendations.length > 0
                          ? data.fertilizerRecommendations.join("\n")
                          : "No fertilizer plan available.")}
                    </div>
                  </ReportCard>

                  <ReportCard
                    title="NPK Recommendation"
                    icon="⚗️"
                    gradient="from-lime-50 to-green-50"
                  >
                    {data.npk ? (
                      <>
                        <InfoRow
                          label="Nitrogen (N)"
                          value={data.npk.n || "N/A"}
                        />
                        <InfoRow
                          label="Phosphorus (P)"
                          value={data.npk.p || "N/A"}
                        />
                        <InfoRow
                          label="Potassium (K)"
                          value={data.npk.k || "N/A"}
                        />
                        <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-600">
                          <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-2">
                            Organic Alternatives:
                          </p>
                          {data.organicAlternatives?.length > 0 ? (
                            <ul className="space-y-1">
                              {data.organicAlternatives.map((alt, idx) => (
                                <ListItem key={idx} text={alt} type="check" />
                              ))}
                            </ul>
                          ) : (
                            <p className="text-sm text-slate-500 dark:text-slate-400 italic">
                              No alternatives available.
                            </p>
                          )}
                        </div>
                      </>
                    ) : (
                      <p className="text-sm text-slate-600 dark:text-slate-400 italic">
                        No NPK recommendation available.
                      </p>
                    )}
                  </ReportCard>

                  <ReportCard
                    title="Application Schedule"
                    icon="📅"
                    gradient="from-orange-50 to-red-50"
                  >
                    {data.applicationSchedule?.length > 0 ? (
                      <ul className="space-y-2">
                        {data.applicationSchedule.map((step, idx) => (
                          <ListItem key={idx} text={step} type="default" />
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-slate-600 dark:text-slate-400 italic">
                        No application schedule available.
                      </p>
                    )}
                  </ReportCard>

                  <ReportCard
                    title="Cost & Warnings"
                    icon="💰"
                    gradient="from-rose-50 to-pink-50"
                  >
                    <InfoRow
                      label="Estimated Cost"
                      value={data.fertilizerCost}
                      valueColor="text-green-600"
                    />
                    {data.fertilizerWarnings?.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-600">
                        <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-2">
                          Warnings:
                        </p>
                        <ul className="space-y-1">
                          {data.fertilizerWarnings.map((warning, idx) => (
                            <ListItem key={idx} text={warning} type="alert" />
                          ))}
                        </ul>
                      </div>
                    )}
                  </ReportCard>
                </div>
              )}

              {/* Weather Tab */}
              {activeTab === "Weather" && (
                <div className="grid lg:grid-cols-2 gap-8">
                  <ReportCard
                    title="Weather Advisory"
                    icon="🌤️"
                    gradient="from-sky-50 to-blue-50"
                  >
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase mb-1">
                          Current Conditions
                        </p>
                        <MarkdownRenderer text={data.weatherCurrent} />
                      </div>
                      {data.weatherForecast && (
                        <div>
                          <p className="text-xs font-semibold text-slate-500 uppercase mb-1">
                            Forecast
                          </p>
                          <MarkdownRenderer text={data.weatherForecast} />
                        </div>
                      )}
                    </div>
                  </ReportCard>

                  <ReportCard
                    title="Recommendations"
                    icon="💡"
                    gradient="from-indigo-50 to-purple-50"
                  >
                    {data.weatherRecommendations?.length > 0 ? (
                      <ul className="space-y-2">
                        {data.weatherRecommendations.map((rec, idx) => (
                          <ListItem key={idx} text={rec} type="check" />
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-slate-600 italic">
                        No weather recommendations available.
                      </p>
                    )}
                  </ReportCard>

                  <ReportCard
                    title="Risk Levels"
                    icon="⚡"
                    gradient="from-amber-50 to-yellow-50"
                  >
                    <InfoRow
                      label="Pest Risk"
                      value={data.weatherPestRisk}
                      valueColor="text-amber-600"
                    />
                    <InfoRow
                      label="Disease Risk"
                      value={data.weatherDiseaseRisk}
                      valueColor="text-red-600"
                    />
                  </ReportCard>

                  <ReportCard
                    title="Irrigation Advice"
                    icon="💧"
                    gradient="from-cyan-50 to-teal-50"
                  >
                    <MarkdownRenderer
                      text={
                        data.weatherIrrigation ||
                        "No irrigation advice available."
                      }
                    />
                  </ReportCard>
                </div>
              )}

              {/* Pests Tab */}
              {activeTab === "Pests" && (
                <div className="grid lg:grid-cols-2 gap-8">
                  <ReportCard
                    title="Pest Prediction"
                    icon="🐛"
                    gradient="from-red-50 to-orange-50"
                  >
                    <InfoRow
                      label="Risk Level"
                      value={data.pestRiskLevel}
                      valueColor="text-red-600"
                    />
                    <InfoRow
                      label="Estimated Loss"
                      value={data.pestEstimatedLoss}
                      valueColor="text-amber-600"
                    />
                    <div className="mt-4 pt-4 border-t border-slate-200">
                      <p className="text-sm text-slate-600 font-medium mb-2">
                        Common Pests:
                      </p>
                      {data.pestCommonPests?.length > 0 ? (
                        <ul className="space-y-1">
                          {data.pestCommonPests.map((pest, idx) => (
                            <ListItem key={idx} text={pest} type="alert" />
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-slate-500 italic">
                          No pest data available.
                        </p>
                      )}
                    </div>
                  </ReportCard>

                  <ReportCard
                    title="IPM Strategy"
                    icon="🛡️"
                    gradient="from-green-50 to-lime-50"
                  >
                    <MarkdownRenderer
                      text={
                        data.pestIPMStrategy || "No IPM strategy available."
                      }
                      className="mb-4"
                    />
                    {data.pestMonitoring && (
                      <div className="pt-4 border-t border-slate-200">
                        <p className="text-xs font-semibold text-slate-500 uppercase mb-1">
                          Monitoring Advice
                        </p>
                        <MarkdownRenderer text={data.pestMonitoring} />
                      </div>
                    )}
                  </ReportCard>

                  <ReportCard
                    title="Preventive Measures"
                    icon="🔒"
                    gradient="from-blue-50 to-cyan-50"
                  >
                    {data.pestPreventive?.length > 0 ? (
                      <ul className="space-y-2">
                        {data.pestPreventive.map((measure, idx) => (
                          <ListItem key={idx} text={measure} type="check" />
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-slate-600 italic">
                        No preventive measures available.
                      </p>
                    )}
                  </ReportCard>

                  <ReportCard
                    title="Seasonal Risks"
                    icon="🌦️"
                    gradient="from-purple-50 to-pink-50"
                  >
                    <MarkdownRenderer
                      text={
                        data.pestSeasonalRisks ||
                        "No seasonal risk data available."
                      }
                    />
                  </ReportCard>
                </div>
              )}

              {/* Economy Tab */}
              {activeTab === "Economy" && (
                <div className="grid lg:grid-cols-2 gap-8">
                  <ReportCard
                    title="Economic Projection"
                    icon="💰"
                    gradient="from-emerald-50 to-green-50"
                  >
                    <MarkdownRenderer
                      text={
                        data.economicProjection ||
                        "No economic projection available."
                      }
                    />
                  </ReportCard>

                  <ReportCard
                    title="Economic Analysis"
                    icon="📈"
                    gradient="from-blue-50 to-indigo-50"
                  >
                    <MarkdownRenderer
                      text={
                        data.economicAnalysis ||
                        "No economic analysis available."
                      }
                    />
                  </ReportCard>

                  <ReportCard
                    title="Market Insights"
                    icon="🏪"
                    gradient="from-purple-50 to-pink-50"
                  >
                    <MarkdownRenderer
                      text={
                        data.marketInsights || "No market insights available."
                      }
                    />
                  </ReportCard>

                  <ReportCard
                    title="Cost Estimate"
                    icon="💵"
                    gradient="from-amber-50 to-orange-50"
                  >
                    <InfoRow
                      label="Fertilizer Cost"
                      value={data.fertilizerCost}
                      valueColor="text-green-600"
                    />
                    <InfoRow
                      label="Pest Control Cost"
                      value={data.pestCostEstimate}
                      valueColor="text-green-600"
                    />
                  </ReportCard>
                </div>
              )}

              {/* Yield Tab */}
              {activeTab === "Yield" && (
                <div className="grid lg:grid-cols-2 gap-8">
                  <ReportCard
                    title="Yield Impact"
                    icon="🌾"
                    gradient="from-yellow-50 to-amber-50"
                  >
                    <InfoRow
                      label="Expected Loss"
                      value={data.yieldExpectedLoss}
                      valueColor="text-red-600"
                    />
                    <InfoRow
                      label="With Treatment"
                      value={data.yieldWithTreatment}
                      valueColor="text-green-600"
                    />
                    {data.yieldRecommendations?.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-slate-200">
                        <p className="text-sm text-slate-600 font-medium mb-2">
                          Recommendations:
                        </p>
                        <ul className="space-y-1">
                          {data.yieldRecommendations.map((rec, idx) => (
                            <ListItem key={idx} text={rec} type="check" />
                          ))}
                        </ul>
                      </div>
                    )}
                  </ReportCard>

                  <ReportCard
                    title="Yield Prediction"
                    icon="📊"
                    gradient="from-green-50 to-emerald-50"
                  >
                    <InfoRow
                      label="Predicted Yield"
                      value={data.yieldPrediction}
                    />
                    <div className="mt-4">
                      <p className="text-xs font-semibold text-slate-500 uppercase mb-2">
                        Factors Affecting Yield
                      </p>
                      <MarkdownRenderer
                        text={
                          data.yieldFactors || "No factor analysis available."
                        }
                      />
                    </div>
                  </ReportCard>

                  <ReportCard
                    title="Health Impact"
                    icon="🩺"
                    gradient="from-red-50 to-rose-50"
                  >
                    <MarkdownRenderer
                      text={
                        typeof data.yieldHealthImpact === "string"
                          ? data.yieldHealthImpact
                          : JSON.stringify(data.yieldHealthImpact) ||
                            "No health impact data available."
                      }
                    />
                  </ReportCard>

                  <ReportCard
                    title="Comparison & Improvements"
                    icon="📉"
                    gradient="from-indigo-50 to-purple-50"
                  >
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase mb-1">
                          Comparison with Average
                        </p>
                        <MarkdownRenderer
                          text={
                            data.yieldComparison ||
                            "No comparison data available."
                          }
                        />
                      </div>
                      {data.yieldImprovements?.length > 0 && (
                        <div>
                          <p className="text-xs font-semibold text-slate-500 uppercase mb-2">
                            Suggested Improvements
                          </p>
                          <ul className="space-y-1">
                            {data.yieldImprovements.map((imp, idx) => (
                              <ListItem key={idx} text={imp} type="check" />
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </ReportCard>
                </div>
              )}

              {/* Sustainability Tab */}
              {activeTab === "Sustainability" && (
                <div className="grid lg:grid-cols-2 gap-8">
                  <ReportCard
                    title="Sustainability Recommendations"
                    icon="♻️"
                    gradient="from-green-50 to-emerald-50"
                  >
                    {data.sustainabilityRecs?.length > 0 ? (
                      <ul className="space-y-2">
                        {data.sustainabilityRecs.map((rec, idx) => (
                          <ListItem key={idx} text={rec} type="check" />
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-slate-600 italic">
                        No sustainability recommendations available.
                      </p>
                    )}
                  </ReportCard>

                  <ReportCard
                    title="Organic Treatment"
                    icon="🌿"
                    gradient="from-lime-50 to-green-50"
                  >
                    {Array.isArray(data.organicTreatment) &&
                    data.organicTreatment.length > 0 ? (
                      <ul className="space-y-2">
                        {data.organicTreatment.map((treatment, idx) => (
                          <ListItem key={idx} text={treatment} type="check" />
                        ))}
                      </ul>
                    ) : (
                      <MarkdownRenderer
                        text={
                          typeof data.organicTreatment === "string"
                            ? data.organicTreatment
                            : "No organic treatment recommendations available."
                        }
                      />
                    )}
                  </ReportCard>

                  <ReportCard
                    title="Chemical Treatment"
                    icon="⚗️"
                    gradient="from-amber-50 to-orange-50"
                  >
                    {Array.isArray(data.chemicalTreatment) &&
                    data.chemicalTreatment.length > 0 ? (
                      <ul className="space-y-2">
                        {data.chemicalTreatment.map((treatment, idx) => (
                          <ListItem key={idx} text={treatment} type="default" />
                        ))}
                      </ul>
                    ) : (
                      <MarkdownRenderer
                        text={
                          typeof data.chemicalTreatment === "string"
                            ? data.chemicalTreatment
                            : "No chemical treatment recommendations available."
                        }
                      />
                    )}
                  </ReportCard>

                  <ReportCard
                    title="Next Steps & Contact"
                    icon="📞"
                    gradient="from-blue-50 to-cyan-50"
                  >
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase mb-1">
                          Next Review Date
                        </p>
                        <p className="text-sm text-slate-700 font-medium">
                          {data.nextReviewDate}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase mb-1">
                          Contact Advice
                        </p>
                        <MarkdownRenderer text={data.contactAdvice} />
                      </div>
                    </div>
                  </ReportCard>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
