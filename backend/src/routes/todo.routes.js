import express from "express";
import { storeTaskinDB } from "../controllers/todo.controller.js";
import { getStoreTask } from "../controllers/todo.controller.js";
import { changeStatus } from "../controllers/todo.controller.js";
import {deleteTaskFromDB} from "../controllers/todo.controller.js"

const todoRouter = express.Router()

todoRouter.post("/todoTask", storeTaskinDB)
todoRouter.get("/getTodoTask", getStoreTask)
todoRouter.patch("/changeStatus/:id/:status", changeStatus)
todoRouter.delete("/delete/:id", deleteTaskFromDB)


export default todoRouter


