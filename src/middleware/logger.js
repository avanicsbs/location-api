const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const logger = async (req, res, next) => {
  const start = Date.now();

  res.on("finish", async () => {
    try {
      const responseTime = Date.now() - start;

      await prisma.apiLog.create({
        data: {
          endpoint: req.originalUrl,
          method: req.method,
          responseTime,
          userId: req.userId || null,
          apiKeyId: req.apiKeyId || null,
        },
      });
    } catch (err) {
      console.error("Logging failed:", err);
    }
  });

  next();
};

module.exports = logger;