const axios = require("axios");
const path = require("path");
const geminiService = require("../services/gemini.service");
const DiseasePrediction = require("../models/DiseasePrediction");
const FertilizerRequest = require("../models/FertilizerRequest");
const WeatherAdvisory = require("../models/WeatherAdvisory");
const PestPrediction = require("../models/PestPrediction");
const YieldPrediction = require("../models/YieldPrediction");
const AgroReport = require("../models/AgroReport");
const {
  imageToBase64,
  validateNumeric,
  validateRequired,
  validateEnum,
} = require("../utils/validators");

/**
 * Unified analysis endpoint
 * POST /api/analysis/analyze
 * Handles both TensorFlow model and Gemini-based disease detection
 * Then runs 4 additional Gemini services and generates final report
 */
exports.analyze = async (req, res) => {
  try {
    // 1. Validate required fields
    const mode = validateRequired(req.body.mode, "mode");
    validateEnum(mode, "mode", ["model", "gemini"]);

    const cropType = validateRequired(req.body.cropType, "cropType");

    // Validate location
    const lat = validateNumeric(req.body.lat, "latitude", -90, 90);
    const lon = validateNumeric(req.body.lon, "longitude", -180, 180);

    // Validate soil data
    const ph = validateNumeric(req.body.ph, "pH", 0, 14);
    const area = validateNumeric(req.body.area, "area", 0.001, 100000);

    // Validate nutrients
    const nitrogen = validateNumeric(req.body.nitrogen, "nitrogen", 0, 500);
    const phosphorus = validateNumeric(
      req.body.phosphorus,
      "phosphorus",
      0,
      500
    );
    const potassium = validateNumeric(req.body.potassium, "potassium", 0, 500);

    // Optional nutrients
    const sulphur = req.body.sulphur ? parseFloat(req.body.sulphur) : undefined;
    const zn = req.body.zn ? parseFloat(req.body.zn) : undefined;
    const fe = req.body.fe ? parseFloat(req.body.fe) : undefined;

    const extraNotes = req.body.extraNotes || "";

    // Validate image upload
    if (!req.file) {
      return res.status(400).json({ error: "Image file is required" });
    }

    const userId = req.user.id;
    const imageFilename = req.file.filename;
    const imagePath = req.file.path;

    // Build field data object
    const fieldData = {
      cropType,
      location: { lat, lon },
      ph,
      area,
      nutrients: {
        nitrogen,
        phosphorus,
        potassium,
        sulphur,
        zn,
        fe,
      },
      extraNotes,
    };

    let leafAnalysis;

    // 2. Disease Detection - Branch based on mode
    if (mode === "model") {
      // Mode 1: Use TensorFlow FastAPI model
      try {
        const base64Image = imageToBase64(imagePath);
        const mimeType = `image/${path.extname(imagePath).slice(1)}`;

        const response = await axios.post(
          "http://localhost:8001/predict-disease",
          {
            image: base64Image,
            mimeType: mimeType,
          },
          {
            timeout: 30000,
          }
        );

        // Convert TF model response to standard format
        leafAnalysis = {
          diagnosis: response.data.disease,
          confidence: response.data.confidence,
          severity: "Moderate", // Default for TF model
          infectedAreaPercent: 0, // Not available from TF model
          explanation: "Disease detected by TensorFlow ML model",
          chemicalTreatment: null,
          organicTreatment: null,
        };
      } catch (error) {
        console.error("TensorFlow model error:", error.message);
        return res.status(502).json({
          error: "Failed to connect to TensorFlow disease detection model",
          details: error.message,
        });
      }
    } else {
      // Mode 2: Use Gemini Vision
      try {
        const base64Image = imageToBase64(imagePath);
        const mimeType = `image/${path.extname(imagePath).slice(1)}`;

        leafAnalysis = await geminiService.analyzeLeafGemini(
          base64Image,
          mimeType,
          cropType
        );
      } catch (error) {
        console.error("Gemini Vision error:", error.message);
        return res.status(502).json({
          error: "Failed to analyze image with Gemini Vision",
          details: error.message,
        });
      }
    }

    // 3. Save Disease Prediction to MongoDB
    const diseaseDoc = await DiseasePrediction.create({
      userId,
      source: mode,
      cropType,
      location: { lat, lon },
      diagnosis: leafAnalysis.diagnosis,
      confidence: leafAnalysis.confidence,
      severity: leafAnalysis.severity,
      infectedAreaPercent: leafAnalysis.infectedAreaPercent,
      explanation: leafAnalysis.explanation,
      chemicalTreatment: leafAnalysis.chemicalTreatment,
      organicTreatment: leafAnalysis.organicTreatment,
      nutrients: fieldData.nutrients,
      ph,
      area,
      imageFilename,
    });

    // 4. Run 4 Gemini services in sequence
    let fertilizerResult, weatherResult, pestResult, yieldResult;
    let geminiErrors = [];

    try {
      // 4.1 Fertilizer Recommendation
      fertilizerResult = await geminiService.getFertilizerRecommendation(
        fieldData,
        leafAnalysis
      );

      const fertilizerDoc = await FertilizerRequest.create({
        userId,
        cropType,
        location: { lat, lon },
        area,
        currentNutrients: fieldData.nutrients,
        ph,
        reasoning: fertilizerResult.reasoning,
        nutrientAmounts: fertilizerResult.nutrientAmounts,
        totalFertilizer: fertilizerResult.totalFertilizer,
        applicationSchedule: fertilizerResult.applicationSchedule,
        totalCost: fertilizerResult.totalCost,
      });
      fertilizerResult._id = fertilizerDoc._id;
    } catch (error) {
      console.error("Fertilizer recommendation error:", error.message);
      geminiErrors.push({ service: "fertilizer", error: error.message });
      fertilizerResult = null;
    }

    try {
      // 4.2 Weather Advisory
      weatherResult = await geminiService.getWeatherAdvisory(
        lat,
        lon,
        cropType
      );

      const weatherDoc = await WeatherAdvisory.create({
        userId,
        cropType,
        location: { lat, lon },
        area,
        summary: weatherResult.summary,
        temperature: weatherResult.temperature,
        precipitation: weatherResult.precipitation,
        wind: weatherResult.wind,
        humidity: weatherResult.humidity,
        impact: weatherResult.impact,
        recommendations: weatherResult.recommendations,
      });
      weatherResult._id = weatherDoc._id;
    } catch (error) {
      console.error("Weather advisory error:", error.message);
      geminiErrors.push({ service: "weather", error: error.message });
      weatherResult = null;
    }

    try {
      // 4.3 Pest Prediction
      pestResult = await geminiService.getPestPredictions(lat, lon, cropType);

      const pestDoc = await PestPrediction.create({
        userId,
        cropType,
        location: { lat, lon },
        area,
        pests: pestResult,
      });
      pestResult = { pests: pestResult, _id: pestDoc._id };
    } catch (error) {
      console.error("Pest prediction error:", error.message);
      geminiErrors.push({ service: "pest", error: error.message });
      pestResult = null;
    }

    try {
      // 4.4 Yield Prediction
      yieldResult = await geminiService.getYieldPrediction(
        fieldData,
        leafAnalysis
      );

      const yieldDoc = await YieldPrediction.create({
        userId,
        cropType,
        location: { lat, lon },
        area,
        expectedYield: yieldResult.expectedYield,
        yieldUnit: yieldResult.yieldUnit,
        yieldPerHectare: yieldResult.yieldPerHectare,
        potentialLossPercent: yieldResult.potentialLossPercent,
        lossReason: yieldResult.lossReason,
        mitigationAdvice: yieldResult.mitigationAdvice,
      });
      yieldResult._id = yieldDoc._id;
    } catch (error) {
      console.error("Yield prediction error:", error.message);
      geminiErrors.push({ service: "yield", error: error.message });
      yieldResult = null;
    }

    // 5. Generate Final AgroReport
    let agroReportResult;
    try {
      const reportContext = {
        cropType,
        location: { lat, lon },
        area,
        leafAnalysis,
        fertilizer: fertilizerResult,
        weather: weatherResult,
        pests: pestResult,
        yield: yieldResult,
      };

      agroReportResult = await geminiService.generateAgroReport(reportContext);

      const agroReportDoc = await AgroReport.create({
        userId,
        cropType,
        location: { lat, lon },
        area,
        overview: agroReportResult.overview,
        leafSummary: agroReportResult.leafSummary,
        soilSummary: agroReportResult.soilSummary,
        weatherSummary: agroReportResult.weatherSummary,
        fertilizerSummary: agroReportResult.fertilizerSummary,
        pestSummary: agroReportResult.pestSummary,
        yieldSummary: agroReportResult.yieldSummary,
        priorityActions: agroReportResult.priorityActions,
        sevenDayPlan: agroReportResult.sevenDayPlan,
        finalRecommendations: agroReportResult.finalRecommendations,
        diseasePredictionId: diseaseDoc._id,
        fertilizerRequestId: fertilizerResult?._id,
        weatherAdvisoryId: weatherResult?._id,
        pestPredictionId: pestResult?._id,
        yieldPredictionId: yieldResult?._id,
      });
      agroReportResult._id = agroReportDoc._id;
    } catch (error) {
      console.error("Agro report generation error:", error.message);
      geminiErrors.push({ service: "agroReport", error: error.message });
      agroReportResult = null;
    }

    // 6. Build response
    const response = {
      leafAnalysis: {
        diagnosis: leafAnalysis.diagnosis,
        confidence: leafAnalysis.confidence,
        severity: leafAnalysis.severity,
        infectedAreaPercent: leafAnalysis.infectedAreaPercent,
        explanation: leafAnalysis.explanation,
        chemicalTreatment: leafAnalysis.chemicalTreatment,
        organicTreatment: leafAnalysis.organicTreatment,
      },
      fertilizer: fertilizerResult,
      weather: weatherResult,
      pests: pestResult,
      yield: yieldResult,
      agroReport: agroReportResult,
      savedRecords: {
        diseasePredictionId: diseaseDoc._id,
        fertilizerRequestId: fertilizerResult?._id,
        weatherAdvisoryId: weatherResult?._id,
        pestPredictionId: pestResult?._id,
        yieldPredictionId: yieldResult?._id,
        agroReportId: agroReportResult?._id,
      },
    };

    // Return 207 if some Gemini services failed but disease analysis succeeded
    if (geminiErrors.length > 0) {
      return res.status(207).json({
        ...response,
        warnings: geminiErrors,
        message: "Partial success - some AI services failed",
      });
    }

    return res.status(200).json(response);
  } catch (error) {
    console.error("Analysis endpoint error:", error);
    return res.status(400).json({
      error: error.message || "Analysis failed",
    });
  }
};
