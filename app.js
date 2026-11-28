// Main entry point: sets up Express, middleware, and routes
console.log('app.js is running');
require('dotenv').config();
const express = require('express');
const methodOverride = require('method-override');
const connectDB = require('./config/db');
const recipeRoutes = require('./routes/recipeRoutes');

const app = express();
connectDB();

app.set('view engine', 'ejs');                       // use EJS for templates
app.use(express.urlencoded({ extended: true }));     // parse form data
app.use(methodOverride('_method'));                  // lets forms send PUT/DELETE
app.use(express.static('public'));                   // serve CSS

app.get('/', (req, res) => res.render('home', { title: 'Home' })); // splash page
app.use('/recipes', recipeRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));