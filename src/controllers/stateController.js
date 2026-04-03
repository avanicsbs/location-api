const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.getStates = async (req, res) => {
  const states = await prisma.state.findMany({
    orderBy: { name: "asc" },
  });

  res.json(states);
};