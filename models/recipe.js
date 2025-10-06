const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    description: String
  },
  instructions: {
    type: String,
    required: false,
    description: String
  },
   owner: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    description: String
  },
   ingredients: {
    type: [mongoose.Schema.Types.ObjectId],
    required: false,
    description: String
  },
});

const Recipe = mongoose.model("Recipe", recipeSchema);

module.exports = Recipe;
