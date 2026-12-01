import dotenv from "dotenv";
dotenv.config();
import app from "./app";
import logger from "./utils/logger";
import connectDB from "./config/db";

const PORT = Number(process.env.PORT) || 5000;

let server: ReturnType<typeof app.listen> | null = null;

const startServer = async (): Promise<void> => {
  try {
    await connectDB();
    server = app.listen(PORT, () => {
      logger.info(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    logger.error(error, "Failed to connect to database");
    process.exitCode = 1;
  }
}
const shutdown = (signal: string): void => {
  logger.info(`${signal} received. Shutting down server...`);
  if (server) {
    server.close((error) => {
      if (error) {
        logger.error(error, "Error during server shutdown");
        process.exitCode = 1;
        return;
      }
      logger.info("Server closed successfully");
    });
  }
};
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

void startServer();