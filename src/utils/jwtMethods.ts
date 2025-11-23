import jwt from "jsonwebtoken"
import AppError from "./AppError.js";
import type { CookieTypes, UserType } from "../types/userTypes.js";

// Generate jwt token
export const generateToken = (user: UserType) => {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        return new AppError('JWT_SECRET is not defined', 400);
    }
    const token = jwt.sign({ user }, secret, {
        expiresIn: '7D',
    })

    return token;
}

// Cookies methods
export const cookieMethods: CookieTypes = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
}