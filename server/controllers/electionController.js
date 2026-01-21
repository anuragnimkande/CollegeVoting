const Election = require("../models/Election");

exports.createElection = async (req, res) => {
  try {
    if (!req.body.name) {
      return res.status(400).json({ message: "Election name is required" });
    }

    const election = await Election.create({
      name: req.body.name,
    });

    res.status(201).json(election);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
};

exports.getElections = async (req, res) => {
  const elections = await Election.find();
  res.json(elections);
};
