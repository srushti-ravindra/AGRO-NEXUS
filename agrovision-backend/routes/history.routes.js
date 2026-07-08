const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/auth.middleware");
const {
  getDiseaseHistory,
  getPestHistory,
  getNDVIHistory,
  getFertilizerHistory,
  getWeatherHistory,
  getStoreHistory,
} = require("../controllers/history.controller");

router.get("/disease", authMiddleware, getDiseaseHistory);
router.get("/pest", authMiddleware, getPestHistory);
router.get("/ndvi", authMiddleware, getNDVIHistory);
router.get("/fertilizer", authMiddleware, getFertilizerHistory);
router.get("/weather", authMiddleware, getWeatherHistory);
router.get("/stores", authMiddleware, getStoreHistory);


module.exports = router;
