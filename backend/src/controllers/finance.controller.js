import { Transaction } from "../models/transaction.model.js";

export const saveTransactions = async (req, res) =>{
    const {transactionName, transactionType, transactionAmount} = req.body

    if(!transactionName|| !transactionType || !transactionAmount){
        res.status(400).json({message: "fill all fields"})
    }

    const savedData = await Transaction.create({transactionName, transactionType, transactionAmount})

    return res.status(201).json({message : "transaction statement is saved in DB"})
}

export const getTransaction = async (req, res)=>{
    
    const getAllTransactions = await Transaction.find()

    return res.status(200).json({message : "all data recovered",
        transactionStatements: getAllTransactions}
    )
}

 

