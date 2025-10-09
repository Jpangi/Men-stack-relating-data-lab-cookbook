const mongoose = require("mongoose");
// user.js

const foodSchema = new mongoose.Schema({
  name: String,
  type: {
    type: String,
    enum: ['fruit', 'vegtable', 'meat', 'dairy', 'grain'],
  }
});


const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  pantry: [foodSchema]
});


const User = mongoose.model("User", userSchema);

module.exports = User;
