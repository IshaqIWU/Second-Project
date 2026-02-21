// backend/server.js
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

// Sample API endpoint
app.post("/api/loan", (req, res) => {
  const { revenue, debt, cashFlow } = req.body;

  // Simple mock logic for risk scoring
  let score = ((debt / revenue) * 100 - cashFlow / 1000).toFixed(2);
  let level = score < 50 ? "Low" : score < 75 ? "Medium" : "High";

  res.json({
    level,
    score,
    explanation: "This is a sample risk evaluation based on input values.",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
