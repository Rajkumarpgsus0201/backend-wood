
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },

    orderDate: {
      type: Date,
      default: Date.now,
      required: true,
    },

    channel: {
      type: String,
      enum: ["WHATSAPP", "PHONE", "WALK_IN"],
      default: "WHATSAPP",
      required: true,
    },

    whatsappDate: {
      type: Date,
      default: null,
    },

    whatsappNumber: {
      type: String,
      trim: true,
      default: "",
    },

    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
    },

    contactNumber: {
      type: String,
      required: true,
      trim: true,
    },

    deliveryAddress: {
      type: String,
      trim: true,
      default: "",
    },

    expectedDeliveryDate: {
      type: Date,
      default: null,
    },

    transportMode: {
      type: String,
      enum: [
        "CUSTOMER_TRANSPORT",
        "PORTER",
        "COMPANY_VEHICLE",
      ],
      default: null,
    },

    orderType: {
      type: String,
      enum: [
        "CUSTOM_MANUFACTURING",
        "RAW_WOOD_SALE",
        "STOCK_DOOR_SALE",
      ],
      required: true,
    },

    originalMessage: {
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
          enum: ["IMAGE", "PDF", "AUDIO", "OTHER"],
          default: "OTHER",
        },
        uploadedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],

    remarks: {
      type: String,
      trim: true,
      default: "",
    },

    status: {
      type: String,
      enum: [
        "DRAFT",
        "CAPTURED",
        "QUOTED",
        "ACCEPTED",
        "REJECTED",
        "IN_PRODUCTION",
        "READY",
        "DISPATCHED",
        "CLOSED",
        "CANCELLED",
      ],
      default: "DRAFT",
    },

    quotation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Quotation",
      default: null,
    },

    workOrder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "WorkOrder",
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

orderSchema.index({ customer: 1, orderDate: -1 });
orderSchema.index({ status: 1, orderDate: -1 });
orderSchema.index({ contactNumber: 1 });
orderSchema.index({ expectedDeliveryDate: 1 });

module.exports = mongoose.model("Order", orderSchema);
