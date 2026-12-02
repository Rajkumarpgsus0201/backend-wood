
const mongoose = require("mongoose");

const adHocTaskSchema = new mongoose.Schema(
  {
    taskNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },

    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      required: true,
    },

    stage: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Stage",
      default: null,
    },

    eligibleEmployees: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
      },
    ],

    acceptedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      default: null,
    },

    acceptedAt: {
      type: Date,
      default: null,
    },

    extraPay: {
      type: Number,
      min: 0,
      default: 0,
    },

    payoutUnit: {
      type: String,
      enum: ["CFT", "PIECE", "DAILY", "DRAWING", "FIXED"],
      default: "FIXED",
    },

    targetQuantity: {
      type: Number,
      min: 0,
      default: 0,
    },

    targetCFT: {
      type: Number,
      min: 0,
      default: 0,
    },

    dueDate: {
      type: Date,
      default: null,
    },

    status: {
      type: String,
      enum: [
        "DRAFT",
        "PUBLISHED",
        "TAKEN",
        "IN_PROGRESS",
        "COMPLETED",
        "CANCELLED",
        "EXPIRED",
      ],
      default: "DRAFT",
    },

    publishedAt: {
      type: Date,
      default: null,
    },

    completedAt: {
      type: Date,
      default: null,
    },

    createdBy: {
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

adHocTaskSchema.index({ status: 1, department: 1, dueDate: 1 });
adHocTaskSchema.index({ eligibleEmployees: 1, status: 1 });
adHocTaskSchema.index({ acceptedBy: 1, status: 1 });

module.exports = mongoose.model("AdHocTask", adHocTaskSchema);
