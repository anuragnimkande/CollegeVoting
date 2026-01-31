const express = require("express");
const {
  createElection,
  getElections,
  allocateElection,
  deleteElection,
} = require("../controllers/electionController");
const router = express.Router();

router.post("/", createElection);
router.get("/", getElections);
router.post("/allocate", allocateElection);
router.delete("/:id", deleteElection);

module.exports = router;
