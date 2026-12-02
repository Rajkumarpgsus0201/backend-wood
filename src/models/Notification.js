
const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    recipientEmployee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      default: null,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
    },

    notificationType: {
      type: String,
      enum: [
        "WORK_ORDER_CIRCULATED",
        "TASK_ALLOCATED",
        "TASK_REJECTED",
        "TASK_REASSIGNED",
        "STAGE_COMPLETED",
        "TASK_DELAYED",
        "STOCK_SHORTAGE",
        "READY_FOR_DISPATCH",
        "DISPATCH_APPROVED",
        "AD_HOC_TASK",
        "GENERAL",
      ],
      required: true,
    },

    referenceType: {
      type: String,
      enum: [
        "WORK_ORDER",
        "TASK",
        "ALLOCATION",
        "STAGE",
        "INVENTORY",
        "DISPATCH",
        "AD_HOC_TASK",
        "OTHER",
      ],
      default: "OTHER",
    },

    referenceId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null,
    },

    isRead: {
      type: Boolean,
      default: false,
    },

    readAt: {
      type: Date,
      default: null,
    },

    pushStatus: {
      type: String,
      enum: ["PENDING", "SENT", "FAILED", "NOT_REQUIRED"],
      default: "PENDING",
    },

    pushSentAt: {
      type: Date,
      default: null,
    },

    pushError: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

notificationSchema.index({ recipient: 1, isRead: 1, createdAt: -1 });
notificationSchema.index({ notificationType: 1, createdAt: -1 });
notificationSchema.index({ referenceType: 1, referenceId: 1 });

module.exports = mongoose.model("Notification", notificationSchema);
