import type { Error, Types } from "mongoose";

// @details Interface for register user controller
// @location controllers/user
export interface RegisterUserReq {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

// @details Interface for user(General)
export interface UserType {
  firstName: string;
  lastName: string;
  email: string;
  _id: Types.ObjectId;
  isUploading: boolean | undefined;
}

// @details Interface for login user controller
// @location controllers/user
export interface LoginUserReq {
  email: string;
  password: string;
}

// @details Interface for error in errorHandler
// @location middleware/errorHandler
export interface MongooseError extends Error {
  path?: string;
  value?: string;
  code?: number;
  keyValue?: Record<string, unknown>;
  errors?: Record<string, { message: string }>;
  name: string;
}

// @details Interface for cookies
export interface CookieTypes {
  httpOnly: boolean;
  secure: boolean;
  sameSite: boolean | "strict" | "lax" | "none" | undefined;
  maxAge: number;
}