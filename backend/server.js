const express = require('express');
const cors = require('cors');
const mealRoutes = require('./routes/mealRoutes');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/meals', mealRoutes);

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Backend running on port ${port}`));
