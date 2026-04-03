const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// 📊 Total API calls
const totalRequests = async (req, res) => {
  const count = await prisma.apiLog.count();
  res.json({ totalRequests: count });
};

// 👤 Requests per user
const requestsPerUser = async (req, res) => {
  const data = await prisma.apiLog.groupBy({
    by: ["userId"],
    _count: { userId: true },
  });

  res.json(data);
};

// 🔑 Requests per API key
const requestsPerApiKey = async (req, res) => {
  const data = await prisma.apiLog.groupBy({
    by: ["apiKeyId"],
    _count: { apiKeyId: true },
  });

  res.json(data);
};

// ⚡ Avg response time
const avgResponseTime = async (req, res) => {
  const result = await prisma.apiLog.aggregate({
    _avg: {
      responseTime: true,
    },
  });

  res.json({ avgResponseTime: result._avg.responseTime });
};

module.exports = {
  totalRequests,
  requestsPerUser,
  requestsPerApiKey,
  avgResponseTime,
};