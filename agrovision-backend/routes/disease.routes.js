const express = require("express");
const multer = require("multer");
const router = express.Router();
const {
  predictDisease,
  predictDiseaseGemini,
  generateFullReport,
} = require("../controllers/disease.controller");
const {
  analyzeUsingLocalModel,
} = require("../controllers/localModel.controller");
const authMiddleware = require("../middlewares/auth.middleware");

const upload = multer({ dest: "uploads/" });

router.post("/predict", authMiddleware, upload.single("image"), predictDisease);
router.post(
  "/local-model",
  authMiddleware,
  upload.single("image"),
  analyzeUsingLocalModel
);
router.post(
  "/gemini-predict",
  authMiddleware,
  upload.single("image"),
  predictDiseaseGemini
);
router.post("/full-report", authMiddleware, upload.single("image"), generateFullReport);
  

module.exports = router;
