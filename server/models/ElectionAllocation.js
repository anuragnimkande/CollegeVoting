const mongoose = require("mongoose");

const electionAllocationSchema = new mongoose.Schema(
  {
    election: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Election",
      required: true,
    },
    department: {
      type: String,
      default: "All",
    },
    year: {
      type: String,
      default: "All",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("ElectionAllocation", electionAllocationSchema);
