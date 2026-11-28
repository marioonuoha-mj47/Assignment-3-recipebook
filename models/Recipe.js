// Defines the structure of a recipe document in MongoDB
const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  name:         { type: String, required: true, trim: true },
  cuisine:      { type: String, required: true, trim: true },
  prepTime:     { type: Number, required: true, min: 1 }, // minutes
  ingredients:  { type: String, required: true },
  instructions: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Recipe', recipeSchema);