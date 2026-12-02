
const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    taskNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },

    allocation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Allocation",
      default: null,
    },

    workOrder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "WorkOrder",
      default: null,
    },

    workOrderItem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "WorkOrderItem",
      default: null,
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

    assignedEmployee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
    },

    assignedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    taskType: {
      type: String,
      enum: ["WORK_ORDER", "AD_HOC"],
      default: "WORK_ORDER",
    },

    adHocTask: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "AdHocTask",
      default: null,
    },

    title: {
      type: String,
      trim: true,
      default: "",
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },

    assignedQuantity: {
      type: Number,
      min: 0,
      default: 0,
    },

    assignedCFT: {
      type: Number,
      min: 0,
      default: 0,
    },

    estimatedHours: {
      type: Number,
      min: 0,
      default: 0,
    },

    dueDate: {
      type: Date,
      default: null,
    },

    acceptedAt: {
      type: Date,
      default: null,
    },

    rejectedAt: {
      type: Date,
      default: null,
    },

    rejectionReason: {
      type: String,
      trim: true,
      default: "",
    },

    startedAt: {
      type: Date,
      default: null,
    },

    completedAt: {
      type: Date,
      default: null,
    },

    status: {
      type: String,
      enum: [
        "ASSIGNED",
        "ACCEPTED",
        "REJECTED",
        "NOT_STARTED",
        "STARTED",
        "PAUSED",
        "COMPLETED",
        "CANCELLED",
      ],
      default: "ASSIGNED",
    },

    remarks: {
      type: String,
      default: "",
      trim: true,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

taskSchema.index({ taskNumber: 1 }, { unique: true });
taskSchema.index({ assignedEmployee: 1, status: 1, dueDate: 1 });
taskSchema.index({ workOrder: 1, status: 1 });
taskSchema.index({ allocation: 1 });
taskSchema.index({ department: 1, stage: 1, status: 1 });
taskSchema.index({ adHocTask: 1 });

module.exports = mongoose.model("Task", taskSchema);
