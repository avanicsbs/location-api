const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.getSubDistricts = async (req, res) => {
  const { districtId } = req.query;

  const subs = await prisma.subDistrict.findMany({
    where: { districtId: Number(districtId) },
    orderBy: { name: "asc" },
  });

  res.json(subs);
};