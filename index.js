const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// dummy data
const items = [
  {
    id: 1,
    name: "Wireless Headphones",
    description: "High-quality sound with noise cancellation.",
    price: 150,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
  },
  {
    id: 2,
    name: "Smart Watch",
    description: "Track your health and activities easily.",
    price: 200,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
  },
  {
    id: 3,
    name: "Mechanical Keyboard",
    description: "RGB lighting and smooth typing experience.",
    price: 120,
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500",
  },
];

// Main route
app.get("", (req, res) => {
  res.send("Server is Running Successfully");
});

// Get all items
app.get("/api/items", (req, res) => {
  res.json(items);
});

// Get one item
app.get("/api/items/:id", (req, res) => {
  const item = items.find((i) => i.id === parseInt(req.params.id));
  if (!item) return res.status(404).send("Item not found");
  res.json(item);
});

// Export the app for Vercel's serverless handler
module.exports = app;

//local development working
if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () =>
    console.log(`Server running on http://localhost:${PORT}`),
  );
}
