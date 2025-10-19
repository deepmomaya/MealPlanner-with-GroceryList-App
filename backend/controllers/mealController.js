const axios = require('axios');
const pool = require('../db');

exports.searchMeals = async (req, res) => {
  const { query } = req.query;
  try {
    const response = await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`);
    res.json(response.data.meals || []);
  } catch (err) {
    res.status(500).json({ error: 'Error fetching meals' });
  }
};

exports.addMeal = async (req, res) => {
  const { mealId, mealName, ingredients } = req.body;
  try {
    await pool.query(
      'INSERT INTO meals (meal_id, meal_name, ingredients) VALUES ($1, $2, $3)',
      [mealId, mealName, ingredients]
    );
    res.json({ message: 'Meal added successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Error adding meal' });
  }
};

exports.getGroceryList = async (req, res) => {
  try {
    const result = await pool.query('SELECT ingredients FROM meals');
    const allIngredients = result.rows.flatMap(r => r.ingredients.split(','));
    const uniqueList = [...new Set(allIngredients.map(i => i.trim()))];
    res.json(uniqueList);
  } catch (err) {
    res.status(500).json({ error: 'Error generating grocery list' });
  }
};
