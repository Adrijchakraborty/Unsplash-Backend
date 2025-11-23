import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.js";
import AppError from "../utils/AppError.js";
import User from "../models/User.model.js";

// File validation
const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/jpg"];

const storage = new CloudinaryStorage({
  cloudinary,
  params: async(req, file) => {
    // If req.user doesn't exist, fail early.
    if (!req.user || !req.user._id) {
      throw new AppError("User authentication missing for upload", 404);
    }

    const user = await User.findById(req.user._id);
    // Check if the user is able to upload or not
    if (!user?.isUploading) throw new AppError("Unable to upload", 400);

    return {
      folder: `user_uploads/${req.user.firstName}`,
      allowed_formats: ["jpg", "jpeg", "png", "webp"],
      use_filename: true,
      unique_filename: true,
      overwrite: false,
    };
  },
});

// Multer constraints
export const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB per file
    files: 6, // Maximum 6 images
  },
  fileFilter: (req, file, cb) => {

    if (!allowedTypes.includes(file.mimetype)) {
      cb(new Error("Only JPG, JPEG, PNG & WEBP images are allowed"));
    } else {
      cb(null, true);
    }
  },
});
