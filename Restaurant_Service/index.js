// ============================================
// RESTAURANT MICROSERVICE
// ============================================
const express = require('express');
const app = express();
app.use(express.json());

const PORT = 5001;

// Dummy restaurant data (just to demonstrate the API working)
const restaurants = [
  { id: 1, name: "Restaurant 1" },
  { id: 2, name: "Restaurant 2" },
  { id: 3, name: "Restaurant 3" }
];

// 1. VIEW ALL RESTAURANTS API
app.get('/viewallrestaurant', (req, res) => {
  console.log("GET /viewallrestaurant called");
  res.status(200).json({
    message: "List of all restaurants",
    data: restaurants
  });
});

// 2. SEARCH RESTAURANT API
app.get('/searchrestaurant', (req, res) => {
  console.log("GET /searchrestaurant called");
  const { name } = req.query;
  res.status(200).json({
    message: `Search results for restaurant: ${name}`,
    data: restaurants.filter(r => r.name.toLowerCase().includes((name || "").toLowerCase()))
  });
});

app.listen(PORT, () => {
  console.log(`Restaurant Microservice running on http://localhost:${PORT}`);
});
