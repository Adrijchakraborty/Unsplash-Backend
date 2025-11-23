import type { NextFunction, Request, Response } from "express";
import AppError from "../utils/AppError.js";
import User from "../models/User.model.js";
import Image from "../models/Image.model.js";
import { getUploadedImageService } from "../services/user.service.js";

// @details Users can see their uploaded images
export const uploadedImages = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const user = req.user;
        if (!user) return next(new AppError("User not authenticated", 401));

        const db_user = await User.findById(user._id);
        if (!db_user) return next(new AppError("User not found", 404));

        const result = await getUploadedImageService(db_user);

        res.status(200).json({
            success: true,
            statusCode: 200,
            message: "Uploaded images fetched successfully !!",
            data: result,
        })
    } catch (error) {
        next(error)
    }
}