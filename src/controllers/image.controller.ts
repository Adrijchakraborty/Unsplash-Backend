import type { NextFunction, Request, Response } from "express";
import { getImageService, imagesToDBService, imagesUploadService, updateImagesDB } from "../services/images.service.js";
import type { UploadImagesReq } from "../types/imagesTypes.js";
import AppError from "../utils/AppError.js";
import User from "../models/User.model.js";

// @details Get all searched and not-searched images
export const getImages = async (req: Request, res: Response, next: NextFunction) => {
    const query = (req.query.q as string) || "";

    // Getting the query as array
    const queryTags = query.split(" ");

    // Get the result from services
    const result = await getImageService(queryTags);

    res.status(200).json({
        success: true,
        statusCode: 200,
        message: "Images fetched successfully !!",
        data: {
            images:
                result
        },
    });
}

// @details Change the image uploading status
export const updateImageUpload = async (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;
    if (!user) return next(new AppError("User or token not found", 401));

    let db_user;
    try {
        db_user = await User.findByIdAndUpdate(
            { _id: user._id },
            { isUploading: true },
            { new: true }
        );

    } catch (error) {
        return next(error);
    }

    if (!db_user) {
        return next(new AppError("User not found after update", 404));
    }

    const { password, ...rest } = db_user.toObject();

    res.status(200).json({
        success: true,
        statusCode: 200,
        message: "User data updated !!",
        data: rest,
    });
}

// @details Step-1: Upload image to cloudinary
export const imageUpload = async (req: Request<{}, {}, UploadImagesReq>, res: Response, next: NextFunction) => {
    try {
        const user = req.user;
        if (!user) return next(new AppError("User not found", 401));

        // Image uploaded and data is collected here
        const images = await imagesUploadService(req.files);

        // Data stored in db
        const result = await imagesToDBService(images, user.firstName, user.email);

        return res.status(200).json({
            success: true,
            message: "Images uploaded successfully",
            data: result,
        });
    } catch (error) {
        next(error)
    }
}

// @details Step-2: Save the image data to database
export const uploadImageDataToDb = async (req: Request<{}, {}, UploadImagesReq>, res: Response, next: NextFunction) => {
    try {
        const { urls, tags } = req.body;
        const user = req.user;
        if (!user) return next(new AppError("User not found", 401));
        // Check if there any value is not present
        if (!urls || !tags) {
            return next(new AppError("All fields are required", 400));
        }

        // Data stored in db
        const result = await updateImagesDB(urls, tags);
        const imageIds = result.filter((image) => image._id);
        const db_user = await User.findByIdAndUpdate(user._id,
            {
                $push: { uploads: { $each: imageIds } }
            },
            { new: true });

        return res.status(200).json({
            success: true,
            message: "Images data stored to database",
            data: result,
        });
    } catch (error) {
        next(error)
    }
}