import express from "express"
import { saveTransactions, getTransaction } from "../controllers/finance.controller.js"

const financeRoutes = express.Router()

financeRoutes.post("/saveTransaction", saveTransactions)
financeRoutes.get("/getTransaction", getTransaction)


export default financeRoutes