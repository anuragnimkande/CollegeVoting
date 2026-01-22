const express = require("express");
const upload = require("../middleware/upload"); // MUST export a function
const {
  addCandidate,
  getCandidates,
  updateCandidate,
  deleteCandidate,
} = require("../controllers/candidateController");

const router = express.Router();

// ADD candidate (with logo)
router.post("/", upload.single("logo"), addCandidate);

// GET all candidates
router.get("/", getCandidates);

// UPDATE candidate
router.put("/:id", upload.single("logo"), updateCandidate);

// DELETE candidate
router.delete("/:id", deleteCandidate);

console.log("upload.single:", typeof upload.single);

module.exports = router;
