import express from "express"
import { getImages, imageUpload, uploadImageDataToDb, updateImageUpload } from "../controllers/image.controller.js";
import { verifyToken } from "../utils/verifyToken.js";
import { upload } from "../middlewares/upload.middleware.js";

const router: express.Router = express.Router()

// GET /api/images?q="tags"
// @details Users can get images and download (authorized + unauthorized)
router.get('/', getImages);

// PUT /api/images/update-image-upload
// @details Users can upload images after hitting to this endpoint
router.put('/update-image-upload', verifyToken, updateImageUpload);

// POST /api/images/upload
// @details Users can upload images (authorized)
router.post('/upload', verifyToken , upload.array("images", 6) , imageUpload);

// PUT /api/images/upload-db
// @details Users can upload images data to db (authorized)
router.put('/upload-db', verifyToken , uploadImageDataToDb);

export default router