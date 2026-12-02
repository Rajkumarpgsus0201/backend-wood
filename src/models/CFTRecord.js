const mongoose = require("mongoose");

const cftRecordSchema = new mongoose.Schema(
  {
    recordNumber: {
      type: String,
      required: true,
      unique: true,
    },

    workOrder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "WorkOrder",
      required: true,
    },

    workOrderItem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "WorkOrderItem",
    },

    task: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Task",
    },

    stage: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Stage",
    },

    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
    },

    recordType: {
      type: String,
      enum: ["ESTIMATED", "CONSUMED", "DISPATCHED", "WASTAGE", "RETURNED"],
      required: true,
    },

    estimatedCFT: {
      type: Number,
      default: 0,
      min: 0,
    },

    actualCFT: {
      type: Number,
      default: 0,
      min: 0,
    },

    quantity: {
      type: Number,
      default: 0,
      min: 0,
    },

    remarks: String,

    recordedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    recordedAt: {
      type: Date,
      default: Date.now,
    },

    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    verifiedAt: Date,
  },
  { timestamps: true }
);

cftRecordSchema.index({ workOrder: 1, recordedAt: -1 });
cftRecordSchema.index({ employee: 1, recordedAt: -1 });
cftRecordSchema.index({ recordType: 1, recordedAt: -1 });

module.exports = mongoose.model("CFTRecord", cftRecordSchema);