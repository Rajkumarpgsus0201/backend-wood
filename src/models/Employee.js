
const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
  {
    employeeCode: {
      type: String,
      trim: true,
      uppercase: true,
    },

    fullName: {
      type: String,
      required: true,
      trim: true,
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

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      default: null,
    },

    designation: {
      type: String,
      trim: true,
      default: "",
    },

    skills: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Stage",
      },
    ],

    employmentType: {
      type: String,
      enum: ["FULL_TIME", "PART_TIME", "CONTRACT", "DAILY_WAGE"],
      default: "FULL_TIME",
    },

    joiningDate: {
      type: Date,
      default: null,
    },

    employmentStatus: {
      type: String,
      enum: ["ACTIVE", "INACTIVE", "ON_LEAVE", "RESIGNED"],
      default: "ACTIVE",
    },

    profileImage: {
      type: String,
      default: null,
    },

    address: {
      type: String,
      trim: true,
      default: "",
    },

    notes: {
      type: String,
      trim: true,
      default: "",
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
    shift: {
  startTime: {
    type: String,
    default: "09:00",
  },
  endTime: {
    type: String,
    default: "18:00",
  },
  workingHoursPerDay: {
    type: Number,
    default: 8,
    min: 0,
  },
},

weeklyOffDays: {
  type: [Number],
  default: [0],
},
  },
  { timestamps: true }
);

employeeSchema.index(
  { employeeCode: 1 },
  {
    unique: true,
    partialFilterExpression: { employeeCode: { $type: "string" }, isDeleted: false },
  }
);

employeeSchema.index(
  { user: 1 },
  {
    unique: true,
    partialFilterExpression: { user: { $type: "objectId" }, isDeleted: false },
  }
);

employeeSchema.index({ department: 1, employmentStatus: 1 });
employeeSchema.index({ skills: 1 });
employeeSchema.index({ mobileNumber: 1 });

module.exports = mongoose.model("Employee", employeeSchema);
