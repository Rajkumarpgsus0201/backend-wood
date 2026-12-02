
const mongoose = require("mongoose");

const dimensionSchema = new mongoose.Schema(
  {
    length: {
      type: Number,
      min: 0,
      default: null,
    },

    width: {
      type: Number,
      min: 0,
      default: null,
    },

    thickness: {
      type: Number,
      min: 0,
      default: null,
    },

    unit: {
      type: String,
      enum: ["INCH", "CM", "MM", "FEET"],
      default: "INCH",
    },
  },
  { _id: false }
);

const attachmentSchema = new mongoose.Schema(
  {
    fileName: String,
    fileUrl: {
      type: String,
      required: true,
    },
    fileType: {
      type: String,
      enum: ["IMAGE", "PDF", "OTHER"],
      default: "IMAGE",
    },
  },
  { _id: false }
);

const orderItemSchema = new mongoose.Schema(
  {
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
    },

    itemCategory: {
      type: String,
      enum: [
        "DOOR",
        "DOOR_FRAME",
        "FURNITURE",
        "RAW_WOOD",
      ],
      required: true,
    },

    doorType: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "DoorType",
      default: null,
    },

    woodType: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "WoodType",
      required: true,
    },

    woodGrade: {
      type: String,
      trim: true,
      default: "",
    },

    size: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Size",
      default: null,
    },

    dimensions: {
      type: dimensionSchema,
      default: null,
    },

    isCustomSize: {
      type: Boolean,
      default: false,
    },

    quantity: {
      type: Number,
      required: true,
      min: 1,
    },

    designDetails: {
      type: String,
      trim: true,
      default: "",
    },

    designImages: [attachmentSchema],

    finish: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Finish",
      default: null,
    },

    hardwareAccessories: {
      type: String,
      trim: true,
      default: "",
    },

    specialInstructions: {
      type: String,
      trim: true,
      default: "",
    },

    referenceImages: [attachmentSchema],

    fulfilFromStock: {
      type: Boolean,
      default: false,
    },

    estimatedCFT: {
      type: Number,
      min: 0,
      default: 0,
    },

    remarks: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

orderItemSchema.index({ order: 1 });
orderItemSchema.index({ woodType: 1 });
orderItemSchema.index({ doorType: 1 });

module.exports = mongoose.model("OrderItem", orderItemSchema);
