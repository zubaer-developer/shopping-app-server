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
    name: "Webcam HD",
    description: "1080p resolution for professional video calls.",
    price: 90,
    image: "https://picsum.photos/id/6/600/400",
  },
  {
    id: 2,
    name: "Smartphone",
    description: "Latest model with a stunning 6.7-inch OLED display.",
    price: 999,
    image: "https://picsum.photos/id/160/600/400",
  },
  {
    id: 3,
    name: "Mechanical Keyboard",
    description: "Tactile feedback with customizable RGB lighting.",
    price: 120,
    image: "https://picsum.photos/id/180/600/400",
  },
  {
    id: 4,
    name: "Smart Watch",
    description: "Track your fitness and receive notifications on the go.",
    price: 250,
    image: "https://picsum.photos/id/175/600/400",
  },
  {
    id: 5,
    name: "Laptop Pro",
    description: "Powerful performance for creators and professionals.",
    price: 1500,
    image: "https://picsum.photos/id/1/600/400",
  },
  {
    id: 6,
    name: "Gaming Mouse",
    description: "Ergonomic design with ultra-fast response time.",
    price: 60,
    image: "https://picsum.photos/id/2/600/400",
  },
  {
    id: 7,
    name: "Bluetooth Speaker",
    description: "Deep bass and 360-degree immersive sound.",
    price: 80,
    image: "https://picsum.photos/id/3/600/400",
  },
  {
    id: 8,
    name: "4K Monitor",
    description: "Crystal clear resolution for work and gaming.",
    price: 400,
    image: "https://picsum.photos/id/4/600/400",
  },
  {
    id: 9,
    name: "External SSD",
    description: "High-speed data transfer in a compact design.",
    price: 130,
    image: "https://picsum.photos/id/5/600/400",
  },
  {
    id: 10,
    name: "Webcam HD",
    description: "1080p resolution for professional video calls.",
    price: 90,
    image: "https://picsum.photos/id/6/600/400",
  },
  {
    id: 11,
    name: "Noise Cancelling Earbuds",
    description: "Compact design with powerful sound isolation.",
    price: 180,
    image: "https://picsum.photos/id/7/600/400",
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

// Add new item
app.post("/api/items", (req, res) => {
  const newItem = {
    id: items.length + 1,
    ...req.body,
  };
  items.push(newItem);
  res.status(201).json(newItem);
});

// Export the app for Vercel's serverless handler
module.exports = app;

//local development working
if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () =>
    console.log(`Server running on http://localhost:${PORT}`),
  );
}
