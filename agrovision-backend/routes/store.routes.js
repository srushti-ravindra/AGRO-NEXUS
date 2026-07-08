const express = require("express");
const router = express.Router();
const { getNearbyStores } = require("../controllers/store.controller");
const authMiddleware = require("../middlewares/auth.middleware");

router.post("/nearby",authMiddleware, getNearbyStores);

module.exports = router;
