const express = require("express");
const router = express.Router();
const { predictPest } = require("../controllers/pest.controller");
const authMiddleware = require("../middlewares/auth.middleware");

router.post("/predict", authMiddleware, predictPest);

module.exports = router;
