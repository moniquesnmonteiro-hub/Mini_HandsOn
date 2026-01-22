import { appDataSource } from "../datasource/DataSource.js";
import User from "../entity/User.js";

export default class UserService {
    private UserRepository = appDataSource.getRepository(User);

    public async findAll(): Promise<User[]> {
        return this.UserRepository.find();
    }
}