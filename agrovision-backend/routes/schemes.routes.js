// routes/schemes.routes.js
// Routes for Government Farmer Schemes Recommendation System

const express = require("express");
const router = express.Router();
const {
  recommendSchemes,
  getAllSchemes,
  getScrapingStatus,
} = require("../controllers/schemes.controller");
const authMiddleware = require("../middlewares/auth.middleware");

/**
 * @route   POST /api/farmer/get-scheme-recommendations
 * @desc    Get personalized government scheme recommendations
 * @access  Protected (requires authentication)
 * @body    { cropType, area, state, soilStatus, segmentationSummary }
 */
router.post("/get-scheme-recommendations", authMiddleware, recommendSchemes);

/**
 * @route   GET /api/farmer/all-schemes
 * @desc    Get all available government schemes
 * @access  Protected (requires authentication)
 */
router.get("/all-schemes", authMiddleware, getAllSchemes);

/**
 * @route   GET /api/farmer/scraping-status
 * @desc    Debug endpoint - Check scraping vs fallback status
 * @access  Public (for testing)
 */
router.get("/scraping-status", getScrapingStatus);

module.exports = router;
