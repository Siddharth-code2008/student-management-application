import express from "express";
import {User} from "../models/signup.model.js"; 
import {login} from "../models/login.model.js"
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"

export const createUser = async (req, res) =>{

    const {fullName, email, password} = req.body;

    if(!fullName || !email || !password){
        return res.status(400).json({message: "Please fill all the fields"});
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    if(!hashedPassword){res.status(400).json({message: "bad request"})}
    await User.create({fullName, email, password : hashedPassword})

    return res.status(201).json({message: "user created"})

}

 export const loginUser = async (req, res) => {
    const {email, password} = req.body;

    if(!email, !password){
        return res.status(400).json({message:"fill all the fields "})
        
    }

    const existingUser = await User.findOne({email});

    if(!existingUser){
        return res.status(400).json({message: "User not found"});
    }

    const existedPassword = await bcrypt.compare(password, existingUser.password)

    if(!existedPassword){
        res.status(401).json({message: "Unauthorized"})
    }

    const accessToken = jwt.sign({_id: existingUser._id},process.env.ACCESS_TOKEN_SECRET);
    const refreshToken = jwt.sign({_id: existingUser._id},process.env.REFRESH_TOKEN_SECRET);
    console.log("user login succesfully")

    return res.status(200).json({message: "User logged in successfully", accessToken});
}








