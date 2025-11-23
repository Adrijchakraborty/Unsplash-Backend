import mongoose from "mongoose";
import bcrypt from "bcrypt";
import type { IUser, IUserMethods, UserModel } from "../types/userModelTypes.js";

const userSchema = new mongoose.Schema<IUser, UserModel, IUserMethods>(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
    isUploading: {
      type: Boolean,
      default: false,
    },
    uploads: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Image",
      },
    ],
    downloadedImages: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Image",
      },
    ],
  },
  { timestamps: true }
);

// 🔐 Password hashing middleware
userSchema.pre("save", async function (next) {
  const user = this;
  if (!user.isModified("password")) return next();

  const saltRounds = 12;
  user.password = await bcrypt.hash(user.password, saltRounds);
  next();
});

// 🔍 Compare password method
userSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model<IUser, UserModel>("User", userSchema);
export default User;
