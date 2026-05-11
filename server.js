import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./backend/routes/auth.js";
import videoRoutes from "./backend/routes/video.js";
import mongoose from "mongoose";

dotenv.config();

// MongoDB connection with fallback for trial/demo
const mongoURI = process.env.MONGODB_URI || "mongodb://localhost:27017/elderguard";

// Mock database for when Mongo isn't available
let isMongoConnected = false;
mongoose.connect(mongoURI).then(() => {
  console.log("Connected to MongoDB");
  isMongoConnected = true;
}).catch(err => {
  console.warn("MongoDB connection failed. Running in memory-only mode for demo.");
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json({ limit: '50mb' }));

  // API Routes
  app.use("/api/auth", authRoutes);
  app.use("/api/video", videoRoutes);

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "ElderGuard AI Backend is running", db: isMongoConnected ? "Connected" : "Memory-Only Mock" });
  });

  // Mock Analysis Endpoint for Preview
  app.post("/api/video/analyze-frame", (req, res) => {
    // Simulate AI prediction
    const isMockAbuse = Math.random() > 0.85;
    res.json({
      prediction: isMockAbuse ? "Violence" : "Safe",
      confidence: (isMockAbuse ? 0.85 + Math.random() * 0.14 : 0.6 + Math.random() * 0.35) * 100
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ElderGuard AI Server running on http://localhost:${PORT}`);
  });
}

startServer();
