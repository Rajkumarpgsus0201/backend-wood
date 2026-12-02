const mongoose = require("mongoose");

const inventoryStockSchema = new mongoose.Schema(
  {
    stockCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    woodType: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "WoodType",
      required: true,
    },

    woodGrade: {
      type: String,
      trim: true,
    },

    unit: {
      type: String,
      enum: ["CFT", "PIECE"],
      default: "CFT",
    },

    totalQuantity: {
      type: Number,
      default: 0,
      min: 0,
    },

    availableQuantity: {
      type: Number,
      default: 0,
      min: 0,
    },

    reservedQuantity: {
      type: Number,
      default: 0,
      min: 0,
    },

    consumedQuantity: {
      type: Number,
      default: 0,
      min: 0,
    },

    minimumStockLevel: {
      type: Number,
      default: 0,
      min: 0,
    },

    storageLocation: {
      type: String,
      trim: true,
    },

    lastStockInAt: Date,
    lastStockOutAt: Date,

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

inventoryStockSchema.index({ woodType: 1, woodGrade: 1 });
inventoryStockSchema.index({ availableQuantity: 1 });

module.exports = mongoose.model("InventoryStock", inventoryStockSchema);