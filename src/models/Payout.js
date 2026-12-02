const mongoose = require("mongoose");

const payoutSchema = new mongoose.Schema(
  {
    payoutNumber: {
      type: String,
      required: true,
      unique: true,
    },

    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
    },

    periodStartDate: {
      type: Date,
      required: true,
    },

    periodEndDate: {
      type: Date,
      required: true,
    },

    totalEarnings: {
      type: Number,
      default: 0,
      min: 0,
    },

    bonusAmount: {
      type: Number,
      default: 0,
      min: 0,
    },

    deductionAmount: {
      type: Number,
      default: 0,
      min: 0,
    },

    adjustmentAmount: {
      type: Number,
      default: 0,
    },

    netPayable: {
      type: Number,
      default: 0,
      min: 0,
    },

    status: {
      type: String,
      enum: [
        "DRAFT",
        "SUPERVISOR_VERIFIED",
        "ADMIN_APPROVED",
        "PAID",
        "REJECTED",
      ],
      default: "DRAFT",
    },

    supervisorVerifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    supervisorVerifiedAt: Date,

    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    approvedAt: Date,

    paymentDate: Date,

    paymentMode: {
      type: String,
      enum: ["CASH", "BANK_TRANSFER", "UPI", "OTHER"],
    },

    paymentReference: String,
    paymentRemarks: String,
    rejectionReason: String,

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

payoutSchema.index({ employee: 1, periodStartDate: 1, periodEndDate: 1 });
payoutSchema.index({ status: 1 });

module.exports = mongoose.model("Payout", payoutSchema);