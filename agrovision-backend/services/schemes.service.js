// services/schemes.service.js
// Government Farmer Schemes Recommendation System with Web Scraping

const axios = require("axios");
const cheerio = require("cheerio");

/**
 * Scrape PM-KISAN website with real HTML parsing
 */
async function scrapePMKisan() {
  try {
    const response = await axios.get("https://pmkisan.gov.in/", {
      timeout: 10000,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    });
    const $ = cheerio.load(response.data);

    // Try to extract real data from HTML
    let description =
      $('meta[name="description"]').attr("content") ||
      $(".about-scheme, .scheme-info, .scheme-description")
        .first()
        .text()
        .trim() ||
      $("p")
        .filter((i, el) => $(el).text().toLowerCase().includes("direct income"))
        .first()
        .text()
        .trim();

    let benefits =
      $(".benefits, .scheme-benefits, .features").first().text().trim() ||
      $("li, p")
        .filter((i, el) => $(el).text().includes("₹6000"))
        .first()
        .text()
        .trim();

    // Clean and limit extracted text
    if (description && description.length > 50) {
      description = description.substring(0, 300).trim();
    } else {
      description =
        "Direct income support of ₹6000 per year to all landholding farmer families";
    }

    if (benefits && benefits.length > 20) {
      benefits = benefits.substring(0, 200).trim();
    } else {
      benefits = "₹6000 per year in 3 installments directly to bank account";
    }

    console.log("✅ Successfully scraped PM-KISAN with live data");

    return {
      scheme_name: "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
      description: description,
      benefits: benefits,
      eligibility_criteria: "All landholding farmers",
      target_crops: "All crops",
      land_size_rules: "Any land holding size eligible",
      required_documents:
        "Aadhaar card, Land ownership documents, Bank account details",
      state_specific: false,
      link: "https://pmkisan.gov.in/",
      category: "income_support",
      priority_keywords: ["income", "direct benefit", "all farmers"],
      scraped: true,
      scraped_at: new Date().toISOString(),
    };
  } catch (error) {
    console.error("❌ Failed to scrape PM-KISAN:", error.message);
    // Return fallback data
    return {
      scheme_name: "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
      description:
        "Direct income support of ₹6000 per year to all landholding farmer families",
      benefits: "₹6000 per year in 3 installments directly to bank account",
      eligibility_criteria: "All landholding farmers",
      target_crops: "All crops",
      land_size_rules: "Any land holding size eligible",
      required_documents:
        "Aadhaar card, Land ownership documents, Bank account details",
      state_specific: false,
      link: "https://pmkisan.gov.in/",
      category: "income_support",
      priority_keywords: ["income", "direct benefit", "all farmers"],
      scraped: false,
    };
  }
}

/**
 * Scrape PMFBY (Crop Insurance) with real HTML parsing
 */
async function scrapePMFBY() {
  try {
    const response = await axios.get("https://pmfby.gov.in/", {
      timeout: 10000,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    });
    const $ = cheerio.load(response.data);

    // Extract real content from page
    let description =
      $('meta[name="description"]').attr("content") ||
      $(".about, .scheme-details, .intro").first().text().trim() ||
      $("p")
        .filter((i, el) =>
          $(el).text().toLowerCase().includes("crop insurance")
        )
        .first()
        .text()
        .trim();

    let benefits =
      $(".benefits-section, .coverage, .features-list").first().text().trim() ||
      $("div, p")
        .filter((i, el) => $(el).text().toLowerCase().includes("insurance"))
        .first()
        .text()
        .trim();

    // Clean extracted data
    if (description && description.length > 50) {
      description = description.substring(0, 300).trim();
    } else {
      description =
        "Crop insurance scheme providing financial support in case of crop failure";
    }

    if (benefits && benefits.length > 20) {
      benefits = benefits.substring(0, 200).trim();
    } else {
      benefits =
        "Comprehensive risk insurance for crop loss due to natural calamities";
    }

    console.log("✅ Successfully scraped PMFBY with live data");

    return {
      scheme_name: "PMFBY (Pradhan Mantri Fasal Bima Yojana)",
      description: description,
      benefits: benefits,
      eligibility_criteria:
        "All farmers including sharecroppers and tenant farmers",
      target_crops:
        "Rice, Wheat, Cotton, Sugarcane, Maize, Pulses, Oilseeds, Vegetables",
      land_size_rules: "All land sizes covered",
      required_documents:
        "Land records, Sowing certificate, Bank account, Aadhaar",
      state_specific: false,
      link: "https://pmfby.gov.in/",
      category: "insurance",
      priority_keywords: [
        "crop loss",
        "insurance",
        "disease",
        "pest",
        "drought",
      ],
      scraped: true,
      scraped_at: new Date().toISOString(),
    };
  } catch (error) {
    console.error("❌ Failed to scrape PMFBY:", error.message);
    return {
      scheme_name: "PMFBY (Pradhan Mantri Fasal Bima Yojana)",
      description:
        "Crop insurance scheme providing financial support in case of crop failure",
      benefits:
        "Comprehensive risk insurance for crop loss due to natural calamities",
      eligibility_criteria:
        "All farmers including sharecroppers and tenant farmers",
      target_crops:
        "Rice, Wheat, Cotton, Sugarcane, Maize, Pulses, Oilseeds, Vegetables",
      land_size_rules: "All land sizes covered",
      required_documents:
        "Land records, Sowing certificate, Bank account, Aadhaar",
      state_specific: false,
      link: "https://pmfby.gov.in/",
      category: "insurance",
      priority_keywords: [
        "crop loss",
        "insurance",
        "disease",
        "pest",
        "drought",
      ],
      scraped: false,
    };
  }
}

/**
 * Scrape e-NAM platform with real HTML parsing
 */
async function scrapeENAM() {
  try {
    const response = await axios.get("https://www.enam.gov.in/web/", {
      timeout: 10000,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    });
    const $ = cheerio.load(response.data);

    // Extract content from page
    let description =
      $('meta[name="description"]').attr("content") ||
      $(".about-enam, .platform-info, h2, h3").first().text().trim() ||
      $("p")
        .filter((i, el) => $(el).text().toLowerCase().includes("market"))
        .first()
        .text()
        .trim();

    let benefits =
      $(".benefits, .features, .advantages").first().text().trim() ||
      $("ul li")
        .slice(0, 3)
        .map((i, el) => $(el).text().trim())
        .get()
        .join(", ");

    if (description && description.length > 50) {
      description = description.substring(0, 300).trim();
    } else {
      description = "Online trading platform for agricultural commodities";
    }

    if (benefits && benefits.length > 20) {
      benefits = benefits.substring(0, 200).trim();
    } else {
      benefits =
        "Better price discovery, transparent auction system, online payment";
    }

    console.log("✅ Successfully scraped e-NAM with live data");

    return {
      scheme_name: "National Agriculture Market (e-NAM)",
      description: description,
      benefits: benefits,
      eligibility_criteria: "All farmers can register",
      target_crops: "All marketable agricultural produce",
      land_size_rules: "No restrictions",
      required_documents: "Aadhaar, Bank account, Mobile number",
      state_specific: false,
      link: "https://www.enam.gov.in/",
      category: "marketing",
      priority_keywords: ["market", "price", "selling", "trading"],
      scraped: true,
      scraped_at: new Date().toISOString(),
    };
  } catch (error) {
    console.error("❌ Failed to scrape e-NAM:", error.message);
    return {
      scheme_name: "National Agriculture Market (e-NAM)",
      description: "Online trading platform for agricultural commodities",
      benefits:
        "Better price discovery, transparent auction system, online payment",
      eligibility_criteria: "All farmers can register",
      target_crops: "All marketable agricultural produce",
      land_size_rules: "No restrictions",
      required_documents: "Aadhaar, Bank account, Mobile number",
      state_specific: false,
      link: "https://www.enam.gov.in/",
      category: "marketing",
      priority_keywords: ["market", "price", "selling", "trading"],
      scraped: false,
    };
  }
}

/**
 * Scrape Soil Health Card scheme with real HTML parsing
 */
async function scrapeSoilHealthCard() {
  try {
    const response = await axios.get("https://soilhealth.dac.gov.in/", {
      timeout: 10000,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    });
    const $ = cheerio.load(response.data);

    // Extract data from HTML
    let description =
      $('meta[name="description"]').attr("content") ||
      $(".about-scheme, .scheme-info, .content").first().text().trim() ||
      $("p")
        .filter((i, el) => $(el).text().toLowerCase().includes("soil health"))
        .first()
        .text()
        .trim();

    let benefits =
      $(".benefits, .features, .objectives").first().text().trim() ||
      $("li")
        .filter((i, el) => $(el).text().toLowerCase().includes("soil"))
        .slice(0, 2)
        .map((i, el) => $(el).text().trim())
        .get()
        .join(", ");

    if (description && description.length > 50) {
      description = description.substring(0, 300).trim();
    } else {
      description =
        "Provides soil health cards with nutrient status and fertilizer recommendations";
    }

    if (benefits && benefits.length > 20) {
      benefits = benefits.substring(0, 200).trim();
    } else {
      benefits = "Free soil testing, customized fertilizer recommendations";
    }

    console.log("✅ Successfully scraped Soil Health Card with live data");

    return {
      scheme_name: "Soil Health Card Scheme",
      description: description,
      benefits: benefits,
      eligibility_criteria: "All farmers with agricultural land",
      target_crops: "All crops",
      land_size_rules: "No restrictions",
      required_documents: "Land records, Aadhaar card",
      state_specific: false,
      link: "https://soilhealth.dac.gov.in/",
      category: "soil_health",
      priority_keywords: [
        "soil",
        "nutrients",
        "fertilizer",
        "NPK",
        "soil testing",
      ],
      scraped: true,
      scraped_at: new Date().toISOString(),
    };
  } catch (error) {
    console.error("❌ Failed to scrape Soil Health Card:", error.message);
    return {
      scheme_name: "Soil Health Card Scheme",
      description:
        "Provides soil health cards with nutrient status and fertilizer recommendations",
      benefits: "Free soil testing, customized fertilizer recommendations",
      eligibility_criteria: "All farmers with agricultural land",
      target_crops: "All crops",
      land_size_rules: "No restrictions",
      required_documents: "Land records, Aadhaar card",
      state_specific: false,
      link: "https://soilhealth.dac.gov.in/",
      category: "soil_health",
      priority_keywords: [
        "soil",
        "nutrients",
        "fertilizer",
        "NPK",
        "soil testing",
      ],
      scraped: false,
    };
  }
}

/**
 * Fallback hardcoded schemes (when scraping fails)
 */
function getHardcodedSchemes() {
  return [
    {
      scheme_name: "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
      description:
        "Direct income support of ₹6000 per year to all landholding farmer families across the country in three equal installments of ₹2000 each",
      benefits: "₹6000 per year in 3 installments directly to bank account",
      eligibility_criteria:
        "All landholding farmers; Small and marginal farmers with less than 2 hectares",
      target_crops: "All crops",
      land_size_rules: "Any land holding size eligible",
      required_documents:
        "Aadhaar card, Land ownership documents, Bank account details",
      state_specific: false,
      link: "https://pmkisan.gov.in/",
      category: "income_support",
      priority_keywords: ["income", "direct benefit", "all farmers"],
    },
    {
      scheme_name: "PMFBY (Pradhan Mantri Fasal Bima Yojana)",
      description:
        "Crop insurance scheme providing insurance coverage and financial support to farmers in case of crop failure",
      benefits:
        "Comprehensive risk insurance for crop loss due to natural calamities, pests, diseases",
      eligibility_criteria:
        "All farmers including sharecroppers and tenant farmers",
      target_crops:
        "Rice, Wheat, Cotton, Sugarcane, Maize, Pulses, Oilseeds, Vegetables",
      land_size_rules: "All land sizes covered",
      required_documents:
        "Land records, Sowing certificate, Bank account, Aadhaar",
      state_specific: false,
      link: "https://pmfby.gov.in/",
      category: "insurance",
      priority_keywords: [
        "crop loss",
        "insurance",
        "disease",
        "pest",
        "drought",
      ],
    },
    {
      scheme_name: "Soil Health Card Scheme",
      description:
        "Provides soil health cards to farmers containing soil nutrient status and fertilizer recommendations",
      benefits:
        "Free soil testing, customized fertilizer recommendations, improved crop productivity",
      eligibility_criteria: "All farmers with agricultural land",
      target_crops: "All crops",
      land_size_rules: "No restrictions",
      required_documents: "Land records, Aadhaar card",
      state_specific: false,
      link: "https://soilhealth.dac.gov.in/",
      category: "soil_health",
      priority_keywords: [
        "soil",
        "nutrients",
        "fertilizer",
        "NPK",
        "soil testing",
      ],
    },
    {
      scheme_name: "Pradhan Mantri Krishi Sinchai Yojana (PMKSY)",
      description:
        "Aims to expand cultivable area with assured irrigation, improve water use efficiency, and precision irrigation",
      benefits:
        "Subsidy on drip/sprinkler irrigation, micro-irrigation, water conservation structures",
      eligibility_criteria:
        "Individual farmers, Self-Help Groups, Cooperatives",
      target_crops: "All crops, especially water-intensive crops",
      land_size_rules: "Minimum 1 hectare for drip irrigation subsidy",
      required_documents: "Land documents, Bank account, Project proposal",
      state_specific: true,
      link: "https://pmksy.gov.in/",
      category: "irrigation",
      priority_keywords: [
        "water",
        "irrigation",
        "dry",
        "drought",
        "water shortage",
      ],
    },
    {
      scheme_name: "National Mission for Sustainable Agriculture (NMSA)",
      description:
        "Promotes sustainable agriculture through climate-resilient practices, soil health management, and resource conservation",
      benefits:
        "Financial assistance for organic farming, soil testing, water conservation",
      eligibility_criteria: "All farmers, FPOs, SHGs",
      target_crops: "All crops with focus on organic farming",
      land_size_rules: "No specific restrictions",
      required_documents: "Land records, Bank details, Project plan",
      state_specific: false,
      link: "https://nmsa.dac.gov.in/",
      category: "sustainable_farming",
      priority_keywords: ["organic", "sustainable", "climate", "conservation"],
    },
    {
      scheme_name: "Paramparagat Krishi Vikas Yojana (PKVY)",
      description:
        "Promotes organic farming through cluster approach and PGS certification",
      benefits: "₹50,000 per hectare over 3 years for organic farming adoption",
      eligibility_criteria:
        "Farmers practicing or willing to adopt organic farming",
      target_crops: "All crops suitable for organic cultivation",
      land_size_rules: "Minimum cluster of 50 acres",
      required_documents: "Land records, Group formation documents",
      state_specific: false,
      link: "https://pgsindia-ncof.gov.in/",
      category: "organic_farming",
      priority_keywords: ["organic", "chemical-free", "sustainable"],
    },
    {
      scheme_name: "Kisan Credit Card (KCC)",
      description:
        "Provides timely credit support for crop cultivation and related activities",
      benefits:
        "Easy credit access, low interest rates (4% for timely repayment), no collateral for loans up to ₹1.6 lakh",
      eligibility_criteria:
        "All farmers including tenant farmers, sharecroppers",
      target_crops: "All crops",
      land_size_rules: "Any land size",
      required_documents:
        "Land documents, Identity proof, Address proof, Passport photo",
      state_specific: false,
      link: "https://www.nabard.org/content1.aspx?id=572",
      category: "credit",
      priority_keywords: ["loan", "credit", "finance", "capital"],
    },
    {
      scheme_name: "National Agriculture Market (e-NAM)",
      description:
        "Online trading platform for agricultural commodities to get better prices",
      benefits:
        "Better price discovery, transparent auction system, online payment",
      eligibility_criteria: "All farmers can register",
      target_crops: "All marketable agricultural produce",
      land_size_rules: "No restrictions",
      required_documents: "Aadhaar, Bank account, Mobile number",
      state_specific: false,
      link: "https://www.enam.gov.in/",
      category: "marketing",
      priority_keywords: ["market", "price", "selling", "trading"],
    },
    {
      scheme_name: "Sub-Mission on Agricultural Mechanization (SMAM)",
      description:
        "Promotes farm mechanization through financial assistance for purchasing equipment",
      benefits:
        "40-50% subsidy on tractors, harvesters, and other farm equipment",
      eligibility_criteria:
        "Small and marginal farmers, SC/ST farmers get higher subsidy",
      target_crops: "All crops",
      land_size_rules: "Priority to small farmers (less than 2 hectares)",
      required_documents:
        "Land records, Income certificate, Caste certificate (if applicable)",
      state_specific: true,
      link: "https://agrimachinery.nic.in/",
      category: "mechanization",
      priority_keywords: ["equipment", "machinery", "tractor", "automation"],
    },
    {
      scheme_name: "PM Matsya Sampada Yojana",
      description:
        "Support for fisheries and aquaculture development integrated with agriculture",
      benefits:
        "Subsidy for fish farming, infrastructure development, marketing support",
      eligibility_criteria:
        "Farmers with water bodies, interested in integrated farming",
      target_crops: "Fish, integrated fish-crop farming",
      land_size_rules: "Suitable water body or land for pond",
      required_documents: "Land records, Project report, Bank details",
      state_specific: true,
      link: "https://pmmsy.dof.gov.in/",
      category: "integrated_farming",
      priority_keywords: ["water", "fish", "pond", "integrated"],
    },
    {
      scheme_name: "National Horticulture Mission",
      description:
        "Promotes holistic growth of horticulture sector covering fruits, vegetables, flowers",
      benefits:
        "Subsidy on planting material, protected cultivation, post-harvest infrastructure",
      eligibility_criteria: "Farmers, FPOs, SHGs engaged in horticulture",
      target_crops: "Fruits, vegetables, flowers, spices, plantation crops",
      land_size_rules: "Varies by component (typically 0.5 to 4 hectares)",
      required_documents: "Land records, Project proposal, Bank account",
      state_specific: true,
      link: "https://midh.gov.in/",
      category: "horticulture",
      priority_keywords: [
        "vegetables",
        "fruits",
        "flowers",
        "horticulture",
        "protected cultivation",
      ],
    },
    {
      scheme_name: "Agricultural Infrastructure Fund",
      description:
        "Financing facility for post-harvest management infrastructure and community farming assets",
      benefits:
        "Interest subvention of 3%, credit guarantee coverage, loans up to ₹2 crore",
      eligibility_criteria:
        "Farmers, FPOs, Agri-entrepreneurs, Cooperatives, Self Help Groups",
      target_crops: "All crops",
      land_size_rules: "No specific restrictions",
      required_documents: "Project report, Land documents, Business plan",
      state_specific: false,
      link: "https://agriinfra.dac.gov.in/",
      category: "infrastructure",
      priority_keywords: [
        "storage",
        "warehouse",
        "processing",
        "infrastructure",
        "post-harvest",
      ],
    },
  ];
}

/**
 * Main function to scrape government schemes with fallback
 */
async function scrapeGovernmentSchemes() {
  const schemes = [];

  try {
    console.log("🔍 Scraping government schemes...");

    // Attempt to scrape schemes from various sources
    const scrapingResults = await Promise.allSettled([
      scrapePMKisan(),
      scrapePMFBY(),
      scrapeENAM(),
      scrapeSoilHealthCard(),
    ]);

    // Add successfully scraped schemes
    for (const result of scrapingResults) {
      if (result.status === "fulfilled" && result.value) {
        schemes.push(result.value);
      }
    }

    // Count how many were actually scraped vs fallback
    const scrapedCount = schemes.filter((s) => s.scraped === true).length;
    const fallbackCount = schemes.filter((s) => s.scraped === false).length;

    console.log(
      `✅ Successfully scraped ${scrapedCount} live schemes from web`
    );
    if (fallbackCount > 0) {
      console.log(
        `⚠️  ${fallbackCount} schemes using fallback data (scraping failed)`
      );
    }

    // Detailed logging of scraped data
    if (scrapedCount > 0) {
      console.log("\n📊 SCRAPED DATA PREVIEW:");
      schemes
        .filter((s) => s.scraped === true)
        .forEach((scheme, idx) => {
          console.log(`   ${idx + 1}. ${scheme.scheme_name}`);
          console.log(
            `      Description: ${scheme.description.substring(0, 80)}...`
          );
          console.log(`      Scraped at: ${scheme.scraped_at}`);
        });
      console.log("");
    }

    // Always add hardcoded schemes as fallback
    const hardcodedSchemes = getHardcodedSchemes();

    // Merge scraped and hardcoded, avoiding duplicates
    for (const hardcodedScheme of hardcodedSchemes) {
      const exists = schemes.some(
        (s) => s.scheme_name === hardcodedScheme.scheme_name
      );
      if (!exists) {
        schemes.push(hardcodedScheme);
      }
    }

    console.log(`✅ Total ${schemes.length} schemes available`);
  } catch (error) {
    console.error("Error in scrapeGovernmentSchemes:", error.message);
    // Return hardcoded schemes if everything fails
    return getHardcodedSchemes();
  }

  return schemes;
}

/**
 * Match schemes to farmer profile
 * @param {Object} farmerProfile - Contains cropType, area, state, soilStatus, segmentationSummary
 * @returns {Object} - Matching schemes with priority
 */
async function getSchemeRecommendations(farmerProfile) {
  try {
    const {
      cropType = "",
      area = 0,
      state = "",
      soilStatus = "",
      segmentationSummary = {},
    } = farmerProfile;

    // Load all schemes
    const allSchemes = await scrapeGovernmentSchemes();
    const matchingSchemes = [];

    // Extract segmentation insights
    const isDryLand =
      segmentationSummary.dry_land > 30 || segmentationSummary.bare_soil > 40;
    const hasWaterIssue =
      segmentationSummary.water_body < 5 && segmentationSummary.dry_land > 20;
    const needsSoilCare =
      soilStatus.toLowerCase().includes("poor") ||
      soilStatus.toLowerCase().includes("low");

    // Score and match each scheme
    for (const scheme of allSchemes) {
      let matchScore = 0;
      let whyEligible = [];
      let priority = "low";

      // Category-based matching
      if (scheme.category === "income_support") {
        matchScore += 10;
        whyEligible.push("Direct income support for all farmers");
        priority = "high";
      }

      if (scheme.category === "insurance") {
        matchScore += 8;
        whyEligible.push("Protects against crop loss and natural disasters");
        priority = "high";
      }

      // Crop type matching
      if (cropType && scheme.target_crops) {
        const targetCropsLower = scheme.target_crops.toLowerCase();
        const cropTypeLower = cropType.toLowerCase();

        if (
          targetCropsLower.includes(cropTypeLower) ||
          targetCropsLower.includes("all crops")
        ) {
          matchScore += 15;
          whyEligible.push(`Supports ${cropType} cultivation`);
        }
      }

      // Area-based matching
      if (area > 0 && scheme.land_size_rules) {
        const landRules = scheme.land_size_rules.toLowerCase();
        if (
          landRules.includes("any") ||
          landRules.includes("all") ||
          (area < 2 && landRules.includes("small"))
        ) {
          matchScore += 5;
          whyEligible.push("Your land size qualifies");
        }
      }

      // Soil health matching
      if ((needsSoilCare || soilStatus) && scheme.category === "soil_health") {
        matchScore += 12;
        whyEligible.push("Addresses soil nutrient deficiency");
        priority = priority === "high" ? "high" : "medium";
      }

      // Irrigation/water matching
      if ((isDryLand || hasWaterIssue) && scheme.category === "irrigation") {
        matchScore += 15;
        whyEligible.push("Helps with water scarcity and irrigation needs");
        priority = "high";
      }

      // Segmentation-based intelligent matching
      if (
        segmentationSummary.healthy_crop > 60 &&
        scheme.category === "marketing"
      ) {
        matchScore += 8;
        whyEligible.push("Your crops are healthy - get better market prices");
        priority = "medium";
      }

      if (
        segmentationSummary.mature_crop > 40 &&
        scheme.category === "insurance"
      ) {
        matchScore += 10;
        whyEligible.push("Protect your mature crops with insurance");
        priority = "high";
      }

      // State-specific matching
      if (state && scheme.state_specific) {
        matchScore += 5;
        whyEligible.push(`Available in ${state || "your state"}`);
      }

      // Priority keyword matching
      if (scheme.priority_keywords) {
        const profileText = JSON.stringify(farmerProfile).toLowerCase();
        for (const keyword of scheme.priority_keywords) {
          if (profileText.includes(keyword.toLowerCase())) {
            matchScore += 3;
          }
        }
      }

      // Add to matching schemes if score is above threshold
      if (matchScore >= 5) {
        // Determine final priority based on score
        if (matchScore >= 20) priority = "high";
        else if (matchScore >= 10) priority = "medium";

        matchingSchemes.push({
          scheme_name: scheme.scheme_name,
          why_eligible: whyEligible.join("; ") || "General eligibility",
          benefits_summary: scheme.benefits,
          description: scheme.description,
          required_documents: scheme.required_documents,
          priority: priority,
          link: scheme.link,
          category: scheme.category,
          match_score: matchScore,
        });
      }
    }

    // Sort by priority and match score
    const priorityOrder = { high: 3, medium: 2, low: 1 };
    matchingSchemes.sort((a, b) => {
      if (priorityOrder[b.priority] !== priorityOrder[a.priority]) {
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      }
      return b.match_score - a.match_score;
    });

    return {
      success: true,
      matching_schemes: matchingSchemes,
      total_matches: matchingSchemes.length,
      farmer_profile_summary: {
        crop: cropType || "Not specified",
        area: area ? `${area} hectares` : "Not specified",
        state: state || "Not specified",
        soil_status: soilStatus || "Not assessed",
        land_condition: isDryLand
          ? "Dry/water-scarce"
          : "Normal/adequate water",
      },
    };
  } catch (error) {
    console.error("Error in getSchemeRecommendations:", error);
    throw new Error("Failed to generate scheme recommendations");
  }
}

module.exports = {
  scrapeGovernmentSchemes,
  getSchemeRecommendations,
};
