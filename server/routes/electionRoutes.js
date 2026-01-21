const express = require("express");
const {
  createElection,
  getElections,
} = require("../controllers/electionController");
const router = express.Router();

router.post("/", createElection);
router.get("/", getElections);

module.exports = router;
