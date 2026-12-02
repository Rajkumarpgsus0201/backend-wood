const mongoose = require("mongoose");

const stockMovementSchema = new mongoose.Schema(
  {
    movementNumber: {
      type: String,
      required: true,
      unique: true,
    },

    inventoryStock: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "InventoryStock",
      required: true,
    },

    movementType: {
      type: String,
      enum: [
        "STOCK_IN",
        "STOCK_OUT",
        "RESERVE",
        "RELEASE",
        "CONSUMPTION",
        "DISPATCH",
        "ADJUSTMENT",
        "DIRECT_SALE",
      ],
      required: true,
    },

    quantity: {
      type: Number,
      required: true,
      min: 0.001,
    },

    unit: {
      type: String,
      enum: ["CFT", "PIECE"],
      required: true,
    },

    balanceBefore: {
      type: Number,
      required: true,
      min: 0,
    },

    balanceAfter: {
      type: Number,
      required: true,
      min: 0,
    },

    ratePerUnit: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalAmount: {
      type: Number,
      default: 0,
      min: 0,
    },

    supplierName: String,
    invoiceNumber: String,

    workOrder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "WorkOrder",
    },

    workOrderItem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "WorkOrderItem",
    },

    task: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Task",
    },

    remarks: String,

    performedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    movementDate: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

stockMovementSchema.index({ inventoryStock: 1, movementDate: -1 });
stockMovementSchema.index({ workOrder: 1 });
stockMovementSchema.index({ movementType: 1 });

module.exports = mongoose.model("StockMovement", stockMovementSchema);