import express from "express"
import { uploadedImages } from "../controllers/user.controller.js";
import { verifyToken } from "../utils/verifyToken.js";

const router: express.Router = express.Router()

// GET /api/user/uploaded-images
// @details Users will be registered to database
router.get('/uploaded-images', verifyToken ,uploadedImages);

export default router