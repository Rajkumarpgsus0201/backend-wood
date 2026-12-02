const mongoose = require("mongoose");

const stockAdjustmentSchema = new mongoose.Schema(
  {
    adjustmentNumber: {
      type: String,
      required: true,
      unique: true,
    },

    inventoryStock: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "InventoryStock",
      required: true,
    },

    adjustmentType: {
      type: String,
      enum: ["INCREASE", "DECREASE"],
      required: true,
    },

    systemQuantity: {
      type: Number,
      required: true,
      min: 0,
    },

    physicalQuantity: {
      type: Number,
      required: true,
      min: 0,
    },

    difference: {
      type: Number,
      required: true,
    },

    reason: {
      type: String,
      required: true,
      trim: true,
    },

    status: {
      type: String,
      enum: ["PENDING", "APPROVED", "REJECTED"],
      default: "PENDING",
    },

    requestedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    approvedAt: Date,
    rejectionReason: String,
  },
  { timestamps: true }
);

stockAdjustmentSchema.index({ inventoryStock: 1, createdAt: -1 });
stockAdjustmentSchema.index({ status: 1 });

module.exports = mongoose.model("StockAdjustment", stockAdjustmentSchema);