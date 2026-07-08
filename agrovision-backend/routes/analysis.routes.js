const express = require("express");
const router = express.Router();
const multer = require("multer");
const authMiddleware = require("../middlewares/auth.middleware");
const { analyze } = require("../controllers/analysis.controller");

// Configure multer for file uploads
const upload = multer({ dest: "uploads/" });

/**
 * POST /api/analysis/analyze
 *
 * Unified analysis endpoint - accepts field data and leaf image
 * Performs disease detection (model or gemini mode) + 4 Gemini services
 *
 * Headers:
 *   Authorization: Bearer <JWT token>
 *
 * Body (multipart/form-data):
 *   mode: "model" | "gemini" (required)
 *   image: File (required - leaf image)
 *   cropType: string (required - e.g., "Tomato", "Wheat")
 *   lat: number (required - latitude -90 to 90)
 *   lon: number (required - longitude -180 to 180)
 *   ph: number (required - pH 0-14)
 *   area: number (required - hectares, > 0)
 *   nitrogen: number (required - kg/ha 0-500)
 *   phosphorus: number (required - kg/ha 0-500)
 *   potassium: number (required - kg/ha 0-500)
 *   sulphur: number (optional - kg/ha)
 *   zn: number (optional - kg/ha)
 *   fe: number (optional - kg/ha)
 *   extraNotes: string (optional)
 *
 * Response:
 *   200: Full analysis with all 6 components
 *   207: Partial success (disease saved but some Gemini services failed)
 *   400: Validation error
 *   401: Unauthorized
 *   502: Service unavailable (TF model or Gemini unreachable)
 */
router.post("/analyze", authMiddleware, upload.single("image"), analyze);

module.exports = router;
