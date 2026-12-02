
const mongoose = require("mongoose");

const woodTypeSchema = new mongoose.Schema(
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

    description: {
      type: String,
      trim: true,
      default: "",
    },

    defaultRatePerCFT: {
      type: Number,
      min: 0,
      default: 0,
    },

    unit: {
      type: String,
      enum: ["CFT"],
      default: "CFT",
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

woodTypeSchema.index(
  { code: 1 },
  {
    unique: true,
    partialFilterExpression: { isDeleted: false },
  }
);

woodTypeSchema.index({ name: 1 });

module.exports = mongoose.model("WoodType", woodTypeSchema);
