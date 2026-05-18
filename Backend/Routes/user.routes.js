import { userController } from "../Controller/index.js";
import { authenticateToken } from "../Middleware/auth.middelware.js";
import express from "express";

const Userrouter = express.Router();
Userrouter.post("/register", userController.createUser);
Userrouter.post("/login", userController.signIn);
Userrouter.get("/profile", authenticateToken, userController.getUserById);
Userrouter.put("/updateUser", authenticateToken, userController.updateUser);
Userrouter.delete("/deleteUser", authenticateToken, userController.deleteUser);

export default Userrouter;
