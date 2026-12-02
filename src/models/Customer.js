
const mongoose = require("mongoose");

const addressSchema = new mongoose.Schema(
  {
    addressLine1: {
      type: String,
      trim: true,
      default: "",
    },
    addressLine2: {
      type: String,
      trim: true,
      default: "",
    },
    city: {
      type: String,
      trim: true,
      default: "",
    },
    state: {
      type: String,
      trim: true,
      default: "",
    },
    country: {
      type: String,
      trim: true,
      default: "India",
    },
    pincode: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { _id: false }
);

const customerSchema = new mongoose.Schema(
  {
    customerCode: {
      type: String,
      trim: true,
      uppercase: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    customerType: {
      type: String,
      enum: ["INDIVIDUAL", "BUSINESS", "CONTRACTOR"],
      default: "INDIVIDUAL",
    },

    contactPerson: {
      type: String,
      trim: true,
      default: "",
    },

    mobileNumber: {
      type: String,
      required: true,
      trim: true,
    },

    alternateMobile: {
      type: String,
      trim: true,
      default: "",
    },

    email: {
      type: String,
      lowercase: true,
      trim: true,
      default: null,
    },

    whatsappNumber: {
      type: String,
      trim: true,
      default: "",
    },

    gstNumber: {
      type: String,
      uppercase: true,
      trim: true,
      default: null,
    },

    billingAddress: {
      type: addressSchema,
      default: () => ({}),
    },

    deliveryAddress: {
      type: addressSchema,
      default: () => ({}),
    },

    notes: {
      type: String,
      trim: true,
      default: "",
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  { timestamps: true }
);

customerSchema.index(
  { customerCode: 1 },
  {
    unique: true,
    partialFilterExpression: { customerCode: { $type: "string" }, isDeleted: false },
  }
);

customerSchema.index({ mobileNumber: 1 });
customerSchema.index({ name: 1 });
customerSchema.index({ isActive: 1, isDeleted: 1 });

module.exports = mongoose.model("Customer", customerSchema);
