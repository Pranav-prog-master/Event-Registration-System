const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Title is required"],
    trim: true,
    minlength: [3, "Title must be at least 3 characters"],
    maxlength: [100, "Title cannot exceed 100 characters"],
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, "Description cannot exceed 500 characters"],
  },
  date: {
    type: Date,
    required: [true, "Date is required"],
    validate: {
      validator: (value) => value > new Date(),
      message: "Date must be in the future",
    },
  },
  location: {
    type: String,
    required: [true, "Location is required"],
    trim: true,
    minlength: [3, "Location must be at least 3 characters"],
    maxlength: [200, "Location cannot exceed 200 characters"],
  },
}, { timestamps: true });

module.exports = mongoose.model("Event", eventSchema);
