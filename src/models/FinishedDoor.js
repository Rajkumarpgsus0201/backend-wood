const mongoose = require("mongoose");

const finishedDoorSchema = new mongoose.Schema(
  {
    stockCode: {
      type: String,
      required: true,
      unique: true,
    },

    doorType: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "DoorType",
      required: true,
    },

    woodType: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "WoodType",
      required: true,
    },

    woodGrade: String,

    dimensions: {
      length: { type: Number, required: true, min: 0 },
      width: { type: Number, required: true, min: 0 },
      thickness: { type: Number, required: true, min: 0 },
      unit: {
        type: String,
        enum: ["INCH", "CM", "MM", "FEET"],
        default: "INCH",
      },
    },

    finish: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Finish",
    },

    quantity: {
      type: Number,
      required: true,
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

    cftPerPiece: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalCFT: {
      type: Number,
      default: 0,
      min: 0,
    },

    status: {
      type: String,
      enum: ["SEMI_FINISHED", "READY", "RESERVED", "DISPATCHED"],
      default: "SEMI_FINISHED",
    },

    storageLocation: String,

    images: [
      {
        fileName: String,
        fileUrl: String,
      },
    ],

    sourceWorkOrder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "WorkOrder",
    },

    sourceWorkOrderItem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "WorkOrderItem",
    },

    remarks: String,

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

finishedDoorSchema.index({ doorType: 1, woodType: 1 });
finishedDoorSchema.index({ status: 1, availableQuantity: 1 });

module.exports = mongoose.model("FinishedDoor", finishedDoorSchema);