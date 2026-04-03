const express = require("express");
const router = express.Router();
const { getStates } = require("../controllers/stateController");

router.get("/", getStates);

module.exports = router;