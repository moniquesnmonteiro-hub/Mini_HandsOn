import { Router } from "express";
import UserService from "../services/UserService.js";
import UserController from "../controller/usercontroller.js";

const userRouter = Router();
const userService = new UserService();
const userController = new UserController(userService);

userRouter.get("/users", (req, res) => userController.findAll(req, res));
userRouter.post("/users", (req, res) => userController.create(req, res));
userRouter.put("/users/:id", (req, res) => userController.update(req, res));

export default userRouter;