const mongoose = require("mongoose");

const agroReportSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  cropType: {
    type: String,
    required: true,
  },
  location: {
    lat: { type: Number, required: true },
    lon: { type: Number, required: true },
  },
  area: {
    type: Number,
    required: true,
  },
  overview: {
    type: String,
    required: true,
  },
  leafSummary: {
    type: String,
    required: false,
  },
  soilSummary: {
    type: String,
    required: false,
  },
  weatherSummary: {
    type: String,
    required: false,
  },
  fertilizerSummary: {
    type: String,
    required: false,
  },
  pestSummary: {
    type: String,
    required: false,
  },
  yieldSummary: {
    type: String,
    required: false,
  },
  priorityActions: [
    {
      type: String,
    },
  ],
  sevenDayPlan: {
    day1: { type: String, required: false },
    day2: { type: String, required: false },
    day3: { type: String, required: false },
    day4: { type: String, required: false },
    day5: { type: String, required: false },
    day6: { type: String, required: false },
    day7: { type: String, required: false },
  },
  finalRecommendations: [
    {
      type: String,
    },
  ],
  diseasePredictionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "DiseasePrediction",
    required: false,
  },
  fertilizerRequestId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "FertilizerRequest",
    required: false,
  },
  weatherAdvisoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "WeatherAdvisory",
    required: false,
  },
  pestPredictionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "PestPrediction",
    required: false,
  },
  yieldPredictionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "YieldPrediction",
    required: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("AgroReport", agroReportSchema);
