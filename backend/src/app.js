import express from "express";
import dotenv from "dotenv";
dotenv.config();
import  connectDB  from "./database/db.js";
import mongoose from "mongoose"

export const app = express();
app.use(express.json())


connectDB()




