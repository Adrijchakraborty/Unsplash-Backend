import type { Request, Response, NextFunction } from "express";
import AppError from "../utils/AppError.js";
import type { MongooseError } from "../types/userTypes.js";


// Handle different type of mongodb errors
const handleCastErrorDB = (err: MongooseError) => {
  const message = `Invalid ${err.path}: ${err.value}`;
  return new AppError(message, 400);
};

const handleDuplicateFieldsDB = (err: MongooseError) => {
  const field = Object.keys(err.keyValue || {})[0];
  const message = field ? `Duplicate value for "${field}": ${err.keyValue?.[field]}` : "Dupliaction error";
  return new AppError(message, 400);
};

const handleValidationErrorDB = (err: MongooseError) => {
  const errors = Object.values(err.errors || {}).map((el) => el.message);
  const message = `Invalid input data. ${errors.join(". ")}`;
  return new AppError(message, 400);
};

// Main error handler
export const errorHandler = (
  err: MongooseError | AppError,
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error("🔥 ERROR:", err);

  let error = err instanceof AppError ? err : new AppError(err.message, 500);

  // Handle Mongoose-specific errors
  if (err.name === "CastError") error = handleCastErrorDB(err);
  if (err.code === 11000) error = handleDuplicateFieldsDB(err);
  if (err.name === "ValidationError") error = handleValidationErrorDB(err);

  res.status(error.statusCode || 500).json({
    status: error.status || "error",
    statusCode: error.statusCode || 500,
    message: error.message || "Something went wrong on the server",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
};
