const express = require("express");
const router = express.Router();
const { generateDiseaseReport } = require("../controllers/report.controller");
const authMiddleware = require("../middlewares/auth.middleware");

router.post("/disease-report", authMiddleware, generateDiseaseReport);

module.exports = router;
