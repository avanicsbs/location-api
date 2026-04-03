const crypto = require("crypto");

function generateApiKey() {
  const key = "ak_" + crypto.randomBytes(16).toString("hex");
  const secret = crypto.randomBytes(32).toString("hex");

  return { key, secret };
}

function hashSecret(secret) {
  return crypto.createHash("sha256").update(secret).digest("hex");
}

module.exports = { generateApiKey, hashSecret };