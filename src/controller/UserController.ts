import type { Request, Response } from "express";
import type UserService from "../services/UserService.js";

export default class UserController {
    constructor(private userService: UserService) {}
    public async findAll(req: Request, res: Response) {
        try {
            const users = await this.userService.findAll();
            res.json(users);
        } catch (error) {
            res.status(500).json({ error: "Internal Server Error" });
        }
    }}