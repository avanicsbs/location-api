const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function test() {
  const data = await prisma.village.findMany();
  console.log(data.length);
}

test();