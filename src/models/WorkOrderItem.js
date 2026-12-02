
const mongoose = require("mongoose");

const workOrderItemSchema = new mongoose.Schema(
  {
    workOrder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "WorkOrder",
      required: true,
    },

    orderItem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "OrderItem",
      default: null,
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
      default: "",
    },

    size: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Size",
      default: null,
    },

    dimensions: {
      length: {
        type: Number,
        default: null,
        min: 0,
      },

      width: {
        type: Number,
        default: null,
        min: 0,
      },

      thickness: {
        type: Number,
        default: null,
        min: 0,
      },

      unit: {
        type: String,
        enum: ["INCH", "CM", "MM", "FEET"],
        default: "INCH",
      },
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

    estimatedCFT: {
      type: Number,
      min: 0,
      default: 0,
    },

    designDetails: {
      type: String,
      default: "",
    },

    designImages: [
      {
        fileName: String,
        fileUrl: {
          type: String,
          required: true,
        },
      },
    ],

    finish: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Finish",
      default: null,
    },

    hardwareAccessories: {
      type: String,
      default: "",
    },

    specialInstructions: {
      type: String,
      default: "",
    },

    requiredStages: [
      {
        stage: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Stage",
          required: true,
        },

        stageName: {
          type: String,
          required: true,
        },

        sequence: {
          type: Number,
          required: true,
        },

        isMandatory: {
          type: Boolean,
          default: true,
        },
      },
    ],

    fulfilFromStock: {
      type: Boolean,
      default: false,
    },

    stockReference: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FinishedDoor",
      default: null,
    },

    status: {
      type: String,
      enum: [
        "PENDING",
        "IN_PRODUCTION",
        "COMPLETED",
        "CANCELLED",
      ],
      default: "PENDING",
    },
  },
  {
    timestamps: true,
  }
);

workOrderItemSchema.index({ workOrder: 1 });
workOrderItemSchema.index({ woodType: 1 });
workOrderItemSchema.index({ status: 1 });

module.exports = mongoose.model(
  "WorkOrderItem",
  workOrderItemSchema
);
