const mongoose = require("mongoose");

const dispatchSchema = new mongoose.Schema(
  {
    dispatchNumber: {
      type: String,
      required: true,
      unique: true,
    },

    workOrder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "WorkOrder",
      required: true,
    },

    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
    },

    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
    },

    dispatchDate: Date,

    transportMode: {
      type: String,
      enum: ["CUSTOMER_PICKUP", "OWN_VEHICLE", "THIRD_PARTY"],
      required: true,
    },

    vehicleNumber: String,
    driverName: String,
    driverPhone: String,
    transporterName: String,

    deliveryAddress: String,

    totalQuantity: {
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
      enum: [
        "DRAFT",
        "PENDING_APPROVAL",
        "APPROVED",
        "REJECTED",
        "DISPATCHED",
        "DELIVERED",
        "CANCELLED",
      ],
      default: "DRAFT",
    },

    approvalRemarks: String,

    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    approvedAt: Date,

    rejectedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    rejectedAt: Date,
    rejectionReason: String,

    challanNumber: String,
    challanPdfUrl: String,

    proofImages: [
      {
        fileName: String,
        fileUrl: String,
      },
    ],

    deliveredAt: Date,
    deliveryRemarks: String,

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

dispatchSchema.index({ workOrder: 1, status: 1 });
dispatchSchema.index({ customer: 1, dispatchDate: -1 });
dispatchSchema.index({ status: 1 });

module.exports = mongoose.model("Dispatch", dispatchSchema);