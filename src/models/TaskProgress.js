
const mongoose = require("mongoose");

const taskProgressSchema = new mongoose.Schema(
  {
    task: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Task",
      required: true,
    },

    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
    },

    status: {
      type: String,
      enum: [
        "NOT_STARTED",
        "STARTED",
        "PAUSED",
        "COMPLETED",
      ],
      required: true,
    },

    progressPercentage: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },

    actualCFT: {
      type: Number,
      min: 0,
      default: 0,
    },

    actualQuantity: {
      type: Number,
      min: 0,
      default: 0,
    },

    drawingsCompleted: {
      type: Number,
      min: 0,
      default: 0,
    },

    pauseReason: {
      type: String,
      trim: true,
      default: "",
    },

    remarks: {
      type: String,
      trim: true,
      default: "",
    },

    photos: [
      {
        fileName: String,
        fileUrl: {
          type: String,
          required: true,
        },
        uploadedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],

    recordedAt: {
      type: Date,
      default: Date.now,
    },

    clientMutationId: {
      type: String,
      trim: true,
      default: null,
    },

    syncStatus: {
      type: String,
      enum: ["SYNCED", "PENDING"],
      default: "SYNCED",
    },
  },
  {
    timestamps: true,
  }
);

taskProgressSchema.index({ task: 1, recordedAt: 1 });
taskProgressSchema.index({ employee: 1, recordedAt: -1 });

taskProgressSchema.index(
  { employee: 1, clientMutationId: 1 },
  {
    unique: true,
    partialFilterExpression: {
      clientMutationId: { $type: "string" },
    },
  }
);

module.exports = mongoose.model("TaskProgress", taskProgressSchema);
