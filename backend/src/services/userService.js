import { readJSON, writeJSON } from "../utils/jsonSalvar.js";
import { v4 as randomUUID } from "uuid";
import { validUserEmail } from "../validator/userValidator.js";
import bcrypt from "bcryptjs";
import path from "path";
import tokenService from "./tokenService.js";
import EntityNotFoundException from "../exceptions/EntityNotFoundException.js";

const pathUsersJson = path.join(process.cwd(), "src/data/usuarios.json");

const userService = {
    save: async (userReqSchema) => {
        await validUserEmail(userReqSchema.email);

        const users = await readJSON(pathUsersJson);

        const hashedPassword = await bcrypt.hash(userReqSchema.password, 10);

        const newUser = {
            id: randomUUID(),
            name: userReqSchema.name,
            email: userReqSchema.email,
            password: hashedPassword
        };

        users.push(newUser);

        await writeJSON(pathUsersJson, users);

        return tokenService.generateToken(newUser);
    },

    findByEmail: async (email) => {
        const users = await readJSON(pathUsersJson);

        return users.find(u => u.email === email);
    },

    findById: async (id) => {
        const users = await readJSON(pathUsersJson);

        const user = users.find(u => u.id === id);
        if (!user) throw new EntityNotFoundException("Usuário não encontrado.");

        return user;
    }
};

export default userService;