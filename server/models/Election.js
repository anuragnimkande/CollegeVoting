const mongoose = require("mongoose");

const electionSchema = new mongoose.Schema(
  {
    name: String,
    description: String,
    startDate: Date,
    endDate: Date,
    department: String,
    year: String,
  },
  { timestamps: true },
);

module.exports = mongoose.model("Election", electionSchema);
