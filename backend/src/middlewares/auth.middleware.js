import express from "express";
import jwt from "jsonwebtoken"

const checkToken =  (req, res, next)=>{

   const authHeader = req.headers.authorization;
   
   if(!authHeader){
    return res.status(400).json({message: "authHeader is not have token "})
   }

   const token = authHeader.split(" ")[1];

    const verifyToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)

    if(!verifyToken){
        res.status(400).json({message: "unauthorized"})
    }

    req.user = verifyToken
    next()
}

export default checkToken
