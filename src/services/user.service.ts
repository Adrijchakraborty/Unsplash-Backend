import Image from "../models/Image.model.js";

// @details Users can see their uploaded images
export const getUploadedImageService = async (user: any) => {
    let images = []
    for (let id of user.uploads) {
        const image = await Image.findById(id)
        images.push(image);
    }

    return images;
}