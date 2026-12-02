
const mongoose = require("mongoose");

const allocationSchema = new mongoose.Schema(
  {
    allocationNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },

    workOrder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "WorkOrder",
      required: true,
    },

    workOrderItem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "WorkOrderItem",
      required: true,
    },

    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      required: true,
    },

    stage: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Stage",
      required: true,
    },

    supervisor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
    },

    allocatedEmployees: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
      },
    ],

    allocationType: {
      type: String,
      enum: ["SUGGESTED", "MANUAL", "OVERRIDE"],
      default: "MANUAL",
    },

    overrideReason: {
      type: String,
      trim: true,
      default: "",
    },

    allocatedQuantity: {
      type: Number,
      required: true,
      min: 1,
    },

    allocatedCFT: {
      type: Number,
      min: 0,
      default: 0,
    },

    estimatedHours: {
      type: Number,
      min: 0,
      default: 0,
    },

    targetStartDate: {
      type: Date,
      default: null,
    },

    targetEndDate: {
      type: Date,
      required: true,
    },

    actualStartDate: {
      type: Date,
      default: null,
    },

    actualEndDate: {
      type: Date,
      default: null,
    },

    status: {
      type: String,
      enum: [
        "PENDING",
        "ALLOCATED",
        "IN_PROGRESS",
        "COMPLETED",
        "REASSIGNED",
        "CANCELLED",
      ],
      default: "PENDING",
    },

    previousAllocation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Allocation",
      default: null,
    },

    remarks: {
      type: String,
      trim: true,
      default: "",
    },

    allocatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

allocationSchema.index({ workOrder: 1, status: 1 });
allocationSchema.index({ workOrderItem: 1, stage: 1 });
allocationSchema.index({ allocatedEmployees: 1, status: 1 });
allocationSchema.index({ department: 1, targetEndDate: 1 });
allocationSchema.index({ supervisor: 1, status: 1 });

module.exports = mongoose.model("Allocation", allocationSchema);
