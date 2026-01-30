const User = require("../models/User");

// GET all users
exports.getUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};

// DELETE user
exports.deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
};

// BAN / UNBAN user
exports.toggleBan = async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { isBanned: req.body.isBanned },
    { new: true },
  );
  res.json(user);
};
