const mongoose = require("mongoose");

const storeSearchSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: false,
  },
  input: {
    type: String,
    required: true,
  },
  stores: [
    {
      name: String,
      address: String,
      distance: Number,
      contact: String,
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("StoreSearch", storeSearchSchema);
