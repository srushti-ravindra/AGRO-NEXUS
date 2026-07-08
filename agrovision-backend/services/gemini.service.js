// services/gemini.service.js

const axios = require("axios");
require("dotenv").config();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// ✅ Your supported models
const FLASH_MODEL = "gemini-2.5-flash";
const PRO_MODEL = "gemini-2.5-pro";

// ✅ Base URL for your valid API tier
const BASE_URL = "https://generativelanguage.googleapis.com/v1beta/models";

/**
 * ✅ Core - Generate content via REST API with retry logic
 * Supports:
 * - Image + text
 * - JSON responses
 * - Automatic retries on 503 errors
 * - Model fallback (Flash -> Pro)
 */
async function generateAIResponse(
  prompt,
  modelName = FLASH_MODEL,
  imageData = null,
  retryCount = 0,
  maxRetries = 3
) {
  try {
    const parts = [];

    if (imageData?.base64 && imageData?.mimeType) {
      parts.push({
        inline_data: {
          mime_type: imageData.mimeType,
          data: imageData.base64,
        },
      });
    }

    parts.push({ text: prompt });

    const response = await axios.post(
      `${BASE_URL}/${modelName}:generateContent?key=${GEMINI_API_KEY}`,
      {
        contents: [{ parts }],
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 8192,
        },
      },
      {
        headers: { "Content-Type": "application/json" },
        timeout: 120000, // 120 seconds (2 minutes) timeout
      }
    );

    const text = response?.data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) {
      console.error("❌ Empty Gemini response:", response.data);
      throw new Error("Empty response from Gemini");
    }

    return text;
  } catch (error) {
    const errorCode = error.response?.data?.error?.code;
    const errorStatus = error.response?.data?.error?.status;

    // ✅ Handle 503 UNAVAILABLE (Model Overloaded)
    if (
      (errorCode === 503 || errorStatus === "UNAVAILABLE") &&
      retryCount < maxRetries
    ) {
      const waitTime = Math.min(1000 * Math.pow(2, retryCount), 8000); // Exponential backoff: 1s, 2s, 4s, 8s max
      console.log(
        `⚠️ Model ${modelName} overloaded. Retrying in ${
          waitTime / 1000
        }s... (Attempt ${retryCount + 1}/${maxRetries})`
      );

      await new Promise((resolve) => setTimeout(resolve, waitTime));

      // Try fallback to Pro model on second retry if using Flash
      const fallbackModel =
        retryCount === 1 && modelName === FLASH_MODEL ? PRO_MODEL : modelName;
      if (fallbackModel !== modelName) {
        console.log(`🔄 Switching from ${modelName} to ${fallbackModel}`);
      }

      return generateAIResponse(
        prompt,
        fallbackModel,
        imageData,
        retryCount + 1,
        maxRetries
      );
    }

    console.error(
      `❌ Gemini Error (Model: ${modelName}):`,
      error.response?.data || error.message
    );
    throw new Error(
      `Gemini Generation Failed: ${
        error.response?.data?.error?.message || error.message
      }`
    );
  }
}

/**
 * ✅ Strict JSON extractor
 * Removes markdown + extracts JSON safely
 */
// function extractJsonStrict(text) {
//   try {
//     let clean = text.replace(/```json/g, "").replace(/```/g, "").trim();
//     return JSON.parse(clean);
//   } catch {
//     const match = text.match(/\{[\s\S]*\}/);
//     if (match) return JSON.parse(match[0]);
//     throw new Error("Invalid JSON received from Gemini API");
//   }
// }

function extractJsonStrict(text) {
  try {
    let clean = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    // ✅ Case 1: Gemini wrapped JSON inside "json": { ... }
    const jsonKeyIndex = clean.indexOf('"json"');
    if (jsonKeyIndex !== -1) {
      let start = clean.indexOf("{", jsonKeyIndex);
      let depth = 0;
      let end = start;
      let inString = false;
      let escapeNext = false;

      while (end < clean.length) {
        const char = clean[end];

        if (escapeNext) {
          escapeNext = false;
          end++;
          continue;
        }

        if (char === "\\") {
          escapeNext = true;
          end++;
          continue;
        }

        if (char === '"') {
          inString = !inString;
        }

        if (!inString) {
          if (char === "{") depth++;
          if (char === "}") depth--;
        }

        end++;
        if (!inString && depth === 0) break;
      }

      const inner = clean.slice(start, end);
      return JSON.parse(inner);
    }

    // ✅ Case 2: Raw JSON object without wrapper (Weather/Pest/Yield)
    let start = clean.indexOf("{");
    if (start === -1) throw new Error("No JSON found");

    let depth = 0;
    let end = start;
    let inString = false;
    let escapeNext = false;

    while (end < clean.length) {
      const char = clean[end];

      if (escapeNext) {
        escapeNext = false;
        end++;
        continue;
      }

      if (char === "\\") {
        escapeNext = true;
        end++;
        continue;
      }

      if (char === '"') {
        inString = !inString;
      }

      if (!inString) {
        if (char === "{") depth++;
        if (char === "}") depth--;
      }

      end++;
      if (!inString && depth === 0) break;
    }

    const jsonText = clean.slice(start, end);
    return JSON.parse(jsonText);
  } catch (e) {
    console.error("JSON Recovery Failed:", e);
    console.error("Failed JSON text:", text.substring(0, 500));
    
    // Check if response was truncated
    if (text.length > 3000 && !text.trim().endsWith("}")) {
      console.error("⚠️ Response appears truncated - increase maxOutputTokens");
    }
    
    throw new Error("❌ Gemini returned invalid JSON");
  }
}

/**
 * ✅ LEAF ANALYSIS - WITH STRONG SYSTEM PROMPT
 */
async function analyzeLeafGemini(base64, mimeType, cropType) {
  const prompt = `
You are an expert agricultural plant pathologist specializing in Indian crops.

Your task:
Analyze the uploaded leaf image visually and return STRICT JSON ONLY.

Rules:
- No extra text
- No markdown
- No explanations outside JSON
- Be confident but realistic
- If the leaf appears healthy, return "Healthy" with high confidence

Return JSON:
{
  "disease": "",
  "confidence": 0.0,
  "description": "",
  "symptoms": [],
  "causes": [],
  "treatment": {
    "immediate": [],
    "preventive": [],
    "organic": [],
    "chemical": []
  },
  "severity": "",
  "spreadRisk": ""
}
`;

  const text = await generateAIResponse(prompt, FLASH_MODEL, {
    base64,
    mimeType,
  });

  return extractJsonStrict(text);
}

/**
 * ✅ FERTILIZER RECOMMENDATION
 */
async function getFertilizerRecommendation(fieldData, leafAnalysis) {
  const prompt = `
You are an agricultural fertilizer expert.

Use this data:

FIELD DATA:
${JSON.stringify(fieldData)}

LEAF ANALYSIS:
${JSON.stringify(leafAnalysis)}

RETURN STRICT JSON ONLY.

FORMAT:

{
  "json": {
    "npkRecommendation": {"n": 0, "p": 0, "k": 0},
    "soilStatus": "",
    "recommendations": [],
    "organicAlternatives": [],
    "applicationSchedule": [],
    "estimatedCost": "",
    "warnings": []
  },
  "explanation": ""
}

CRITICAL RULES:
- Keep recommendations array to MAX 5 items
- Keep organicAlternatives array to MAX 3 items  
- Keep applicationSchedule array to MAX 4 items
- Keep warnings array to MAX 3 items
- Keep estimatedCost under 150 characters
- Keep soilStatus under 200 characters
- explanation MUST be a single line string with bullet points separated by spaces
- Use \\n for line breaks if needed, NOT actual newlines
- NO Markdown formatting
- NO unescaped quotes
- NO extra text outside JSON
- Format: "Point 1. Point 2. Point 3."
`;

  const text = await generateAIResponse(prompt, FLASH_MODEL);
  console.log("🔥 FERTILIZER RAW OUTPUT:\n", text);

  return extractJsonStrict(text);
}

/**
 * ✅ WEATHER ADVISORY
 */
async function getWeatherAdvisory(lat, lon, cropType) {
  const prompt = `
You are an agricultural weather advisor.

Return STRICT JSON:
{
  "currentConditions": "",
  "forecast": "",
  "advisories": [],
  "irrigation": "",
  "pestRisk": "",
  "diseaseRisk": "",
  "operations": "",
  "alerts": []
}
`;

  const text = await generateAIResponse(prompt);
  return extractJsonStrict(text);
}

/**
 * ✅ PEST PREDICTIONS
 */
async function getPestPredictions(lat, lon, cropType) {
  const prompt = `
You are an agricultural pest expert.

Return STRICT JSON:
{
  "riskLevel": "",
  "commonPests": [],
  "seasonalRisks": "",
  "ipmStrategy": "",
  "monitoring": "",
  "preventiveMeasures": [],
  "estimatedLoss": "",
  "costEstimate": ""
}
`;

  const text = await generateAIResponse(prompt);
  return extractJsonStrict(text);
}

/**
 * ✅ YIELD PREDICTION
 */
async function getYieldPrediction(fieldData, leafAnalysis) {
  const prompt = `
You are an agricultural economist.

Return STRICT JSON:
{
  "yieldPrediction": "",
  "factors": "",
  "healthImpact": "",
  "recommendations": [],
  "economicAnalysis": "",
  "marketInsights": "",
  "comparisonWithAverage": "",
  "improvements": []
}
`;

  const text = await generateAIResponse(prompt);
  return extractJsonStrict(text);
}

/**
 * ✅ FULL AGRO REPORT - USE PRO MODEL
 */
async function generateAgroReport(reportContext) {
  const prompt = `
You are a senior agricultural advisor.

Combine all provided analyses and generate a full farm report.

Return STRICT JSON:
{
  "executiveSummary": "",
  "detailedAnalysis": "",
  "actionPlan": "",
  "economicProjection": "",
  "riskAssessment": "",
  "timeline": "",
  "sustainabilityRecommendations": [],
  "nextReviewDate": "",
  "contactAdvice": ""
}
`;

  const text = await generateAIResponse(prompt, PRO_MODEL);
  return extractJsonStrict(text);
}

/**
 * ✅ DRONE REPORT
 */
async function generateDroneReportWithGemini(segmentationSummary, metadata) {
  const prompt = `
You are a precision agriculture expert analyzing drone segmentation.

Return STRICT JSON:
{
  "summary": "",
  "segmentationInsights": "",
  "spatialAnalysis": "",
  "recommendations": [],
  "yieldImpact": "",
  "nextSteps": [],
  "comparisonWithPrevious": ""
}
`;

  const text = await generateAIResponse(prompt, FLASH_MODEL);
  return extractJsonStrict(text);
}

module.exports = {
  generateAIResponse,
  analyzeLeafGemini,
  getFertilizerRecommendation,
  getWeatherAdvisory,
  getPestPredictions,
  getYieldPrediction,
  generateAgroReport,
  generateDroneReportWithGemini,
  extractJsonStrict,
};
