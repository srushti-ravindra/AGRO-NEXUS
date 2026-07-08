const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");
const path = require("path");

const FASTAPI_URL = process.env.FASTAPI_URL || "http://localhost:8001";

/**
 * Analyze leaf disease using local FastAPI ML model
 */
exports.analyzeUsingLocalModel = async (req, res) => {
  let uploadedFilePath = null;

  try {
    // Check if file was uploaded
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No image file provided",
      });
    }

    uploadedFilePath = req.file.path;

    // Create form data to send to FastAPI
    const formData = new FormData();
    formData.append("image", fs.createReadStream(uploadedFilePath), {
      filename: req.file.originalname,
      contentType: req.file.mimetype,
    });

    // Forward request to FastAPI service
    const response = await axios.post(
      `${FASTAPI_URL}/predict-disease`,
      formData,
      {
        headers: {
          ...formData.getHeaders(),
        },
        timeout: 30000, // 30 second timeout
        maxContentLength: Infinity,
        maxBodyLength: Infinity,
      }
    );

    // Validate response
    if (!response.data || typeof response.data.disease === "undefined") {
      throw new Error("Invalid response from ML service");
    }

    const { disease, confidence } = response.data;

    // Return success response
    res.status(200).json({
      success: true,
      source: "LOCAL_MODEL",
      disease,
      confidence,
      message: "Disease analysis completed successfully",
    });
  } catch (error) {
    console.error("Local Model Analysis Error:", error.message);

    // Handle specific error types
    if (error.code === "ECONNREFUSED") {
      return res.status(503).json({
        success: false,
        message:
          "ML service is not available. Please ensure FastAPI server is running on port 8001",
        error: "SERVICE_UNAVAILABLE",
      });
    }

    if (error.code === "ETIMEDOUT" || error.message.includes("timeout")) {
      return res.status(504).json({
        success: false,
        message: "ML service request timed out. Please try again",
        error: "TIMEOUT",
      });
    }

    if (error.response) {
      // FastAPI returned an error response
      return res.status(error.response.status || 500).json({
        success: false,
        message: error.response.data?.detail || "ML service returned an error",
        error: "ML_SERVICE_ERROR",
      });
    }

    // Generic error
    res.status(500).json({
      success: false,
      message: "Failed to analyze image using local model",
      error: error.message,
    });
  } finally {
    // Clean up uploaded file
    if (uploadedFilePath && fs.existsSync(uploadedFilePath)) {
      try {
        fs.unlinkSync(uploadedFilePath);
      } catch (cleanupError) {
        console.error("Error cleaning up uploaded file:", cleanupError);
      }
    }
  }
};
