
const mongoose = require("mongoose");

const rateSchema = new mongoose.Schema(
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

    applicableTo: {
      type: String,
      enum: [
        "WOOD",
        "DOOR",
        "DOOR_FRAME",
        "FURNITURE",
        "FINISH",
        "PRODUCTION_STAGE",
        "OTHER",
      ],
      required: true,
    },

    woodType: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "WoodType",
      default: null,
    },

    doorType: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "DoorType",
      default: null,
    },

    finish: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Finish",
      default: null,
    },

    stage: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Stage",
      default: null,
    },

    unit: {
      type: String,
      enum: ["CFT", "SQ_FT", "PIECE", "DAILY", "FIXED", "DRAWING"],
      required: true,
    },

    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    currency: {
      type: String,
      default: "INR",
      uppercase: true,
    },

    effectiveFrom: {
      type: Date,
      required: true,
      default: Date.now,
    },

    effectiveTo: {
      type: Date,
      default: null,
    },

    description: {
      type: String,
      trim: true,
      default: "",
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

    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  { timestamps: true }
);

rateSchema.index(
  { code: 1 },
  {
    unique: true,
    partialFilterExpression: { isDeleted: false },
  }
);

rateSchema.index({
  applicableTo: 1,
  isActive: 1,
  effectiveFrom: -1,
});

rateSchema.index({ woodType: 1 });
rateSchema.index({ doorType: 1 });
rateSchema.index({ stage: 1 });

module.exports = mongoose.model("Rate", rateSchema);
