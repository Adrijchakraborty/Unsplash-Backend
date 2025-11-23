import { Document, Model, Types } from "mongoose";

export interface IUser {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  isUploading: boolean;
  uploads: Types.ObjectId[];
  downloadedImages: Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

// Instance methods for user documents
export interface IUserMethods {
  comparePassword(candidatePassword: string): Promise<boolean>;
}

// Combined document type
export type UserDocument = Document & IUser & IUserMethods;

// Model type (for static methods if any)
export interface UserModel extends Model<IUser, {}, IUserMethods> {}
