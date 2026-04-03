const fs = require("fs");
const csv = require("csv-parser");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  console.log("🚀 Starting import...");

  const results = [];

  fs.createReadStream("data.csv")
    .pipe(
      csv({
        mapHeaders: ({ header }) =>
          header.replace(/\uFEFF/g, "").trim(),
      })
    )
    .on("data", (data) => results.push(data))
    .on("end", async () => {
      console.log("📦 Total rows:", results.length);

      try {
        // ✅ COUNTRY
        const country = await prisma.country.upsert({
          where: { code: "IN" },
          update: {},
          create: {
            name: "India",
            code: "IN",
          },
        });

        // ==============================
        // ✅ STEP 1 — UNIQUE STATES
        // ==============================
        const states = {};
        const districts = {};
        const subDistricts = [];
        const villages = [];

        for (const row of results) {
          const stateCode = row["MDDS STC"];
          const stateName = row["STATE NAME"];

          const districtCode = row["MDDS DTC"];
          const districtName = row["DISTRICT NAME"];

          const subCode = row["MDDS Sub_DT"];
          const subName = row["SUB-DISTRICT NAME"];

          const villageCode = row["MDDS PLCN"];
          const villageName = row["Area Name"];

          if (!villageCode || !villageName) continue;

          states[stateCode] = {
            code: stateCode,
            name: stateName,
            countryId: country.id,
          };

          districts[districtCode] = {
            code: districtCode,
            name: districtName,
            stateCode,
          };

          subDistricts.push({
            code: subCode,
            name: subName,
            districtCode,
          });

          villages.push({
            code: villageCode,
            name: villageName,
            subCode,
          });
        }

        // ==============================
        // ✅ INSERT STATES
        // ==============================
        await prisma.state.createMany({
          data: Object.values(states),
          skipDuplicates: true,
        });

        const stateRecords = await prisma.state.findMany();

        const stateMap = {};
        stateRecords.forEach((s) => (stateMap[s.code] = s.id));

        // ==============================
        // ✅ INSERT DISTRICTS
        // ==============================
        const districtData = Object.values(districts).map((d) => ({
          code: d.code,
          name: d.name,
          stateId: stateMap[d.stateCode],
        }));

        await prisma.district.createMany({
          data: districtData,
          skipDuplicates: true,
        });

        const districtRecords = await prisma.district.findMany();

        const districtMap = {};
        districtRecords.forEach((d) => (districtMap[d.code] = d.id));

        // ==============================
        // ✅ INSERT SUBDISTRICTS
        // ==============================
        const subData = subDistricts.map((s) => ({
          code: s.code,
          name: s.name,
          districtId: districtMap[s.districtCode],
        }));

        await prisma.subDistrict.createMany({
          data: subData,
          skipDuplicates: true,
        });

        const subRecords = await prisma.subDistrict.findMany();

        const subMap = {};
        subRecords.forEach((s) => (subMap[s.code] = s.id));

        // ==============================
        // ✅ INSERT VILLAGES (BATCH)
        // ==============================
        const villageData = villages.map((v) => ({
          code: v.code,
          name: v.name,
          subDistrictId: subMap[v.subCode],
        }));

        // 🔥 split into chunks (important)
        const chunkSize = 1000;

        for (let i = 0; i < villageData.length; i += chunkSize) {
          const chunk = villageData.slice(i, i + chunkSize);

          await prisma.village.createMany({
            data: chunk,
            skipDuplicates: true,
          });

          console.log(`✅ Inserted ${i + chunk.length}`);
        }

        console.log("🎉 FAST Import completed!");
      } catch (err) {
        console.error("❌ Error:", err);
      } finally {
        await prisma.$disconnect();
      }
    });
}

main();