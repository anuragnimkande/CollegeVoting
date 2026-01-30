const express = require("express");
const {
  getUsers,
  deleteUser,
  toggleBan,
} = require("../controllers/userController");

const router = express.Router();

router.get("/", getUsers);
router.delete("/:id", deleteUser);
router.put("/:id/ban", toggleBan);

module.exports = router;
