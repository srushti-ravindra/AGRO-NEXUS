const geminiService = require("../services/gemini.service");

/**
 * Safe extraction helper - returns fallback when path doesn't exist
 */
function safeGet(obj, path, fallback = null) {
  try {
    const keys = path.split(".");
    let result = obj;
    for (const key of keys) {
      if (result === null || result === undefined) return fallback;
      result = result[key];
    }
    return result !== undefined && result !== null ? result : fallback;
  } catch (error) {
    return fallback;
  }
}

/**
 * Safe array extraction - ensures result is always an array
 */
function safeArray(value, fallback = []) {
  if (Array.isArray(value)) return value;
  if (typeof value === "string") return [value];
  if (value && typeof value === "object") {
    // Try to extract array from common nested structures
    if (value.items) return safeArray(value.items, fallback);
    if (value.list) return safeArray(value.list, fallback);
    // Convert object values to array
    return Object.values(value).filter((v) => v);
  }
  return fallback;
}

/**
 * Safe string extraction - handles both string and object types
 */
function safeString(value, fallback = "No data available") {
  if (typeof value === "string" && value.trim()) return value.trim();
  if (value && typeof value === "object") {
    // Try common text fields
    return value.text || value.description || value.summary || fallback;
  }
  return fallback;
}

/**
 * Format organic alternatives flexibly
 */
function formatOrganicAlternatives(alternatives) {
  if (!alternatives) return [];
  const arr = safeArray(alternatives, []);
  return arr.map((alt) => {
    if (typeof alt === "string") return alt;
    if (typeof alt === "object") {
      const name = alt.name || alt.type || "Alternative";
      const benefits = alt.benefits || alt.description || "";
      return benefits ? `${name}: ${benefits}` : name;
    }
    return String(alt);
  });
}

/**
 * Generate comprehensive disease report using Gemini AI
 */
exports.generateDiseaseReport = async (req, res) => {
  try {
    const {
      disease,
      confidence,
      cropType,
      nutrients,
      soilPh,
      fieldArea,
      lat,
      lon,
    } = req.body;

    // Validate required fields
    if (!disease || !cropType) {
      return res.status(400).json({
        success: false,
        message: "Disease and crop type are required",
      });
    }

    // Prepare field data for Gemini services
    const fieldData = {
      cropType,
      area: fieldArea || 1.0,
      ph: soilPh || 7.0,
      nitrogen: nutrients?.nitrogen || 0,
      phosphorus: nutrients?.phosphorus || 0,
      potassium: nutrients?.potassium || 0,
      lat: lat || 0,
      lon: lon || 0,
    };

    // Prepare leaf analysis data
    const leafAnalysis = {
      disease,
      confidence,
      severity: confidence > 0.8 ? "High" : confidence > 0.5 ? "Medium" : "Low",
    };

    // Call all Gemini services in parallel
    const [
      fertilizerRecommendation,
      weatherAdvisory,
      pestPrediction,
      yieldPrediction,
    ] = await Promise.all([
      geminiService.getFertilizerRecommendation(fieldData, leafAnalysis),
      geminiService.getWeatherAdvisory(lat, lon, cropType),
      geminiService.getPestPredictions(lat, lon, cropType),
      geminiService.getYieldPrediction(fieldData, leafAnalysis),
    ]);

    // Generate final comprehensive report
    const reportContext = {
      leafAnalysis,
      fertilizerRecommendation,
      weatherAdvisory,
      pestPrediction,
      yieldPrediction,
      fieldData,
    };

    const agroReport = await geminiService.generateAgroReport(reportContext);

    // ✅ FLEXIBLE RESPONSE MAPPING WITH SAFE EXTRACTION

    // Extract executive summary (handle both string and object)
    let executiveSummaryText = "";
    let keyFindingsArray = [];

    if (typeof agroReport.executiveSummary === "string") {
      executiveSummaryText = agroReport.executiveSummary;
      // Try to extract key findings from detailedAnalysis or other fields
      keyFindingsArray = safeArray(
        agroReport.keyFindings ||
          safeGet(agroReport, "detailedAnalysis.keyPoints", []),
        [
          `Disease detected: ${disease}`,
          `Confidence: ${(confidence * 100).toFixed(1)}%`,
        ]
      );
    } else if (typeof agroReport.executiveSummary === "object") {
      executiveSummaryText = safeString(
        agroReport.executiveSummary.overallHealth ||
          agroReport.executiveSummary.summary,
        "Analysis complete. Please review recommendations below."
      );
      keyFindingsArray = safeArray(
        agroReport.executiveSummary.keyFindings ||
          agroReport.executiveSummary.findings,
        [
          `Disease detected: ${disease}`,
          `Confidence: ${(confidence * 100).toFixed(1)}%`,
        ]
      );
    } else {
      executiveSummaryText =
        "Analysis complete. Please review recommendations below.";
      keyFindingsArray = [
        `Disease detected: ${disease}`,
        `Confidence: ${(confidence * 100).toFixed(1)}%`,
      ];
    }

    // Extract chemical treatment recommendations
    const chemicalTreatmentArray = safeArray(
      safeGet(agroReport, "detailedAnalysis.cropHealth.recommendations") ||
        safeGet(agroReport, "detailedAnalysis.recommendations") ||
        safeGet(agroReport, "actionPlan") || [
          "Follow integrated disease management practices",
        ],
      [
        "Apply recommended fungicides",
        "Remove infected plant parts",
        "Improve air circulation",
      ]
    );

    // Extract organic treatment with flexible formatting
    const organicTreatmentArray = formatOrganicAlternatives(
      fertilizerRecommendation.organicAlternatives
    );
    if (organicTreatmentArray.length === 0) {
      organicTreatmentArray.push(
        "Use compost and organic matter",
        "Apply neem oil for pest control",
        "Maintain crop rotation"
      );
    }

    // Extract weather advisory
    const weatherCurrentConditions = safeString(
      weatherAdvisory.currentConditions,
      `Weather conditions for ${cropType} in your region`
    );

    const weatherRecommendationsArray = safeArray(
      weatherAdvisory.recommendations ||
        weatherAdvisory.advisories ||
        safeGet(weatherAdvisory, "advisories", []).map((adv) =>
          typeof adv === "string"
            ? adv
            : adv.action || adv.advice || String(adv)
        ),
      [
        "Monitor weather conditions regularly",
        "Adjust irrigation based on rainfall",
        "Prepare for seasonal changes",
      ]
    );

    // Extract soil insights
    const soilRecommendationsArray = safeArray(
      safeGet(agroReport, "detailedAnalysis.soilHealth.recommendations") ||
        safeGet(agroReport, "detailedAnalysis.soil.recommendations") ||
        fertilizerRecommendation.soilStatus ||
        fertilizerRecommendation.recommendations,
      [
        "Maintain optimal soil pH",
        "Ensure adequate drainage",
        "Regular soil testing recommended",
      ]
    );

    // Extract fertilizer plan (handle both string and object)
    let fertilizerPlanFormatted = "";
    if (typeof fertilizerRecommendation.npkRecommendation === "object") {
      const npk = fertilizerRecommendation.npkRecommendation;
      fertilizerPlanFormatted = `NPK Recommendation: N=${npk.n || 0}, P=${
        npk.p || 0
      }, K=${npk.k || 0}`;

      // Add recommendations if available
      const fertRecs = safeArray(fertilizerRecommendation.recommendations, []);
      if (fertRecs.length > 0) {
        fertilizerPlanFormatted +=
          "\n\nRecommendations:\n" + fertRecs.join("\n");
      }

      // Add application schedule if available
      const appSchedule = safeArray(
        fertilizerRecommendation.applicationSchedule,
        []
      );
      if (appSchedule.length > 0) {
        fertilizerPlanFormatted +=
          "\n\nApplication Schedule:\n" + appSchedule.join("\n");
      }
    } else {
      fertilizerPlanFormatted = safeString(
        fertilizerRecommendation.recommendations?.join("\n") ||
          fertilizerRecommendation.npkRecommendation,
        "Follow recommended NPK ratios for your crop type"
      );
    }

    // Extract risk factors
    const riskFactorsArray = safeArray(
      safeGet(agroReport, "riskAssessment.highRisks") ||
        safeGet(agroReport, "riskAssessment.risks") ||
        agroReport.riskAssessment,
      []
    ).map((risk) => {
      if (typeof risk === "string") return risk;
      if (typeof risk === "object") {
        const riskName = risk.risk || risk.factor || risk.name || "Risk";
        const mitigation =
          risk.mitigation || risk.solution || risk.action || "";
        return mitigation ? `${riskName}: ${mitigation}` : riskName;
      }
      return String(risk);
    });

    if (riskFactorsArray.length === 0) {
      riskFactorsArray.push(
        `Disease severity: ${leafAnalysis.severity}`,
        "Monitor plant health regularly",
        "Implement preventive measures"
      );
    }

    // Extract yield impact
    const yieldExpectedLoss = safeString(
      safeGet(yieldPrediction, "healthImpact.diseaseImpact") ||
        yieldPrediction.yieldPrediction ||
        yieldPrediction.expectedLoss,
      confidence > 0.7
        ? "15-25% potential loss if untreated"
        : "10-15% potential loss if untreated"
    );

    const yieldWithTreatment = safeString(
      safeGet(yieldPrediction, "healthImpact.managementImpact") ||
        yieldPrediction.withTreatment,
      "5-10% loss with proper treatment"
    );

    const yieldRecommendationsArray = safeArray(
      yieldPrediction.recommendations ||
        safeGet(yieldPrediction, "improvements"),
      [
        "Apply treatments promptly",
        "Monitor crop progress",
        "Maintain optimal growing conditions",
      ]
    );

    // Prepare response with structured data
    const response = {
      success: true,
      disease,
      confidence,
      severity: leafAnalysis.severity,
      cropType,
      overview: executiveSummaryText,
      keyFindings: keyFindingsArray,
      chemicalTreatment: chemicalTreatmentArray,
      organicTreatment: organicTreatmentArray,
      weatherAdvisory: {
        currentConditions: weatherCurrentConditions,
        recommendations: weatherRecommendationsArray,
      },
      soilInsights: {
        recommendations: soilRecommendationsArray,
      },
      fertilizerPlan: fertilizerPlanFormatted,
      riskFactors: riskFactorsArray,
      yieldImpact: {
        expectedLoss: yieldExpectedLoss,
        withTreatment: yieldWithTreatment,
        recommendations: yieldRecommendationsArray,
      },
      fullReport: {
        agroReport,
        fertilizerRecommendation,
        weatherAdvisory,
        pestPrediction,
        yieldPrediction,
      },
    };

    res.status(200).json(response);
  } catch (error) {
    console.error("Disease Report Generation Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to generate disease report",
      error: error.message,
    });
  }
};
