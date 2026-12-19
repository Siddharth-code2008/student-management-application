import express from "express";
import { createUser } from "../controllers/auth.controller.js";
import { loginUser } from "../controllers/auth.controller.js";
import checkToken from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/signup", createUser)
router.post("/login", checkToken, loginUser)

export default router;