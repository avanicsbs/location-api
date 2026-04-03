const express = require("express");
const router = express.Router();
const { getSubDistricts } = require("../controllers/subDistrictController");

router.get("/", getSubDistricts);

module.exports = router;