const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.getDistricts = async (req, res) => {
  const { stateId } = req.query;

  const districts = await prisma.district.findMany({
    where: { stateId: Number(stateId) },
    orderBy: { name: "asc" },
  });

  res.json(districts);
};