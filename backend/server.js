const express = require("express");
const cors = require("cors");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// flights API
app.get("/api/flights", (req, res) => {
  res.json([
    {
      id: 1,
      name: "IndiGo 6E",
      from: "Pune",
      to: "Delhi",
      price: 4500
    },
    {
      id: 2,
      name: "Air India",
      from: "Pune",
      to: "Delhi",
      price: 5200
    }
  ]);
});

// start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
}); 