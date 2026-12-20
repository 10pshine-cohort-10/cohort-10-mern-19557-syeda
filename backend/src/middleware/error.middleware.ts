import { Request, Response, NextFunction } from "express";
import logger from "../utils/logger";
import { ZodError } from "zod";

interface AppError extends Error {
  statusCode?: number;
  code?: number;
}

const errorHandler = (
  error: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  logger.error({ errorName: error.name, statusCode: error.statusCode || 500, errorCode: error.code }, "Request failed");

  if (error.code === 11000) {
    res.status(409).json({
      success: false,
      message: "Email is already registered",
    });
    return;
  }

  if (error.name === "ValidationError" || error.name === "CastError") {
    res.status(400).json({
      success: false,
      message: "Invalid request data",
    });
    return;
  }
  if (error instanceof ZodError) {
    res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
    return;
  }

  const statusCode = error.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message:
      statusCode === 500
        ? "Internal server error"
        : error.message,
  });
};

export default errorHandler;