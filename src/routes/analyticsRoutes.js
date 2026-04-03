const express = require("express");
const router = express.Router();

const {
  totalRequests,
  requestsPerUser,
  requestsPerApiKey,
  avgResponseTime,
} = require("../controllers/analyticsController");

router.get("/total", totalRequests);
router.get("/per-user", requestsPerUser);
router.get("/per-key", requestsPerApiKey);
router.get("/avg-time", avgResponseTime);

module.exports = router;