const express = require("express");
const router = express.Router();

const { createApiKey } = require("../controllers/apiKeyController");
const authMiddleware = require("../middleware/authMiddleware");

// 🔐 protected route
router.post("/create", authMiddleware, createApiKey);

module.exports = router;