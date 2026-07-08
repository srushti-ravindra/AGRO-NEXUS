const mongoose = require("mongoose");

const pestPredictionSchema = new mongoose.Schema({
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
  pests: [
    {
      name: { type: String, required: true },
      risk: {
        type: String,
        enum: ["High", "Moderate", "Low"],
        required: true,
      },
      description: { type: String, required: false },
      prevention: { type: String, required: false },
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("PestPrediction", pestPredictionSchema);
