import RegisterAlreadyExistis from "../exceptions/RegisterAlreadyExistis.js";
import { readJSON } from "../utils/jsonSalvar.js";
import path from "path";

const pathUsersJson = path.join(process.cwd(), "src/data/usuarios.json");

export async function validUserEmail (email) {
    const users = await readJSON(pathUsersJson);
    const userExists = users.find(u => u.email === email);

    if (userExists) throw new RegisterAlreadyExistis("Email já cadastrado no sistema");
}