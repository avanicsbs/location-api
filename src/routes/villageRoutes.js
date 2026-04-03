const express = require("express");
const router = express.Router();

const { getVillages } = require("../controllers/villageController");

const apiKeyMiddleware = require("../middleware/apiKeyMiddleware");

router.get("/", apiKeyMiddleware, getVillages);

module.exports = router;
const authMiddleware = require("../middleware/authMiddleware");

router.get("/", authMiddleware, getVillages);