
const mongoose = require("mongoose");

const doorTypeSchema = new mongoose.Schema(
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

    category: {
      type: String,
      enum: ["MAIN_DOOR", "ROOM_DOOR", "POOJA_DOOR", "FRAME", "OTHER"],
      default: "OTHER",
    },

    defaultThickness: {
      type: Number,
      min: 0,
      default: null,
    },

    defaultRate: {
      type: Number,
      min: 0,
      default: 0,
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

doorTypeSchema.index(
  { code: 1 },
  {
    unique: true,
    partialFilterExpression: { isDeleted: false },
  }
);

doorTypeSchema.index({ category: 1, isActive: 1 });

module.exports = mongoose.model("DoorType", doorTypeSchema);
