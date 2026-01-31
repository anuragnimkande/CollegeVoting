const Election = require("../models/Election");
const ElectionAllocation = require("../models/ElectionAllocation");

exports.createElection = async (req, res) => {
  try {
    const election = await Election.create(req.body);

    // IMPORTANT: return immediately after success
    console.log("Election created:", election);
    return res.status(201).json({
      message: "Election created successfully",
      election,
    });
  } catch (err) {
    // Duplicate key error
    if (err.code === 11000) {
      return res.status(400).json({
        message: "Election name already exists",
      });
    }

    console.error("Create election error:", err);
    return res.status(500).json({
      message: "Failed to create election",
    });
  }
};

exports.getElections = async (req, res) => {
  const elections = await Election.find();
  res.json(elections);
};

exports.deleteElection = async (req, res) => {
  await Election.findByIdAndDelete(req.params.id);
  res.json({ message: "Election deleted" });
};

exports.allocateElection = async (req, res) => {
  const { electionId, department, year } = req.body;

  if (!electionId) {
    return res.status(400).json({ message: "Election required" });
  }

  await ElectionAllocation.create({
    election: electionId,
    department,
    year,
  });

  res.json({ message: "Election allocated successfully" });
};
