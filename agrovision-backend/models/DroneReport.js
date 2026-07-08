const mongoose = require("mongoose");

const droneReportSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  cropType: {
    type: String,
    required: false,
  },
  location: {
    lat: { type: Number, required: false },
    lon: { type: Number, required: false },
  },
  area: {
    type: Number,
    required: false,
  },
  segmentation: {
    healthy: { type: Number, required: true },
    mature: { type: Number, required: true },
    dry: { type: Number, required: true },
    soil: { type: Number, required: true },
    water: { type: Number, required: true },
    other: { type: Number, required: false },
  },
  totalMasks: {
    type: Number,
    required: false,
  },
  report: {
    overview: { type: String, required: false },
    crop_health_score: { type: Number, required: false },
    crop_health_analysis: { type: String, required: false },
    harvest_readiness: { type: String, required: false },
    water_management: { type: String, required: false },
    soil_health: { type: String, required: false },
    stress_indicators: [{ type: String }],
    recommendations: [{ type: String }],
    priority_actions: [{ type: String }],
    estimated_yield_impact: { type: String, required: false },
  },
  imageFilename: {
    type: String,
    required: true,
  },
  segmentedImagePath: {
    type: String,
    required: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("DroneReport", droneReportSchema);
