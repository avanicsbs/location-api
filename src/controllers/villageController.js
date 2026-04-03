const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const getVillages = async (req, res) => {
  try {
    const { search = "", page = 1, limit = 10 } = req.query;

    const skip = (page - 1) * limit;

    // 🔍 WHERE condition
    const where = {
      name: {
        contains: search,
        mode: "insensitive", // case-insensitive search
      },
    };

    // 📦 Fetch data
    const villages = await prisma.village.findMany({
      where,
      skip: Number(skip),
      take: Number(limit),
      orderBy: {
        name: "asc",
      },
    });

    // 📊 Total count
    const total = await prisma.village.count({ where });

    res.json({
      data: villages,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch villages" });
  }
};

module.exports = { getVillages };