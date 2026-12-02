
const mongoose = require("mongoose");

const stageTrackingSchema = new mongoose.Schema(
  {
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

    stage: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Stage",
      required: true,
    },

    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      required: true,
    },

    sequence: {
      type: Number,
      required: true,
      min: 1,
    },

    isMandatory: {
      type: Boolean,
      default: true,
    },

    assignedEmployees: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
      },
    ],

    allocation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Allocation",
      default: null,
    },

    status: {
      type: String,
      enum: [
        "PENDING",
        "IN_PROGRESS",
        "COMPLETED",
        "DELAYED",
        "SKIPPED",
        "ON_HOLD",
      ],
      default: "PENDING",
    },

    startedAt: {
      type: Date,
      default: null,
    },

    completedAt: {
      type: Date,
      default: null,
    },

    estimatedCFT: {
      type: Number,
      min: 0,
      default: 0,
    },

    actualCFT: {
      type: Number,
      min: 0,
      default: 0,
    },

    processedQuantity: {
      type: Number,
      min: 0,
      default: 0,
    },

    qualityNotes: {
      type: String,
      trim: true,
      default: "",
    },

    remarks: {
      type: String,
      trim: true,
      default: "",
    },

    completedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      default: null,
    },

    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    verifiedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

stageTrackingSchema.index(
  { workOrderItem: 1, stage: 1 },
  { unique: true }
);

stageTrackingSchema.index({ workOrder: 1, sequence: 1 });
stageTrackingSchema.index({ department: 1, status: 1 });
stageTrackingSchema.index({ assignedEmployees: 1, status: 1 });

module.exports = mongoose.model("StageTracking", stageTrackingSchema);
