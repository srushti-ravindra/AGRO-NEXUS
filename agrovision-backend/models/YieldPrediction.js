const mongoose = require("mongoose");

const yieldPredictionSchema = new mongoose.Schema({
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
  expectedYield: {
    type: Number,
    required: true,
  },
  yieldUnit: {
    type: String,
    required: true,
  },
  yieldPerHectare: {
    type: Number,
    required: true,
  },
  potentialLossPercent: {
    type: Number,
    required: false,
  },
  lossReason: {
    type: String,
    required: false,
  },
  mitigationAdvice: [
    {
      type: String,
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("YieldPrediction", yieldPredictionSchema);
