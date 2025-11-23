import Image from "../models/Image.model.js";
import AppError from "../utils/AppError.js";

// @details get images by tags
export const getImageService = async (queryTags: string[]) => {

    // Get the maximum matched images at first
    const images = await Image.aggregate([
        {
            $addFields: {
                matchedCount: {
                    $size: { $setIntersection: ["$tags", queryTags] }
                }
            }
        },
        { $sort: { matchedCount: -1 } }
    ]);

    return images;
}

// @deatils upload image service
export const imagesUploadService = async (files: any) => {
    if (!files || files.length === 0) {
        throw new AppError("No files uploaded", 400);
    }

    // Return Cloudinary data cleanly
    const images = files.map((file: any) => ({
        url: file.path,
        public_id: file.filename,
        size: file.size,
        type: file.mimetype,
    }));

    return images;
}

// @details Storing data to db
export const imagesToDBService = async (images: any, uploader: string, uploaderEmail: string) => {
    const result = []
    for (const image of images) {
        const imageData = await Image.create({
            url: image.url,
            uploader,
            uploaderEmail
        });

        await imageData.save();
        result.push(imageData);
    }

    return result;
}

// @details Updating tags data to db
export const updateImagesDB = async (urls: [string], tags: string[]) => {
    const result = []
    try {
        for (const url of urls) {
            const image = await Image.findOne({ url: url });
            if (!image) {
                throw new AppError("No image data found", 404);
            }
            
            image.tags = [...new Set([...image.tags, ...tags])];
            await image.save();
            result.push(image);
        }
    } catch (error) {
        throw error;
    }

    return result;
}