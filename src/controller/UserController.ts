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
    }

    public async create(req: Request, res: Response) {
        try {
            const newUser = await this.userService.create(req.body);
            res.status(201).json(newUser);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    public async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const updatedUser = await this.userService.update(id as string, req.body);
            res.json(updatedUser);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }
}
    
