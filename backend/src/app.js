import express from "express";
import dotenv from "dotenv";
dotenv.config();
import  connectDB  from "./database/db.js";
import mongoose from "mongoose"
import router from "./routes/auth.routes.js";
import cookieParser from "cookie-parser"
import cors from "cors"
import todoRouter from "./routes/todo.routes.js";
import financeRoutes from "./routes/finance.routes.js";

export const app = express();
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));


app.use("/api/auth", router)
app.use("/api/todo", todoRouter)
app.use("/api/finance", financeRoutes)


connectDB()
