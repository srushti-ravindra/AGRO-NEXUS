const express = require("express");
const router = express.Router();
const { getWeatherAdvice } = require("../controllers/weather.controller");
const authMiddleware = require("../middlewares/auth.middleware");

router.post("/advice", authMiddleware, getWeatherAdvice);

module.exports = router;
