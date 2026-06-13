const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // Links this profile to the User model
      required: true,
    },
    name: { type: String, required: true },
    rollnumber: { type: String, required: true },
    studentClass: { type: String, required: true }, // Using 'studentClass' because 'class' is a reserved keyword in JS
    department: { type: String, required: true },
    teacher: { type: String, required: true },
    phoneNumber: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Profile", profileSchema);