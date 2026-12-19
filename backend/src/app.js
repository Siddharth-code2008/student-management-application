import express from "express";
import dotenv from "dotenv";
dotenv.config();
import  connectDB  from "./database/db.js";
import mongoose from "mongoose"
import router from "./routes/auth.routes.js";
import cookieParser from "cookie-parser"


export const app = express();
app.use(express.json())
app.use(cookieParser())


app.use("/api/auth", router)

connectDB()




