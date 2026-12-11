import express from "express";
import dotenv from "dotenv";
dotenv.config();
import {app} from "./app.js";
import mongoose from "mongoose"


app.listen(process.env.PORT, () => {
    console.log(`server is running on port ${process.env.PORT}`)
})