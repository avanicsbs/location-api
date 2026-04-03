const express = require("express");
const router = express.Router();

const { searchLocation } = require("../controllers/searchController");

router.get("/", searchLocation);

module.exports = router;