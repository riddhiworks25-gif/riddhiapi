const Profile = require("../models/profile");

// @desc    Create or Update Profile
// @route   POST /api/profile
// @access  Protected
const createProfile = async (req, res) => {
  try {
    const { name, rollnumber, studentClass, department, teacher, phoneNumber } = req.body;

    // Check if profile already exists for this user
    let profile = await Profile.findOne({ user: req.user._id });

    if (profile) {
      // If it exists, UPDATE it
      profile.name = name;
      profile.rollnumber = rollnumber;
      profile.studentClass = studentClass;
      profile.department = department;
      profile.teacher = teacher;
      profile.phoneNumber = phoneNumber;

      await profile.save();
      return res.status(200).json({ message: "Profile updated successfully", profile });
    }

    // If it doesn't exist, CREATE a new one
    profile = await Profile.create({
      user: req.user._id, // This comes from our authMiddleware
      name,
      rollnumber,
      studentClass,
      department,
      teacher,
      phoneNumber,
    });

    res.status(201).json({ message: "Profile created successfully", profile });
  } catch (error) {
    console.error("Profile creation error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// @desc    Get logged-in user's Profile
// @route   GET /api/profile
// @access  Protected
const getProfile = async (req, res) => {
  try {
    // Find profile using the logged-in user's ID
    const profile = await Profile.findOne({ user: req.user._id });

    if (!profile) {
      return res.status(404).json({ message: "Profile not found for this user" });
    }

    res.status(200).json(profile);
  } catch (error) {
    console.error("Profile fetch error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// @desc    Update logged-in user's Profile
// @route   PUT /api/profile?rollnumber=<rollnumber>
// @access  Protected
const updateProfile = async (req, res) => {
  try {
    const rollNumberQuery = req.query.rollnumber || req.query.rollno || req.query.rollNumber;
    if (!rollNumberQuery) {
      return res.status(400).json({ message: "rollnumber query parameter is required" });
    }

    const { name, department, teacher, phoneNumber, class: studentClass } = req.body;

    const update = {};
    if (name !== undefined) update.name = name;
    if (studentClass !== undefined) update.studentClass = studentClass;
    if (department !== undefined) update.department = department;
    if (teacher !== undefined) update.teacher = teacher;
    if (phoneNumber !== undefined) update.phoneNumber = phoneNumber;

    const profile = await Profile.findOneAndUpdate(
      { user: req.user.id, rollnumber: rollNumberQuery },
      update,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!profile) {
      return res.status(404).json({ message: "Profile not found for this user with the given roll number" });
    }

    res.status(200).json(profile);
  } catch (error) {
    console.error("Profile update error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// @desc    Delete a profile or a specific field from logged-in user's Profile
// @route   DELETE /api/profile
// @access  Protected
const deleteProfile = async (req, res) => {
  try {
    const fieldToDelete = req.query.field;

    if (!fieldToDelete) {
      // Delete the entire profile for the logged-in user
      const profile = await Profile.findOneAndDelete({ user: req.user._id });

      if (!profile) {
        return res.status(404).json({ message: "Profile not found for this user" });
      }

      return res.status(200).json({ message: "Profile deleted successfully" });
    }

    // Delete only the requested field
    const protectedFields = ["user", "name", "rollnumber", "_id", "__v"];
    if (protectedFields.includes(fieldToDelete)) {
      return res.status(400).json({ message: `Field '${fieldToDelete}' cannot be deleted` });
    }

    const profile = await Profile.findOneAndUpdate(
      { user: req.user._id },
      { $set: { [fieldToDelete]: null } },
      { new: true, runValidators: false }
    );

    if (!profile) {
      return res.status(404).json({ message: "Profile not found for this user" });
    }

    res.status(200).json({ message: `Field '${fieldToDelete}' deleted successfully`, profile });
  } catch (error) {
    console.error("Profile deletion error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = { createProfile, getProfile, updateProfile, deleteProfile };