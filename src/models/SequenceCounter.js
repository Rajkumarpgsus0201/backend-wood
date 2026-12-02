const mongoose = require("mongoose");

const sequenceCounterSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
    },

    prefix: {
      type: String,
      required: true,
    },

    year: {
      type: Number,
      required: true,
    },

    sequence: {
      type: Number,
      default: 0,
      min: 0,
    },

    padding: {
      type: Number,
      default: 4,
      min: 1,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("SequenceCounter", sequenceCounterSchema);