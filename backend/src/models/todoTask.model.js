import mongoose from "mongoose"

const taskSchema = new mongoose.Schema({
    taskName: {
        type: String,
        required: true
    },
    taskDesc:{
        type: String,
        required: true,
    },
    status:{
        type: String,
        required: true,
        enum:["todo", "inProgress", "completed"],
        default: "todo"
    }
}, {timestamps : true})
 
export const taskDetails = mongoose.model("taskDetail", taskSchema)