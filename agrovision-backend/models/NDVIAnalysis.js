const mongoose = require("mongoose");

const ndviSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: false,
  },
  ndvi: {
    type: Number,
    required: true,
  },
  health: {
    type: String,
    required: true,
  },
  advice: {
    type: String,
    required: true,
  },
  imageFilename: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("NDVIAnalysis", ndviSchema);
