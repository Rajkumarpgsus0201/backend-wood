
const mongoose = require("mongoose");

const stageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    code: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
    },

    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      required: true,
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },

    sequence: {
      type: Number,
      required: true,
      min: 1,
    },

    estimatedDurationHours: {
      type: Number,
      min: 0,
      default: 0,
    },

    isMandatory: {
      type: Boolean,
      default: true,
    },

    requiresPhoto: {
      type: Boolean,
      default: false,
    },

    requiresCFT: {
      type: Boolean,
      default: false,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  { timestamps: true }
);

stageSchema.index(
  { code: 1 },
  {
    unique: true,
    partialFilterExpression: { isDeleted: false },
  }
);

stageSchema.index({ department: 1, sequence: 1 });

module.exports = mongoose.model("Stage", stageSchema);
