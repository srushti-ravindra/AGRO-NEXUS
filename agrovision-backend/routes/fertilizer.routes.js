const express = require("express");
const router = express.Router();
const { recommendFertilizer } = require("../controllers/fertilizer.controller");
const authMiddleware = require("../middlewares/auth.middleware");

router.post("/recommend", authMiddleware, recommendFertilizer);

module.exports = router;
