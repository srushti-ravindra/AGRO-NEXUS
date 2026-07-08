import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect } from "react";
import Navbar from "../components/Navbar";
import ReportCard, { InfoRow, ListItem } from "../components/ReportCard";

export default function DiseaseReport() {
  const location = useLocation();
  const navigate = useNavigate();
  const { report, metadata, result } = location.state || {};

  useEffect(() => {
    if (!report) {
      navigate("/disease");
    }
  }, [report, navigate]);

  if (!report) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50 to-emerald-50">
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
            <h1 className="text-5xl font-bold tracking-tight text-slate-800 mb-4">
              Disease Analysis Report
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
              Comprehensive insights and recommendations for your crop
            </p>
          </motion.div>

          {/* Back Button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => navigate("/disease")}
            className="mb-6 flex items-center gap-2 text-green-600 hover:text-green-700 font-semibold transition"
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
          </motion.button>

          {/* Report Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Diagnosis Card */}
            <ReportCard
              title="Disease Diagnosis"
              icon="🔬"
              gradient="from-red-50 to-rose-50"
            >
              <InfoRow label="Disease" value={result?.disease || "N/A"} />
              <InfoRow
                label="Confidence"
                value={`${((result?.confidence || 0) * 100).toFixed(1)}%`}
                valueColor="text-green-600"
              />
              <InfoRow
                label="Severity"
                value={report.severity || "Medium"}
                valueColor="text-amber-600"
              />
              <InfoRow label="Crop Type" value={metadata?.cropType || "N/A"} />
              <InfoRow
                label="Field Area"
                value={`${metadata?.area || 0} hectares`}
              />
            </ReportCard>

            {/* Overview Card */}
            <ReportCard
              title="Overview"
              icon="📋"
              gradient="from-blue-50 to-indigo-50"
            >
              <p className="text-sm text-slate-700 leading-relaxed">
                {report.overview ||
                  "This report provides comprehensive analysis of the detected disease, including treatment options, soil recommendations, and yield impact assessment."}
              </p>
              {report.keyFindings && report.keyFindings.length > 0 && (
                <div className="mt-4">
                  <h4 className="text-sm font-bold text-slate-700 mb-2">
                    Key Findings:
                  </h4>
                  <div className="space-y-1">
                    {report.keyFindings.map((finding, idx) => (
                      <ListItem key={idx} text={finding} type="info" />
                    ))}
                  </div>
                </div>
              )}
            </ReportCard>

            {/* Chemical Treatment */}
            <ReportCard
              title="Chemical Treatment"
              icon="💊"
              gradient="from-purple-50 to-pink-50"
            >
              {report.chemicalTreatment ? (
                <div className="space-y-3">
                  {Array.isArray(report.chemicalTreatment) ? (
                    report.chemicalTreatment.map((treatment, idx) => (
                      <div
                        key={idx}
                        className="bg-white/50 p-3 rounded-lg border border-purple-200"
                      >
                        <ListItem text={treatment} type="check" />
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-slate-700">
                      {report.chemicalTreatment}
                    </p>
                  )}
                </div>
              ) : (
                <p className="text-sm text-slate-500">
                  No chemical treatment recommendations available
                </p>
              )}
            </ReportCard>

            {/* Organic Treatment */}
            <ReportCard
              title="Organic Treatment"
              icon="🌱"
              gradient="from-green-50 to-emerald-50"
            >
              {report.organicTreatment ? (
                <div className="space-y-3">
                  {Array.isArray(report.organicTreatment) ? (
                    report.organicTreatment.map((treatment, idx) => (
                      <div
                        key={idx}
                        className="bg-white/50 p-3 rounded-lg border border-green-200"
                      >
                        <ListItem text={treatment} type="check" />
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-slate-700">
                      {report.organicTreatment}
                    </p>
                  )}
                </div>
              ) : (
                <p className="text-sm text-slate-500">
                  No organic treatment recommendations available
                </p>
              )}
            </ReportCard>

            {/* Weather Advisory */}
            {report.weatherAdvisory && (
              <ReportCard
                title="Weather Insights"
                icon="🌤️"
                gradient="from-sky-50 to-blue-50"
              >
                <div className="space-y-2">
                  {typeof report.weatherAdvisory === "string" ? (
                    <p className="text-sm text-slate-700">
                      {report.weatherAdvisory}
                    </p>
                  ) : (
                    <>
                      {report.weatherAdvisory.currentConditions && (
                        <div>
                          <h4 className="text-sm font-bold text-slate-700 mb-1">
                            Current Conditions:
                          </h4>
                          <p className="text-sm text-slate-600">
                            {report.weatherAdvisory.currentConditions}
                          </p>
                        </div>
                      )}
                      {report.weatherAdvisory.recommendations &&
                        Array.isArray(
                          report.weatherAdvisory.recommendations
                        ) && (
                          <div>
                            <h4 className="text-sm font-bold text-slate-700 mb-1">
                              Recommendations:
                            </h4>
                            {report.weatherAdvisory.recommendations.map(
                              (rec, idx) => (
                                <ListItem key={idx} text={rec} type="info" />
                              )
                            )}
                          </div>
                        )}
                    </>
                  )}
                </div>
              </ReportCard>
            )}

            {/* Soil Insights */}
            {report.soilInsights && (
              <ReportCard
                title="Soil Analysis"
                icon="🌍"
                gradient="from-amber-50 to-orange-50"
              >
                <div className="space-y-2">
                  {typeof report.soilInsights === "string" ? (
                    <p className="text-sm text-slate-700">
                      {report.soilInsights}
                    </p>
                  ) : (
                    <>
                      <InfoRow
                        label="pH Level"
                        value={metadata?.ph || "N/A"}
                        valueColor={
                          metadata?.ph >= 6 && metadata?.ph <= 7.5
                            ? "text-green-600"
                            : "text-amber-600"
                        }
                      />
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
                      {report.soilInsights.recommendations && (
                        <div className="mt-3 space-y-1">
                          {report.soilInsights.recommendations.map(
                            (rec, idx) => (
                              <ListItem key={idx} text={rec} type="check" />
                            )
                          )}
                        </div>
                      )}
                    </>
                  )}
                </div>
              </ReportCard>
            )}

            {/* Fertilizer Recommendations */}
            {report.fertilizerPlan && (
              <ReportCard
                title="Fertilizer Plan"
                icon="🧪"
                gradient="from-teal-50 to-cyan-50"
              >
                <div className="space-y-3">
                  {Array.isArray(report.fertilizerPlan) ? (
                    report.fertilizerPlan.map((plan, idx) => (
                      <div
                        key={idx}
                        className="bg-white/50 p-3 rounded-lg border border-teal-200"
                      >
                        <ListItem text={plan} type="check" />
                      </div>
                    ))
                  ) : typeof report.fertilizerPlan === "object" ? (
                    <>
                      {report.fertilizerPlan.nitrogen && (
                        <InfoRow
                          label="Nitrogen (N)"
                          value={`${report.fertilizerPlan.nitrogen} kg/ha`}
                        />
                      )}
                      {report.fertilizerPlan.phosphorus && (
                        <InfoRow
                          label="Phosphorus (P)"
                          value={`${report.fertilizerPlan.phosphorus} kg/ha`}
                        />
                      )}
                      {report.fertilizerPlan.potassium && (
                        <InfoRow
                          label="Potassium (K)"
                          value={`${report.fertilizerPlan.potassium} kg/ha`}
                        />
                      )}
                    </>
                  ) : (
                    <p className="text-sm text-slate-700">
                      {report.fertilizerPlan}
                    </p>
                  )}
                </div>
              </ReportCard>
            )}

            {/* Risk Factors */}
            {report.riskFactors && (
              <ReportCard
                title="Risk Assessment"
                icon="⚠️"
                gradient="from-yellow-50 to-amber-50"
              >
                <div className="space-y-2">
                  {Array.isArray(report.riskFactors) ? (
                    report.riskFactors.map((risk, idx) => (
                      <div
                        key={idx}
                        className="bg-white/50 p-3 rounded-lg border border-amber-200"
                      >
                        <ListItem text={risk} type="alert" />
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-slate-700">
                      {report.riskFactors}
                    </p>
                  )}
                </div>
              </ReportCard>
            )}

            {/* Yield Impact */}
            {report.yieldImpact && (
              <ReportCard
                title="Yield Impact"
                icon="📊"
                gradient="from-indigo-50 to-purple-50"
              >
                <div className="space-y-3">
                  {typeof report.yieldImpact === "string" ? (
                    <p className="text-sm text-slate-700">
                      {report.yieldImpact}
                    </p>
                  ) : (
                    <>
                      {report.yieldImpact.expectedLoss && (
                        <InfoRow
                          label="Expected Loss"
                          value={report.yieldImpact.expectedLoss}
                          valueColor="text-red-600"
                        />
                      )}
                      {report.yieldImpact.withTreatment && (
                        <InfoRow
                          label="With Treatment"
                          value={report.yieldImpact.withTreatment}
                          valueColor="text-green-600"
                        />
                      )}
                      {report.yieldImpact.recommendations && (
                        <div className="mt-2 space-y-1">
                          {report.yieldImpact.recommendations.map(
                            (rec, idx) => (
                              <ListItem key={idx} text={rec} type="info" />
                            )
                          )}
                        </div>
                      )}
                    </>
                  )}
                </div>
              </ReportCard>
            )}
          </div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-12 flex justify-center gap-4"
          >
            <button
              onClick={() => navigate("/disease")}
              className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:from-green-700 hover:to-emerald-700 transition-all duration-300"
            >
              New Analysis
            </button>
            <button
              onClick={() => window.print()}
              className="px-8 py-4 bg-white text-slate-700 font-semibold rounded-xl shadow-lg hover:shadow-xl border border-slate-300 hover:border-slate-400 transition-all duration-300"
            >
              Print Report
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
