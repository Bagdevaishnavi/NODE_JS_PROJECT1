import { Router } from "express";
import {UserValidation} from "../middleware/express.middleware.js";
import {
  deleteUser,
  getAllUser,
  getUser,
  loginUser,
  registerUser,
  updateUser,
} from "../controllers/user.controller.js";

const userRouter = Router();

// Register user
userRouter.post("/register", UserValidation, registerUser);

// Login user
userRouter.post("/login", UserValidation, loginUser);

// Get all users
userRouter.get("/", getAllUser);

// Get user by ID
userRouter.get("/:id", getUser);

// Delete user
userRouter.delete("/:id", deleteUser);

// Update user
userRouter.patch("/:id", updateUser);

export default userRouter;