const User = require("../models/User");
const Election = require("../models/Election");
const Candidate = require("../models/Candidate");
// const Vote = require("../models/Vote"); // if you have votes

exports.getDashboardStats = async (req, res) => {
  try {
    const users = await User.countDocuments({ role: "student" });
    const elections = await Election.countDocuments();
    const candidates = await Candidate.countDocuments();
    // const votes = await Vote.countDocuments();

    console.log("Dashboard stats fetched");
    console.log({ users, elections, candidates });

    res.json({
      users,
      elections,
      candidates,
      votes: 0, // replace when Vote model exists
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to load stats" });
  }
};
