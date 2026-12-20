import mongoose from "mongoose"

 const loginSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true,
        

    }
})

export const login = mongoose.model("login", loginSchema)

