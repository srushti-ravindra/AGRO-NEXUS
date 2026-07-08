const FertilizerRequest = require("../models/FertilizerRequest");

const recommendFertilizer = async (req, res) => {
  try {
    const { crop, nitrogen, phosphorus, potassium, soilType } = req.body;

    if (
      !crop ||
      nitrogen === undefined ||
      phosphorus === undefined ||
      potassium === undefined ||
      !soilType
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const recommendations = [];
    let fertilizerType = [];

    // Nutrient deficiency checks
    if (nitrogen < 50) {
      recommendations.push(
        "Add nitrogen-rich fertilizer (e.g., Urea, Ammonium Nitrate)"
      );
      fertilizerType.push("Nitrogen-based");
    }

    if (phosphorus < 30) {
      recommendations.push("Add phosphorus-rich fertilizer (e.g., DAP, SSP)");
      fertilizerType.push("Phosphorus-based");
    }

    if (potassium < 20) {
      recommendations.push("Add potassium-rich fertilizer (e.g., MOP, SOP)");
      fertilizerType.push("Potassium-based");
    }

    // Crop-specific recommendations
    const cropLower = crop.toLowerCase();
    if (
      cropLower === "wheat" ||
      cropLower === "rice" ||
      cropLower === "maize"
    ) {
      if (nitrogen < 80) {
        recommendations.push(
          `${crop} requires higher nitrogen levels. Consider additional nitrogen fertilizer.`
        );
      }
    }

    if (cropLower === "pulses" || cropLower === "legumes") {
      recommendations.push(
        `${crop} benefits from phosphorus. Ensure adequate P levels.`
      );
    }

    // Soil type adjustments
    const soilLower = soilType.toLowerCase();
    if (soilLower === "sandy") {
      recommendations.push(
        "Sandy soil drains quickly. Use slow-release fertilizers and apply in smaller doses."
      );
    } else if (soilLower === "clay") {
      recommendations.push(
        "Clay soil retains nutrients well. Avoid over-fertilization."
      );
    } else if (soilLower === "loamy") {
      recommendations.push("Loamy soil is ideal. Maintain balanced NPK ratio.");
    }

    // Generate summary
    const recommendedFertilizer =
      fertilizerType.length > 0
        ? fertilizerType.join(", ")
        : "Balanced NPK fertilizer";

    const advice =
      recommendations.length > 0
        ? recommendations.join(" ")
        : "Your soil nutrient levels are adequate. Maintain current fertilization practices.";

    await FertilizerRequest.create({
      userId: req.user?.id || null,
      crop,
      nitrogen,
      phosphorus,
      potassium,
      soilType,
      recommendedFertilizer,
      advice,
    });

    res.status(200).json({
      recommendedFertilizer,
      advice,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { recommendFertilizer };
