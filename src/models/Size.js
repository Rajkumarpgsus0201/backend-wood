
const mongoose = require("mongoose");

const sizeSchema = new mongoose.Schema(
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

    productType: {
      type: String,
      enum: ["DOOR", "DOOR_FRAME", "FURNITURE", "OTHER"],
      required: true,
    },

    length: {
      type: Number,
      required: true,
      min: 0.01,
    },

    width: {
      type: Number,
      required: true,
      min: 0.01,
    },

    thickness: {
      type: Number,
      required: true,
      min: 0.01,
    },

    unit: {
      type: String,
      enum: ["INCH"],
      default: "INCH",
    },

    isCustom: {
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

sizeSchema.index(
  { code: 1 },
  {
    unique: true,
    partialFilterExpression: { isDeleted: false },
  }
);

sizeSchema.index({ productType: 1, isActive: 1 });

module.exports = mongoose.model("Size", sizeSchema);
