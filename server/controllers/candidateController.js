// UPDATE candidate
exports.updateCandidate = async (req, res) => {
  try {
    const updateData = {
      name: req.body.name,
      department: req.body.department,
      year: req.body.year,
      agenda: req.body.agenda,
    };

    if (req.file) {
      updateData.logo = req.file.path;
    }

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
