const express = require("express");
const upload = require("../middleware/upload");
const {
  addCandidate,
  getCandidates,
  updateCandidate,
  deleteCandidate,
} = require("../controllers/candidateController");

const router = express.Router();

router.post("/", upload.single("logo"), addCandidate);
router.get("/", getCandidates);
router.put("/:id", upload.single("logo"), updateCandidate);
router.delete("/:id", deleteCandidate);

module.exports = router;
