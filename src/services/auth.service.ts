import User from "../models/User.model.js";
import type { LoginUserReq, RegisterUserReq } from "../types/userTypes.js";
import AppError from "../utils/AppError.js";
import { generateToken } from "../utils/jwtMethods.js";

// @details Users are being registered
export const registerService = async ({ firstName, lastName, email, password }: RegisterUserReq) => {
  const user = await User.create({
    firstName,
    lastName,
    email,
    password
  })

  await user.save();

  // Destructure the password and send the rest
  const { password: pass, ...rest } = user.toObject();

  return {
    user: rest
  };
}

// @details Users are logging in
export const loginService = async ({ email, password }: LoginUserReq) => {
  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  const isMatch = await user.comparePassword(password)
  if (!isMatch) {
    throw new AppError("Invalid email or password", 401);
  }

  // Remove sensitive fields
  const { password: pass, ...rest } = user.toObject();

  const token = generateToken({ 
    firstName: rest.firstName, 
    lastName: rest.lastName, 
    email: rest.email, 
    isUploading: rest.isUploading, 
    _id: rest._id
  });

  return {
    user: rest,
    token: token,
  };
};