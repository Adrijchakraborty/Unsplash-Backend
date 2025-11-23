import dotenv from "dotenv"
dotenv.config();

// Packages and routers import
import express from "express";
import cookieParser from "cookie-parser"

import mongodbConnect from "./config/mongodbConnection.js"
import authRouter from "./routes/auth.route.js"
import imageRouter from "./routes/image.route.js"
import userRouter from "./routes/user.route.js"
import { errorHandler } from "./middlewares/errorHandler.js";

// Variables and consts
const app = express();
const port = process.env.PORT || 5000;

// Mongodb connection
await mongodbConnect();

// Test api
app.get("/", (req,res) => {
    res.json("Server is up and running !!");
})

// Middlewares
app.use(express.json());
app.use(cookieParser());
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);
app.use('/api/images', imageRouter);

app.use(errorHandler);

app.listen(port, () => {
    console.log(`Server is running on this url: http://localhost:${port}`)
})