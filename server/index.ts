import "dotenv/config";
import express from "express";
import cors from "cors";
import fileUpload from "express-fileupload";
import { handleDemo } from "./routes/demo";
import { handleAnalyzeResume } from "./routes/analyzeResume";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(
    fileUpload({
      limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
      useTempFiles: false,
    }),
  );

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Resume analysis endpoint
  app.post("/.netlify/functions/analyzeResume", handleAnalyzeResume);

  return app;
}
