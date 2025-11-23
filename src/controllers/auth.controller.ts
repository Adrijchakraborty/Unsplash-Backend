import type { NextFunction, Request, Response } from "express";
import type { CookieTypes, LoginUserReq, RegisterUserReq } from "../types/userTypes.js";
import type { ResponseBody } from "../types/responseType.js";
import AppError from "../utils/AppError.js";
import { loginService, registerService } from "../services/auth.service.js";
import { cookieMethods } from "../utils/jwtMethods.js";

// @details User registration controller
export const register = async (req: Request<{}, {}, RegisterUserReq>, res: Response<ResponseBody>, next: NextFunction) => {
  // Validate the data
  const { firstName, lastName, email, password } = req.body
  // Check all the fields
  if (!firstName || !lastName || !email || !password) {
    return next(new AppError("All fields are required", 400))
  }
  // Get response from auth.service file
  const result = await registerService(req.body);
  // Send the response
  res.status(201).json({
    "success": true,
    "statusCode": 201,
    "message": "User registered successfully",
    "data": result
  })
}

//@details User login
export const login = async (
  req: Request<{}, {}, LoginUserReq>,
  res: Response<ResponseBody>,
  next: NextFunction
) => {
  try {
    const { email, password } = req.body;

    // Check if all fields are present
    if (!email || !password) {
      return next(new AppError("Email and password are required", 400));
    }

    // Call the service to validate and get user
    const result = await loginService(req.body);

    // Set user details to cookies
    res.cookie("token", result.token, cookieMethods)

    // Send success response
    res.status(200).json({
      success: true,
      statusCode: 200,
      message: "Login successful",
      data: {
        user:
          result.user
      },
    });
  } catch (error) {
    next(error);
  }
};

export const logout = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Reset all data after logout
    req.user = null;
    res.clearCookie("token");
    res.status(200).json({
      success: true,
      statusCode: 200,
      message: "Logout successful"
    })
  } catch (error) {
    next(error)
  }
}