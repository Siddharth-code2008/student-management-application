import mongoose from "mongoose"

const taskSchema = new mongoose.Schema({
    taskName: {
        type: String,
        required: true,
        unique:true
    },
    taskDesc:{
        type: String,
        required: true,
    }
    
})
 
export const taskDetails = mongoose.model("taskDetail", taskSchema)