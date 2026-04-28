const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema({
  userName: {
    type: String,
    required: [true, "User name is required"],
    trim: true,
    minlength: [2, "User name must be at least 2 characters"],
    maxlength: [50, "User name cannot exceed 50 characters"],
  },
  userEmail: {
    type: String,
    required: [true, "User email is required"],
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"],
  },
  eventId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Event",
    required: [true, "Event ID is required"],
  },
}, { timestamps: true });

// Prevent duplicate registration for same user and event
registrationSchema.index({ userEmail: 1, eventId: 1 }, { unique: true });

module.exports = mongoose.model("Registration", registrationSchema);
