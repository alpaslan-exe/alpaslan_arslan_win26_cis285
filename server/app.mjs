import cors from "cors";
import express from "express";

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/api/status", (_request, response) => {
    response.json({
      connected: true,
      message: "CIS 285 Final Exam"
    });
  });

  app.get("/health", (_request, response) => {
    response.json({ ok: true });
  });

  return app;
}
