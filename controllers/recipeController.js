// Handles the logic for each recipe route
const Recipe = require('../models/Recipe');

// READ: list all recipes (public page)
exports.getAll = async (req, res) => {
  try {
    const recipes = await Recipe.find().sort({ createdAt: -1 });
    res.render('recipes/index', { recipes, title: 'All Recipes' });
  } catch (err) {
    res.status(500).send('Error loading recipes');
  }
};

// READ: one recipe
exports.getOne = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).send('Recipe not found');
    res.render('recipes/show', { recipe, title: recipe.name });
  } catch (err) {
    res.status(500).send('Error loading recipe');
  }
};

// CREATE: show the empty form
exports.newForm = (req, res) => {
  res.render('recipes/new', { title: 'Add Recipe' });
};

// CREATE: save the new recipe
exports.create = async (req, res) => {
  try {
    await Recipe.create(req.body);
    res.redirect('/recipes');
  } catch (err) {
    res.status(400).send('Could not create recipe: ' + err.message);
  }
};

// UPDATE: show the form filled with existing data
exports.editForm = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).send('Recipe not found');
    res.render('recipes/edit', { recipe, title: 'Edit Recipe' });
  } catch (err) {
    res.status(500).send('Error loading recipe');
  }
};

// UPDATE: save the changes
exports.update = async (req, res) => {
  try {
    await Recipe.findByIdAndUpdate(req.params.id, req.body, { runValidators: true });
    res.redirect('/recipes');
  } catch (err) {
    res.status(400).send('Could not update recipe: ' + err.message);
  }
};

// DELETE: remove the recipe
exports.remove = async (req, res) => {
  try {
    await Recipe.findByIdAndDelete(req.params.id);
    res.redirect('/recipes');
  } catch (err) {
    res.status(500).send('Could not delete recipe');
  }
};