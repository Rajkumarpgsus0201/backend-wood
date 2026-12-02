
const mongoose = require("mongoose");

const quotationSchema = new mongoose.Schema(
  {
    quotationNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },

    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
    },

    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
    },

    quotationDate: {
      type: Date,
      default: Date.now,
    },

    validUntil: {
      type: Date,
      required: true,
    },

    revisionNumber: {
      type: Number,
      default: 0,
      min: 0,
    },

    items: [
      {
        orderItem: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "OrderItem",
          default: null,
        },

        description: {
          type: String,
          required: true,
          trim: true,
        },

        itemCategory: {
          type: String,
          enum: [
            "DOOR",
            "DOOR_FRAME",
            "FURNITURE",
            "RAW_WOOD",
            "OTHER",
          ],
          default: "OTHER",
        },

        quantity: {
          type: Number,
          required: true,
          min: 1,
        },

        unit: {
          type: String,
          enum: ["CFT", "SQ_FT", "PIECE"],
          required: true,
        },

        rate: {
          type: Number,
          required: true,
          min: 0,
        },

        estimatedCFT: {
          type: Number,
          default: 0,
          min: 0,
        },

        amount: {
          type: Number,
          required: true,
          min: 0,
        },
      },
    ],

    subtotal: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },

    discountType: {
      type: String,
      enum: ["FIXED", "PERCENTAGE"],
      default: "FIXED",
    },

    discountValue: {
      type: Number,
      min: 0,
      default: 0,
    },

    discountAmount: {
      type: Number,
      min: 0,
      default: 0,
    },

    taxPercentage: {
      type: Number,
      min: 0,
      default: 0,
    },

    taxAmount: {
      type: Number,
      min: 0,
      default: 0,
    },

    transportCharges: {
      type: Number,
      min: 0,
      default: 0,
    },

    grandTotal: {
      type: Number,
      required: true,
      min: 0,
    },

    termsAndConditions: {
      type: String,
      trim: true,
      default: "",
    },

    pdfUrl: {
      type: String,
      default: null,
    },

    status: {
      type: String,
      enum: [
        "DRAFT",
        "SENT",
        "REVISION_REQUESTED",
        "ACCEPTED",
        "REJECTED",
        "EXPIRED",
      ],
      default: "DRAFT",
    },

    clientResponse: {
      response: {
        type: String,
        enum: ["ACCEPTED", "REJECTED", "REVISION_REQUESTED"],
        default: null,
      },

      responseDate: {
        type: Date,
        default: null,
      },

      remarks: {
        type: String,
        default: "",
      },

      proofUrl: {
        type: String,
        default: null,
      },
    },

    advancePayment: {
      amount: {
        type: Number,
        min: 0,
        default: 0,
      },

      paymentMode: {
        type: String,
        enum: ["CASH", "UPI", "BANK_TRANSFER", "CHEQUE", "OTHER"],
        default: null,
      },

      paymentDate: {
        type: Date,
        default: null,
      },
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

quotationSchema.index({ order: 1, createdAt: -1 });
quotationSchema.index({ customer: 1, quotationDate: -1 });
quotationSchema.index({ status: 1, validUntil: 1 });

module.exports = mongoose.model("Quotation", quotationSchema);
