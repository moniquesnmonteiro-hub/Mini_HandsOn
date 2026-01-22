import { Router } from "express";
import UserService from "../services/UserService.js";
import UserController from "../controller/usercontroller.js";

const userRouter = Router();
const userService = new UserService();
const userController = new UserController(userService);

userRouter.get("/users", (req, res) => userController.findAll(req, res));

export default userRouter;