
const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema(
  {
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
    },

    attendanceDate: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: [
        "PRESENT",
        "ABSENT",
        "HALF_DAY",
        "ON_LEAVE",
        "WEEKLY_OFF",
        "HOLIDAY",
      ],
      required: true,
    },

    checkIn: {
      type: Date,
      default: null,
    },

    checkOut: {
      type: Date,
      default: null,
    },

    totalWorkingHours: {
      type: Number,
      min: 0,
      default: 0,
    },

    remarks: {
      type: String,
      trim: true,
      default: "",
    },

    markedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    source: {
      type: String,
      enum: ["ADMIN", "SUPERVISOR", "EMPLOYEE"],
      default: "ADMIN",
    },
  },
  {
    timestamps: true,
  }
);

attendanceSchema.index(
  { employee: 1, attendanceDate: 1 },
  { unique: true }
);

attendanceSchema.index({ attendanceDate: 1, status: 1 });

module.exports = mongoose.model("Attendance", attendanceSchema);
