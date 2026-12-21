import express from "express"
import mongoose from "mongoose"
import {taskDetails} from "../models/todoTask.model.js"

export const storeTaskinDB = async (req, res)=>{
    const {taskName, taskDesc} = req.body
    
    if(!taskName, !taskDesc){
        res.status(400).json({message: "Details are missing "})
    }

    await taskDetails.create({ taskName, taskDesc})

    return res.status(201).json({message: "taskDetails has stored in mongoDB "})

}

export const getStoreTask = async (req, res)=>{
    const getTasks = await taskDetails.find()

    return res.status(200).json({
    message: "all data retrieved",
    tasks: getTasks})

}

 export const changeStatus = async (req, res) => {
    
    const {id, status} = req.params

    if(!id, !status){
        return res.status(400).json({message: "id and status are not found "})
    }

    const findObject = await taskDetails.findByIdAndUpdate(id,{status:status})

    return res.status(201).json({message: "status is changed "})

}

export const deleteTaskFromDB = async (req, res)=>{
    const {id} = req.params

    const findDeletedTask = await taskDetails.findByIdAndDelete(id)

    return res.status(200).json({message : "task is deleted"})
}