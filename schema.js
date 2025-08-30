const mongoose = require("mongoose");

// Define the schema
const userPreferencesSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true
  },
  preferences: {
    type: Object,
    required: true,
    default: {}
  }
});

// Add nested preferences fields with proper structure
userPreferencesSchema.add({
  preferences: {
    theme: {
      type: String,
      enum: ["light", "dark"],
      default: "light"
    },
    language: {
      type: String,
      default: "en"
    },
    notifications: {
      email: {
        type: Boolean,
        default: true
      },
      sms: {
        type: Boolean,
        default: false
      }
    }
  }
});

// Compile schema into model
const UserPreferences = mongoose.model("UserPreferences", userPreferencesSchema);

module.exports = UserPreferences;
