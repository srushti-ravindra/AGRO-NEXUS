const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");
const DiseasePrediction = require("../models/DiseasePrediction");
const geminiService = require("../services/gemini.service");

/**
 * ✅ FastAPI ML Model Prediction
 */
const predictDisease = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }

    const form = new FormData();
    form.append("image", fs.createReadStream(req.file.path));

    const response = await axios.post(
      "http://localhost:8001/predict-disease",
      form,
      {
        headers: form.getHeaders(),
      }
    );

    const { disease, confidence } = response.data;

    let advice = "Maintain proper crop care.";
    if (disease.toLowerCase().includes("healthy")) {
      advice = "The plant looks healthy. No action required.";
    } else if (disease.toLowerCase().includes("blight")) {
      advice = "Apply copper fungicide and remove infected leaves.";
    } else if (disease.toLowerCase().includes("mold")) {
      advice = "Ensure proper airflow and consider fungicide treatment.";
    }

    await DiseasePrediction.create({
      userId: req.user?.id || null,
      disease,
      confidence,
      advice,
      imageFilename: req.file.filename,
      source: "MODEL",
    });

    res.status(200).json({
      disease,
      confidence,
      advice,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

/**
 * ✅ Gemini Vision Prediction (Flexible Save)
 */
const predictDiseaseGemini = async (req, res) => {
  let uploadedFilePath = null;

  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No image file provided",
      });
    }

    uploadedFilePath = req.file.path;

    // ✅ Extract user inputs (may be missing)
    const {
      cropType,
      area,
      ph,
      nitrogen,
      phosphorus,
      potassium,
      lat,
      lon,
    } = req.body;

    // ✅ Convert image
    const imageBuffer = fs.readFileSync(uploadedFilePath);
    const base64Image = imageBuffer.toString("base64");
    const mimeType = req.file.mimetype;

    // ✅ Call Gemini
    const result = await geminiService.analyzeLeafGemini(
      base64Image,
      mimeType,
      cropType || "Unknown"
    );

    // ✅ FLEXIBLE AUTO-FILL DEFAULTS
    const predictionData = {
      userId: req.user?.id || null,
      cropType: cropType || "Unknown",
      area: area || 0,
      ph: ph || 7.0,
      nutrients: {
        nitrogen: nitrogen || 0,
        phosphorus: phosphorus || 0,
        potassium: potassium || 0,
      },
      location: {
        lat: lat || 0,
        lon: lon || 0,
      },
      diagnosis: result.disease || "Unknown",
      disease: result.disease || "Unknown",
      confidence: result.confidence || 0.0,
      advice:
        result.treatment?.immediate?.[0] ||
        "Follow recommended treatment and monitor the plant.",
      imageFilename: req.file.filename,
      source: "GEMINI",
    };

    // ✅ Save safely
    await DiseasePrediction.create(predictionData);

    res.status(200).json({
      success: true,
      source: "GEMINI",
      ...result,
      saved: predictionData,
    });
  } catch (error) {
    console.error("Gemini Prediction Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to analyze image using Gemini",
      error: error.message,
    });
  } finally {
    if (uploadedFilePath && fs.existsSync(uploadedFilePath)) {
      try {
        fs.unlinkSync(uploadedFilePath);
      } catch (cleanupError) {
        console.error("Error cleaning up file:", cleanupError);
      }
    }
  }
};

const generateFullReport = async (req, res) => {
  let uploadedFilePath = null;

  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No image file provided",
      });
    }

    uploadedFilePath = req.file.path;

    const {
      cropType,
      area,
      ph,
      nitrogen,
      phosphorus,
      potassium,
      lat,
      lon,
    } = req.body;

    // Convert image
    const imageBuffer = fs.readFileSync(uploadedFilePath);
    const base64Image = imageBuffer.toString("base64");
    const mimeType = req.file.mimetype;

    // ✅ 1. Leaf Analysis
    const leafAnalysis = await geminiService.analyzeLeafGemini(
      base64Image,
      mimeType,
      cropType
    );

    // ✅ 2. Fertilizer
    const fertilizerRecommendation =
      await geminiService.getFertilizerRecommendation(
        { cropType, area, ph, nitrogen, phosphorus, potassium, lat, lon },
        leafAnalysis
      );

    // ✅ 3. Weather
    const weatherAdvisory = await geminiService.getWeatherAdvisory(
      lat,
      lon,
      cropType
    );

    // ✅ 4. Pest
    const pestPrediction = await geminiService.getPestPredictions(
      lat,
      lon,
      cropType
    );

    // ✅ 5. Yield
    const yieldPrediction = await geminiService.getYieldPrediction(
      { cropType, area, ph, nitrogen, phosphorus, potassium, lat, lon },
      leafAnalysis
    );

    // ✅ 6. FINAL REPORT
    const finalReport = await geminiService.generateAgroReport({
      leafAnalysis,
      fertilizerRecommendation,
      weatherAdvisory,
      pestPrediction,
      yieldPrediction,
      fieldData: {
        cropType,
        area,
        ph,
        nitrogen,
        phosphorus,
        potassium,
        lat,
        lon,
      },
    });

    // ✅ Save to DB
    await DiseasePrediction.create({
      userId: req.user?.id || null,
      cropType,
      area,
      ph,
      nutrients: { nitrogen, phosphorus, potassium },
      location: { lat, lon },
      diagnosis: leafAnalysis.disease,
      disease: leafAnalysis.disease,
      confidence: leafAnalysis.confidence,
      finalReport,
      imageFilename: req.file.filename,
      source: "GEMINI-FULL",
    });

    res.status(200).json({
      success: true,
      source: "GEMINI-FULL",
      report: finalReport,
    });
  } catch (error) {
    console.error("FULL REPORT ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Failed to generate full report",
      error: error.message,
    });
  } finally {
    if (uploadedFilePath && fs.existsSync(uploadedFilePath)) {
      fs.unlinkSync(uploadedFilePath);
    }
  }
};


module.exports = { predictDisease, predictDiseaseGemini, generateFullReport };
