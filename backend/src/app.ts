
import express, { Request, Response } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import logger from "./utils/logger";
import authRoutes from "./routes/auth.routes";
import errorHandler from "./middleware/error.middleware";
import noteRoutes from "./routes/note.routes";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(pinoHttp({ logger }));

app.get("/api/health", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Notes App API is running",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);

app.use(errorHandler);

export default app;
