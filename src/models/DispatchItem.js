const mongoose = require("mongoose");

const dispatchItemSchema = new mongoose.Schema(
  {
    dispatch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Dispatch",
      required: true,
    },

    workOrderItem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "WorkOrderItem",
    },

    finishedDoor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FinishedDoor",
    },

    itemDescription: {
      type: String,
      required: true,
      trim: true,
    },

    orderedQuantity: {
      type: Number,
      required: true,
      min: 0,
    },

    previouslyDispatchedQuantity: {
      type: Number,
      default: 0,
      min: 0,
    },

    dispatchQuantity: {
      type: Number,
      required: true,
      min: 0.001,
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

    remarks: String,
  },
  { timestamps: true }
);

dispatchItemSchema.index({ dispatch: 1 });
dispatchItemSchema.index({ workOrderItem: 1 });

module.exports = mongoose.model("DispatchItem", dispatchItemSchema);