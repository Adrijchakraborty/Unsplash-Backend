import jwt from "jsonwebtoken"
import type { NextFunction, Request, Response } from "express"
import AppError from "./AppError.js";
import type { UserType } from "../types/userTypes.js";

export const verifyToken = (req: Request, res: Response, next: NextFunction) => {
  try {
    // Correct way to extract token
    const token = req.cookies.token;
    
    if (!token) {
      return next(new AppError("Token not provided", 401));
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      return next(new AppError("JWT_SECRET error", 500));
    }

    const verifiedUser = jwt.verify(token, secret) as UserType;
    if (!verifiedUser) {
      return next(new AppError("Invalid or expired token", 403));
    }

    // Attach user to request
    req.user = (verifiedUser as any).user;
    next();
  } catch (error) {
    return next(error);
  }
};
