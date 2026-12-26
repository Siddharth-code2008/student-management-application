import mongoose from "mongoose";

const transactionForm = new mongoose.Schema({
    transactionName :{
        type: String,
        required: [true, "Name is mandatory"]
    },

    transactionType:{
        type: String,
        required: [true, "Type is mandatory "],
        enum:["credit", "debit"]
    },

    transactionAmount:{
        type: Number,
        required:[true, "Amount is mandatory "],
    }

},{timestamps: true})

export const Transaction = mongoose.model("Transaction", transactionForm)