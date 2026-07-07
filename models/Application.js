const mongoose = require("mongoose");
// Schema = the blueprint/shape of a document in the "applications" collection.
// Mongoose enforces types and basic validation for us before anything reaches MongoDB.
const applicationSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
    },
    jobTitle: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
    },
    applicationDate: {
      type: Date,
      required: [true, "Application date is required"],
    },
    status: {
      type: String,
      // enum restricts the value to one of these exact options.
      enum: ["Applied", "Interview Scheduled", "Rejected", "Accepted"],
      default: "Applied",
    },
    notes: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

// Model = the thing we actually use to talk to MongoDB (create, find, update, delete).
module.exports = mongoose.model("Application", applicationSchema);
