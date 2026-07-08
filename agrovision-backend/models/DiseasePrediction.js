const mongoose = require("mongoose");

const DiseasePredictionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    cropType: {
      type: String,
      default: "Unknown",
    },
    area: {
      type: Number,
      default: 0,
    },
    ph: {
      type: Number,
      default: 7,
    },
    nutrients: {
      nitrogen: { type: Number, default: 0 },
      phosphorus: { type: Number, default: 0 },
      potassium: { type: Number, default: 0 },
    },
    location: {
      lat: { type: Number, default: 0 },
      lon: { type: Number, default: 0 },
    },
    diagnosis: {
      type: String,
      default: "Unknown",
    },
    disease: {
      type: String,
      default: "Unknown",
    },
    confidence: {
      type: Number,
      default: 0,
    },
    advice: {
      type: String,
      default: "",
    },
    finalReport: {
      type: Object,
      default: null,
    },
    imageFilename: {
      type: String,
      default: null,
    },
    source: {
      type: String,
      enum: ["MODEL", "GEMINI", "GEMINI-FULL"],
      default: "GEMINI",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "DiseasePrediction",
  DiseasePredictionSchema
);
