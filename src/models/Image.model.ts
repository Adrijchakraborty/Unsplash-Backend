import mongoose from "mongoose";
import type { IImage, ImageDocument, ImageModel } from "../types/imagesModelTypes.js";

const imageSchema = new mongoose.Schema<IImage, ImageModel>(
  {
    url: {
      type: String,
      required: true,
    },
    uploader: {
      type: String,
      required: true,
    },
    uploaderEmail: {
      type: String,
      required: true,
      index: true,
    },
    tags: {
      type: [String],
      default: [],
      index: true,
    },
    downloads: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const Image = mongoose.model("Image", imageSchema);
export default Image
