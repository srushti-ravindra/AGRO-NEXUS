const mongoose = require("mongoose");

const weatherSchema = new mongoose.Schema({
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
  summary: {
    type: String,
    required: true,
  },
  temperature: {
    type: String,
    required: false,
  },
  precipitation: {
    type: String,
    required: false,
  },
  wind: {
    type: String,
    required: false,
  },
  humidity: {
    type: String,
    required: false,
  },
  impact: {
    type: String,
    required: false,
  },
  recommendations: {
    irrigation: { type: String, required: false },
    fertilizer: { type: String, required: false },
    pesticide: { type: String, required: false },
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("WeatherAdvisory", weatherSchema);
