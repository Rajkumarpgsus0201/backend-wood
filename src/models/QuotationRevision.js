
const mongoose = require("mongoose");

const quotationRevisionSchema = new mongoose.Schema(
  {
    quotation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Quotation",
      required: true,
    },

    revisionNumber: {
      type: Number,
      required: true,
      min: 1,
    },

    previousRevision: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "QuotationRevision",
      default: null,
    },

    revisedItems: [
      {
        orderItem: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "OrderItem",
          default: null,
        },

        description: {
          type: String,
          required: true,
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
    },

    discountAmount: {
      type: Number,
      default: 0,
      min: 0,
    },

    taxAmount: {
      type: Number,
      default: 0,
      min: 0,
    },

    transportCharges: {
      type: Number,
      default: 0,
      min: 0,
    },

    grandTotal: {
      type: Number,
      required: true,
      min: 0,
    },

    revisionReason: {
      type: String,
      trim: true,
      default: "",
    },

    termsAndConditions: {
      type: String,
      default: "",
    },

    pdfUrl: {
      type: String,
      default: null,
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

quotationRevisionSchema.index(
  { quotation: 1, revisionNumber: 1 },
  { unique: true }
);

quotationRevisionSchema.index({ createdAt: -1 });

module.exports = mongoose.model(
  "QuotationRevision",
  quotationRevisionSchema
);
