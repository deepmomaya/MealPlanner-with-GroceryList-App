const express = require('express');
const router = express.Router();
const controller = require('../controllers/mealController');

router.get('/search', controller.searchMeals);
router.post('/add', controller.addMeal);
router.get('/grocery', controller.getGroceryList);

module.exports = router;
