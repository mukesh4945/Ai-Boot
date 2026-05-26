import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import chatRoutes from "./routes/chatRoutes.js";
import voiceRoutes from "./routes/voiceRoutes.js";

dotenv.config();

const app = express();

// ==================== MIDDLEWARE ====================
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:3000"],
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==================== DATABASE ====================
connectDB();

// ==================== ROUTES ====================
app.use("/api/chat", chatRoutes);
app.use("/api/voice", voiceRoutes);

// Health Check
app.get("/", (req, res) => {
  res.json({ 
    success: true, 
    message: "✅ AI Assistant Backend is Running Smoothly!" 
  });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

// ==================== SERVER ====================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📡 Chat API: http://localhost:${PORT}/api/chat`);
  console.log(`🔊 Voice API: http://localhost:${PORT}/api/voice`);
});