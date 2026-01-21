const mongoose = require("mongoose");

const candidateSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    election: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Election",
      required: true,
    },
    department: {
      type: String,
    },
    year: {
      type: String,
    },
    agenda: {
      type: String,
    },
    logo: {
      type: String, // store file path
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Candidate", candidateSchema);
