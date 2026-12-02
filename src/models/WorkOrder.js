
const mongoose = require("mongoose");

const workOrderSchema = new mongoose.Schema(
  {
    workOrderNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },

    sourceType: {
      type: String,
      enum: [
        "QUOTATION",
        "STOCK_PRODUCTION",
        "DIRECT",
      ],
      required: true,
    },

    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      default: null,
    },

    quotation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Quotation",
      default: null,
    },

    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      default: null,
    },

    priority: {
      type: String,
      enum: ["NORMAL", "URGENT"],
      default: "NORMAL",
    },

    deliveryDate: {
      type: Date,
      default: null,
    },

    internalTargetDate: {
      type: Date,
      default: null,
    },

    estimatedRawWoodCFT: {
      type: Number,
      min: 0,
      default: 0,
    },

    specificationNotes: {
      type: String,
      trim: true,
      default: "",
    },

    attachments: [
      {
        fileName: String,
        fileUrl: {
          type: String,
          required: true,
        },
        fileType: {
          type: String,
          enum: ["IMAGE", "PDF", "DRAWING", "OTHER"],
          default: "OTHER",
        },
      },
    ],

    assignedSupervisors: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
      },
    ],

    circulatedAt: {
      type: Date,
      default: null,
    },

    acknowledgedAt: {
      type: Date,
      default: null,
    },

    status: {
      type: String,
      enum: [
        "CREATED",
        "CIRCULATED",
        "ACKNOWLEDGED",
        "IN_ALLOCATION",
        "IN_PROGRESS",
        "READY_FOR_DISPATCH",
        "DISPATCH_APPROVED",
        "DISPATCHED",
        "CLOSED",
        "ON_HOLD",
        "CANCELLED",
      ],
      default: "CREATED",
    },

    pdfUrl: {
      type: String,
      default: null,
    },

    qrCodeUrl: {
      type: String,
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

    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

workOrderSchema.index({ order: 1 });
workOrderSchema.index({ quotation: 1 });
workOrderSchema.index({ status: 1, priority: 1 });
workOrderSchema.index({ assignedSupervisors: 1 });
workOrderSchema.index({ deliveryDate: 1 });

module.exports = mongoose.model("WorkOrder", workOrderSchema);
