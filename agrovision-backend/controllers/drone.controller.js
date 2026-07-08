const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");
const path = require("path");
const NDVIAnalysis = require("../models/NDVIAnalysis");
const DroneReport = require("../models/DroneReport");
const geminiService = require("../services/gemini.service");
const {
  transformSegmentationTo3D,
} = require("../services/3d-transform.service");

// Flask microservice URL
const FLASK_SEGMENTATION_URL =
  process.env.FLASK_SEGMENTATION_URL || "http://localhost:8002";

/**
 * Unified Drone Analysis Endpoint
 * Calls Flask microservice for segmentation, then generates report using Gemini
 * POST /api/drone/analyze-drone
 */
const analyzeDrone = async (req, res) => {
  try {
    // Validate image upload
    if (!req.file) {
      return res.status(400).json({ error: "Drone image is required" });
    }

    const userId = req.user.id;
    const { lat, lon, cropType, area } = req.body;

    // Validate optional location data
    const latitude = lat ? parseFloat(lat) : null;
    const longitude = lon ? parseFloat(lon) : null;
    const fieldCropType = cropType || "Unknown";
    const fieldArea = area ? parseFloat(area) : null;

    console.log("📸 Analyzing drone image:", req.file.filename);

    // Step 1: Send image to Flask microservice for segmentation
    console.log("🔄 Sending to Flask segmentation service...");

    const formData = new FormData();
    formData.append("image", fs.createReadStream(req.file.path), {
      filename: req.file.originalname,
      contentType: req.file.mimetype,
    });

    let segmentationResult;
    try {
      const segmentResponse = await axios.post(
        `${FLASK_SEGMENTATION_URL}/segment-drone-image`,
        formData,
        {
          headers: {
            ...formData.getHeaders(),
          },
          timeout: 120000, // 2 minute timeout (first request loads SAM model)
        }
      );

      segmentationResult = segmentResponse.data;
      console.log("✅ Segmentation complete:", segmentationResult.summary);
    } catch (flaskError) {
      console.error("❌ Flask segmentation failed:", flaskError.message);

      // Cleanup uploaded file
      if (fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }

      return res.status(502).json({
        error: "Segmentation service unavailable",
        details: flaskError.message,
        hint: "Make sure Flask microservice is running on port 8002",
      });
    }

    // Step 2: Generate AI report using Gemini (Node.js service)
    console.log("🤖 Generating AI report with Gemini...");

    let aiReport;
    try {
      aiReport = await generateDroneReportWithGemini(
        segmentationResult.summary,
        {
          lat: latitude,
          lon: longitude,
          cropType: fieldCropType,
          area: fieldArea,
        }
      );
      console.log("✅ AI report generated");
    } catch (geminiError) {
      console.error(
        "⚠️  Gemini report generation failed:",
        geminiError.message
      );
      console.error("Full error:", geminiError);
      // Continue even if Gemini fails - return segmentation at least
      aiReport = {
        overview: "AI report generation unavailable",
        crop_health_score: 0,
        recommendations: ["Check Gemini API configuration"],
        priority_actions: [],
      };
    }

    // Step 3: Save to MongoDB
    const droneReport = await DroneReport.create({
      userId,
      segmentation: segmentationResult.summary,
      totalMasks: segmentationResult.total_masks,
      report: aiReport,
      location:
        latitude && longitude ? { lat: latitude, lon: longitude } : null,
      cropType: fieldCropType,
      area: fieldArea,
      imageFilename: req.file.filename,
      segmentedImagePath: segmentationResult.temporary_output_path,
    });

    console.log("💾 Saved to MongoDB:", droneReport._id);

    // Cleanup uploaded file
    if (fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    // Step 4: Return comprehensive response
    res.status(200).json({
      success: true,
      reportId: droneReport._id,
      segmentation: {
        summary: segmentationResult.summary,
        total_masks: segmentationResult.total_masks,
        segmented_image_base64: segmentationResult.segmented_image_base64,
        output_path: segmentationResult.temporary_output_path,
      },
      report: aiReport,
      metadata: {
        cropType: fieldCropType,
        location:
          latitude && longitude ? { lat: latitude, lon: longitude } : null,
        area: fieldArea,
        analyzedAt: droneReport.createdAt,
      },
    });
  } catch (error) {
    console.error("❌ Drone analysis failed:", error.message);
    console.error("Full error stack:", error.stack);

    // Cleanup uploaded file on error
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    res.status(500).json({
      error: "Drone analysis failed",
      details: error.message,
      stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
    });
  }
};

/**
 * Generate AI report using Gemini based on segmentation data
 */
async function generateDroneReportWithGemini(segmentation, metadata) {
  const prompt = `You are an expert agricultural AI analyzing drone imagery segmentation results.

## SEGMENTATION ANALYSIS

The drone image has been analyzed and segmented into:
- **Healthy Crop**: ${segmentation.healthy}%
- **Mature Crop (ready for harvest)**: ${segmentation.mature}%
- **Dry/Stressed Crop**: ${segmentation.dry}%
- **Bare Soil**: ${segmentation.soil}%
- **Water Bodies**: ${segmentation.water}%
- **Other**: ${segmentation.other}%

${metadata.cropType !== "Unknown" ? `**Crop Type**: ${metadata.cropType}` : ""}
${
  metadata.lat && metadata.lon
    ? `**Location**: ${metadata.lat}°N, ${metadata.lon}°E`
    : ""
}
${metadata.area ? `**Field Area**: ${metadata.area} hectares` : ""}

## YOUR TASK

Provide a comprehensive agricultural analysis in JSON format:

{
  "overview": "2-3 sentence executive summary of field condition",
  "crop_health_score": 85,
  "crop_health_analysis": "Detailed analysis of the ${
    segmentation.healthy
  }% healthy crop and ${segmentation.dry}% stressed areas",
  "harvest_readiness": "Assessment of the ${
    segmentation.mature
  }% mature crop - timing and recommendations",
  "water_management": "Analysis of ${
    segmentation.water
  }% water coverage and irrigation needs",
  "soil_health": "Insights from ${segmentation.soil}% exposed soil",
  "stress_indicators": [
    "Specific stress indicator 1",
    "Specific stress indicator 2"
  ],
  "recommendations": [
    "Actionable recommendation 1",
    "Actionable recommendation 2",
    "Actionable recommendation 3",
    "Additional recommendations"
  ],
  "priority_actions": [
    "Most urgent action 1",
    "Most urgent action 2"
  ],
  "estimated_yield_impact": "Positive/Negative/Neutral with explanation"
}

Return ONLY valid JSON without markdown formatting.`;

  try {
    // Use Gemini 2.5 models
    const FLASH_MODEL = "gemini-2.5-flash"; // Fast and efficient
    const PRO_MODEL = "gemini-2.5-pro"; // More capable
    const useProModel = false; // Set to true for more detailed analysis
    const modelName = useProModel ? PRO_MODEL : FLASH_MODEL;

    const { GoogleGenerativeAI } = require("@google/generative-ai");
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: modelName });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const reportText = response.text();

    // Parse JSON from response
    const parsedReport = geminiService.extractJsonStrict(reportText);
    return parsedReport;
  } catch (error) {
    console.error("Gemini report generation error:", error);
    throw error;
  }
}

/**
 * Legacy NDVI Analysis (keep for backward compatibility)
 */
const analyzeNDVI = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }

    const { filename, mimetype } = req.file;

    // Generate mock NDVI value between 0.2 and 0.9
    const ndvi = parseFloat((Math.random() * 0.7 + 0.2).toFixed(2));

    // Determine health and advice based on NDVI
    let health;
    let advice;

    if (ndvi < 0.3) {
      health = "Poor";
      advice =
        "Crop stress detected. Increase irrigation and check for nutrient deficiency.";
    } else if (ndvi < 0.6) {
      health = "Moderate";
      advice =
        "Vegetation is average. Monitor for pests and maintain fertilizers.";
    } else {
      health = "Good";
      advice = "Vegetation is healthy. Continue regular practices.";
    }

    await NDVIAnalysis.create({
      userId: req.user?.id || null,
      ndvi,
      health,
      advice,
      imageFilename: filename,
    });

    res.status(200).json({
      ndvi,
      health,
      advice,
      file: {
        filename,
        mimetype,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Generate Drone Report from Segmentation Data
 * POST /api/drone/generate-drone-report
 * Body: { segmentation_json, image_base64, location }
 */
const generateDroneReport = async (req, res) => {
  try {
    const { segmentation_json, image_base64, location } = req.body;

    if (!segmentation_json) {
      return res.status(400).json({ error: "segmentation_json is required" });
    }

    console.log("🤖 Generating standalone drone report with Gemini...");

    // Generate AI report using Gemini
    const aiReport = await generateDroneReportWithGemini(segmentation_json, {
      lat: location?.lat || null,
      lon: location?.lon || null,
      cropType: "Unknown",
      area: null,
    });

    console.log("✅ Standalone AI report generated");

    res.status(200).json({
      success: true,
      report: aiReport,
      metadata: {
        model: "gemini-2.5-flash",
        timestamp: new Date().toISOString(),
        processingTime: "Generated on-demand",
      },
    });
  } catch (error) {
    console.error("❌ Drone report generation failed:", error.message);
    res.status(500).json({
      error: "Report generation failed",
      details: error.message,
    });
  }
};

/**
 * GET /api/drone/report/:reportId/3d-data
 * Get 3D visualization data for a drone report
 */
const get3DVisualizationData = async (req, res) => {
  try {
    const { reportId } = req.params;

    // Fetch drone report from MongoDB
    const droneReport = await DroneReport.findById(reportId);

    if (!droneReport) {
      return res.status(404).json({
        success: false,
        error: "Report not found",
        reportId,
      });
    }

    // Check authorization - verify userId matches authenticated user
    if (droneReport.userId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: "Unauthorized access to report",
        message: "You can only view your own drone reports",
      });
    }

    console.log(`🎨 Transforming report ${reportId} to 3D scene data...`);

    // Transform segmentation data into 3D scene coordinates
    const scene3DData = transformSegmentationTo3D(droneReport);

    console.log(
      `✅ Generated ${scene3DData.plantHealthMap.length} plants, ${scene3DData.tileMap.length} tiles, ${scene3DData.hotspots.length} hotspots`
    );

    res.status(200).json({
      success: true,
      reportId,
      scene3DData,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("❌ Error fetching 3D visualization data:", error);
    res.status(500).json({
      success: false,
      error: "Failed to generate 3D visualization data",
      details: error.message,
      stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
    });
  }
};

module.exports = {
  analyzeNDVI,
  analyzeDrone,
  generateDroneReport,
  get3DVisualizationData,
};
