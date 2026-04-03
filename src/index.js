const express = require("express");
const cors = require("cors");
const searchRoutes = require("./routes/searchRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
// ✅ middlewares
const logger = require("./middleware/logger");
const limiter = require("./middleware/rateLimiter");

// ✅ routes
const authRoutes = require("./routes/authRoutes");
const apiKeyRoutes = require("./routes/apiKeyRoutes");
const stateRoutes = require("./routes/stateRoutes");
const districtRoutes = require("./routes/districtRoutes");
const subDistrictRoutes = require("./routes/subDistrictRoutes");
const villageRoutes = require("./routes/villageRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// ✅ GLOBAL MIDDLEWARES (before routes)
app.use("/api", logger);
app.use("/api", limiter);
app.use("/api/v1/search", searchRoutes);
app.use("/api/v1/analytics", analyticsRoutes);
// ✅ AUTH + API KEY ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/keys", apiKeyRoutes);

// ✅ API VERSIONING
app.use("/api/v1/states", stateRoutes);
app.use("/api/v1/districts", districtRoutes);
app.use("/api/v1/subdistricts", subDistrictRoutes);
app.use("/api/v1/villages", villageRoutes);

// ✅ HEALTH CHECK
app.get("/", (req, res) => {
  res.send("API Running 🚀");
});

// ✅ START SERVER (ALWAYS LAST)
app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});