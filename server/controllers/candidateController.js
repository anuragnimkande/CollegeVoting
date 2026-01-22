const Candidate = require("../models/Candidate");

// ADD candidate
exports.addCandidate = async (req, res) => {
  try {
    const candidate = await Candidate.create({
      name: req.body.name,
      election: req.body.electionId,
      department: req.body.department,
      year: req.body.year,
      agenda: req.body.agenda,
      logo: req.file ? req.file.path : null,
    });
    res.status(201).json(candidate);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// GET candidates
exports.getCandidates = async (req, res) => {
  const candidates = await Candidate.find().populate("election");
  res.json(candidates);
};

// UPDATE candidate
exports.updateCandidate = async (req, res) => {
  try {
    const updateData = {
      name: req.body.name,
      department: req.body.department,
      year: req.body.year,
      agenda: req.body.agenda,
    };
    if (req.file) updateData.logo = req.file.path;

    const candidate = await Candidate.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true },
    );

    res.json(candidate);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE candidate
exports.deleteCandidate = async (req, res) => {
  try {
    await Candidate.findByIdAndDelete(req.params.id);
    res.json({ message: "Candidate deleted" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
