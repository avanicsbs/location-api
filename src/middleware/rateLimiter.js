const rateLimit = require("express-rate-limit");

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
  keyGenerator: (req) => req.headers["x-api-key"] || req.ip,
  message: { error: "Rate limit exceeded" },
});

module.exports = limiter;