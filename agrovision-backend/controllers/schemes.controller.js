// controllers/schemes.controller.js
// Controller for Government Farmer Schemes Recommendation System

const schemesService = require("../services/schemes.service");

/**
 * POST /api/farmer/get-scheme-recommendations
 * Get personalized government scheme recommendations for farmers
 *
 * Request Body:
 * {
 *   cropType: string (optional),
 *   area: number (optional, in hectares),
 *   state: string (optional),
 *   soilStatus: string (optional),
 *   segmentationSummary: object (optional, from drone analysis)
 * }
 */
exports.recommendSchemes = async (req, res) => {
  try {
    // Extract farmer profile from request body
    const farmerProfile = {
      cropType: req.body.cropType || "",
      area: parseFloat(req.body.area) || 0,
      state: req.body.state || "",
      soilStatus: req.body.soilStatus || "",
      segmentationSummary: req.body.segmentationSummary || {},
    };

    // Input validation
    if (farmerProfile.area < 0) {
      return res.status(400).json({
        success: false,
        error: "Invalid area value. Must be a positive number.",
      });
    }

    // Sanitize inputs to prevent injection
    if (farmerProfile.cropType) {
      farmerProfile.cropType = farmerProfile.cropType.trim().substring(0, 100);
    }
    if (farmerProfile.state) {
      farmerProfile.state = farmerProfile.state.trim().substring(0, 100);
    }
    if (farmerProfile.soilStatus) {
      farmerProfile.soilStatus = farmerProfile.soilStatus
        .trim()
        .substring(0, 200);
    }

    console.log("🌾 Generating scheme recommendations for profile:", {
      cropType: farmerProfile.cropType || "Not specified",
      area: farmerProfile.area || "Not specified",
      state: farmerProfile.state || "Not specified",
    });

    // Get recommendations from service
    const recommendations = await schemesService.getSchemeRecommendations(
      farmerProfile
    );

    // Return successful response
    return res.status(200).json({
      success: true,
      recommendations: recommendations.matching_schemes,
      total_matches: recommendations.total_matches,
      farmer_profile_summary: recommendations.farmer_profile_summary,
      message:
        recommendations.total_matches > 0
          ? `Found ${recommendations.total_matches} matching schemes`
          : "No specific schemes matched. Showing general schemes.",
    });
  } catch (error) {
    console.error("❌ Error in recommendSchemes controller:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to generate scheme recommendations",
      message: error.message,
    });
  }
};

/**
 * GET /api/farmer/all-schemes
 * Get all available government schemes (optional endpoint)
 */
exports.getAllSchemes = async (req, res) => {
  try {
    const schemes = await schemesService.scrapeGovernmentSchemes();

    return res.status(200).json({
      success: true,
      total_schemes: schemes.length,
      schemes: schemes,
    });
  } catch (error) {
    console.error("❌ Error in getAllSchemes controller:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to fetch schemes",
      message: error.message,
    });
  }
};

/**
 * GET /api/farmer/scraping-status
 * Debug endpoint to check scraping vs fallback status
 */
exports.getScrapingStatus = async (req, res) => {
  try {
    console.log("🔍 Testing scraping functionality...");
    const schemes = await schemesService.scrapeGovernmentSchemes();

    // Separate scraped vs fallback
    const scrapedSchemes = schemes.filter((s) => s.scraped === true);
    const fallbackSchemes = schemes.filter(
      (s) => s.scraped === false || !s.hasOwnProperty("scraped")
    );

    const status = {
      success: true,
      timestamp: new Date().toISOString(),
      summary: {
        total_schemes: schemes.length,
        successfully_scraped: scrapedSchemes.length,
        using_fallback: fallbackSchemes.length,
        scraping_success_rate: `${Math.round(
          (scrapedSchemes.length / schemes.length) * 100
        )}%`,
      },
      scraped_data: scrapedSchemes.map((s) => ({
        scheme_name: s.scheme_name,
        scraped_at: s.scraped_at,
        description_preview: s.description.substring(0, 100) + "...",
        source: s.link,
      })),
      fallback_data: fallbackSchemes.map((s) => ({
        scheme_name: s.scheme_name,
        reason: "Scraping failed or timeout",
      })),
      recommendations: [
        "Check backend console logs for detailed scraping errors",
        "Verify internet connectivity to government websites",
        "Some sites may use JavaScript rendering (need Puppeteer)",
        "Government sites may have anti-bot protection",
      ],
    };

    return res.status(200).json(status);
  } catch (error) {
    console.error("❌ Error in getScrapingStatus:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to check scraping status",
      message: error.message,
    });
  }
};
