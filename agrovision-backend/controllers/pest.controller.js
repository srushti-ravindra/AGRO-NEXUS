const PestPrediction = require("../models/PestPrediction");

const predictPest = async (req, res) => {
  try {
    const { crop, temperature, humidity, location } = req.body;

    if (
      !crop ||
      temperature === undefined ||
      humidity === undefined ||
      !location
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Generate mock risk score
    const riskScore = Math.random();

    // Determine pest based on crop
    const cropLower = crop.toLowerCase();
    let pest = "Unknown Pest";

    if (cropLower.includes("rice")) {
      pest = "Brown Planthopper";
    } else if (cropLower.includes("wheat")) {
      pest = "Rust";
    } else if (cropLower.includes("maize") || cropLower.includes("corn")) {
      pest = "Fall Armyworm";
    } else if (cropLower.includes("cotton")) {
      pest = "Bollworm";
    } else if (cropLower.includes("tomato")) {
      pest = "Whitefly";
    } else if (cropLower.includes("potato")) {
      pest = "Late Blight";
    } else {
      pest = "General Pest";
    }

    // Determine severity
    let severity;
    let advice;

    if (riskScore < 0.3) {
      severity = "Low";
      advice =
        "Risk is low. Continue regular monitoring and maintain preventive measures.";
    } else if (riskScore < 0.7) {
      severity = "Medium";
      advice =
        "Moderate risk detected. Increase monitoring frequency and consider applying organic pesticides.";
    } else {
      severity = "High";
      advice =
        "High risk! Immediate action required. Apply recommended pesticides and consult agricultural experts.";
    }

    await PestPrediction.create({
      userId: req.user?.id || null,
      crop,
      pest,
      riskScore: parseFloat(riskScore.toFixed(2)),
      severity,
      advice,
      location,
    });

    res.status(200).json({
      pest,
      riskScore: parseFloat(riskScore.toFixed(2)),
      severity,
      advice,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { predictPest };
