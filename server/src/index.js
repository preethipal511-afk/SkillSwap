import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Load variables from server/.env into process.env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

// Allow requests from the React frontend during development
app.use(cors({ origin: CLIENT_URL }));

// Parse incoming JSON request bodies
app.use(express.json());

// Simple health-check endpoint to confirm the API is running
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "SkillSwap API is running",
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`SkillSwap server running at http://localhost:${PORT}`);
});
