const mongoose = require("mongoose");

const fertilizerSchema = new mongoose.Schema({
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
  currentNutrients: {
    nitrogen: { type: Number, required: true },
    phosphorus: { type: Number, required: true },
    potassium: { type: Number, required: true },
    sulphur: { type: Number, required: false },
    zn: { type: Number, required: false },
    fe: { type: Number, required: false },
  },
  ph: {
    type: Number,
    required: true,
  },
  reasoning: {
    type: String,
    required: true,
  },
  nutrientAmounts: {
    n: { type: Number, required: true },
    p: { type: Number, required: true },
    k: { type: Number, required: true },
    s: { type: Number, required: false },
    zn: { type: Number, required: false },
    fe: { type: Number, required: false },
  },
  totalFertilizer: {
    n: { type: Number, required: true },
    p: { type: Number, required: true },
    k: { type: Number, required: true },
    s: { type: Number, required: false },
    zn: { type: Number, required: false },
    fe: { type: Number, required: false },
  },
  applicationSchedule: {
    type: String,
    required: true,
  },
  totalCost: {
    type: Number,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("FertilizerRequest", fertilizerSchema);
