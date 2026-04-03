const { PrismaClient } = require("@prisma/client");
const { generateApiKey, hashSecret } = require("../utils/generateApiKey");

const prisma = new PrismaClient();

// ✅ CREATE API KEY
const createApiKey = async (req, res) => {
  try {
    const userId = req.user.userId; // from JWT

    const { key, secret } = generateApiKey();

    await prisma.apiKey.create({
      data: {
        key,
        secretHash: hashSecret(secret),
        userId,
      },
    });

    res.json({
      message: "API Key created",
      key,
      secret, // ⚠️ show only once
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create API key" });
  }
};

module.exports = { createApiKey };