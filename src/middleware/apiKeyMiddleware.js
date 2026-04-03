const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const apiKeyMiddleware = async (req, res, next) => {
  try {
    const apiKeyValue = req.headers["x-api-key"];
    const apiSecret = req.headers["x-api-secret"];

    if (!apiKeyValue || !apiSecret) {
      return res.status(401).json({ error: "API key missing" });
    }

    const apiKey = await prisma.apiKey.findUnique({
      where: { key: apiKeyValue },
    });

    if (!apiKey) {
      return res.status(401).json({ error: "Invalid API key" });
    }

    // (Optional: check secret here if hashing used)

    // ✅ attach user + apiKey
    req.userId = apiKey.userId;
    req.apiKeyId = apiKey.id;

    next();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Auth failed" });
  }
};

module.exports = apiKeyMiddleware;