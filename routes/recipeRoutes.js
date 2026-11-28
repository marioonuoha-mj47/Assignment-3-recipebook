// Maps URLs to controller functions
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/recipeController');

router.get('/', ctrl.getAll);
router.get('/new', ctrl.newForm);       // must come before '/:id'
router.post('/', ctrl.create);
router.get('/:id', ctrl.getOne);
router.get('/:id/edit', ctrl.editForm);
router.put('/:id', ctrl.update);        // PUT via method-override
router.delete('/:id', ctrl.remove);     // DELETE via method-override

module.exports = router;