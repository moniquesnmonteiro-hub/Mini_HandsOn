import { appDataSource } from "../datasource/DataSource.js";
import User from "../entity/User.js";

export default class UserService {
    private UserRepository = appDataSource.getRepository(User);

    public async findAll(): Promise<User[]> {
        return this.UserRepository.find();
    }

    public async findById(id: string): Promise<User | null> {
        return this.UserRepository.findOneBy({ id });
    }

    public async create(userData: Partial<User>): Promise<User> {
        // Nome > 5 caracteres
        if (!userData.nome || userData.nome.length <= 5) {
            throw new Error("Nome must be longer than 5 characters");
        }

        // Senha > 6 caracteres
        if (!userData.password || userData.password.length <= 6) {
            throw new Error("Password must be longer than 6 characters");
        }

        // Genero não pode ser vazio
        if (!userData.genero) {
            throw new Error("Genero cannot be empty");
        }

        // Email deve ser único
        const emailExists = await this.UserRepository.findOneBy({ email: userData.email! });
        if (emailExists) {
            throw new Error("Email already in use");
        }
        const newUser = this.UserRepository.create({ ...userData, status: true }); // Status inicial de novo usuário ativo
        return this.UserRepository.save(newUser);
    }

    public async update (id: string, userData: Partial<User>): Promise<User | null> {
        const user = await this.UserRepository.findOneBy({ id });
        if (!user) throw new Error("User not found");

        if (userData.nome && userData.nome.length <= 5) throw new Error("Name must be longer than 5 characters");

        Object.assign(user, userData);
        return await this.UserRepository.save(user);
    }

    public async delete(id: string): Promise<void> {
        const user = await this.UserRepository.findOneBy({ id });
        if (!user) {
            throw new Error("User not found");
        }
        await this.UserRepository.remove(user);
    }
}