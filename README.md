# Savor - Recipe Book

A recipe directory web app where users can add, browse, search, edit and delete recipes.
Built for INFR3120 Assignment 3 at Ontario Tech University.

Github repo: https://github.com/marioonuoha-mj47/Assignment-3-recipebook
**Live site:**https://assignment-3-recipebook.onrender.com
**Author:** Mario Onuoha


## Features

- Splash home page with a shared header and footer (EJS partials)
- Public page that lists every recipe as a card, with a live search box
- Full CRUD: create, read, update and delete recipes
- Delete confirmation popup before a recipe is removed
- Data stored in MongoDB Atlas using Mongoose
- Database credentials secured with `.env` and `.gitignore`
- Responsive design that works on phones and desktops

## Technologies

- Node.js and Express
- MongoDB Atlas and Mongoose
- EJS templating
- Bootstrap 5
- method-override (lets HTML forms send PUT and DELETE requests)
- dotenv (loads environment variables from `.env`)

## Project Structure

```
.
├── app.js                       # Entry point: middleware and routes
├── config/db.js                 # MongoDB connection (reads MONGO_URI from .env)
├── models/Recipe.js             # Recipe schema
├── controllers/recipeController.js   # CRUD logic
├── routes/recipeRoutes.js       # URL routes
├── views/                       # EJS pages
│   ├── partials/                # header, footer and shared recipe form
│   ├── home.ejs                 # splash page
│   └── recipes/                 # index, new, edit and show pages
└── public/css/style.css         # Custom styles
```

## Routes

| Method | URL                 | Purpose                          |
| ------ | ------------------- | -------------------------------- |
| GET    | `/`                 | Splash home page                 |
| GET    | `/recipes`          | List all recipes (public page)   |
| GET    | `/recipes/new`      | Add recipe form                  |
| POST   | `/recipes`          | Create a recipe                  |
| GET    | `/recipes/:id`      | View one recipe                  |
| GET    | `/recipes/:id/edit` | Edit recipe form                 |
| PUT    | `/recipes/:id`      | Update a recipe                  |
| DELETE | `/recipes/:id`      | Delete a recipe                  |

## Running Locally

1. Clone the repo and install the packages:
   ```
   npm install
   ```
2. Create a `.env` file in the project root (it is not included in the repo for security):
   ```
   MONGO_URI=your_mongodb_connection_string
   PORT=3000
   ```
3. Start the app:
   ```
   npm run dev
   ```
   (or `npm start`)
4. Open http://localhost:3000

## Security

- The MongoDB connection string is stored in `.env`, and `.env` is listed in `.gitignore` so it is never uploaded to GitHub.
- The database connection code is in `config/db.js`, not in `app.js`.
- On Render, the connection string is set as an environment variable in the dashboard.

## Styling and Credits

- Layout components (grid, navbar, cards, forms, modal) are from [Bootstrap 5](https://getbootstrap.com/), loaded through a CDN.
- Fonts (Playfair Display and Inter) are from [Google Fonts](https://fonts.google.com/).
- All other CSS in `public/css/style.css` is my own custom styling.
- The [method-override](https://www.npmjs.com/package/method-override) npm package handles PUT and DELETE requests from HTML forms.

## Deployment

The database is hosted on MongoDB Atlas and the app is hosted on [Render](https://render.com/). Render pulls the code from this GitHub repo, runs `npm install`, and starts the app with `npm start`.
