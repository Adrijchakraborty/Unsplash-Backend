import { Document, Model } from "mongoose";

export interface IImage {
  url: string;
  uploader: string;
  uploaderEmail: string;
  tags: string[];
  downloads: number;
}

// Document type for typing Mongoose documents
export interface ImageDocument extends IImage, Document {}

// Model type for typing the Mongoose model
export interface ImageModel extends Model<ImageDocument> {}
