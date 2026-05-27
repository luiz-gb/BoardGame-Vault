import LoginException from "../exceptions/LoginException.js";
import tokenService from "./tokenService.js";
import userService from "./userService.js";
import bcrypt from "bcryptjs";

const authService = {
    login: async (data) => {
        const user = await userService.findByEmail(data.login);

        if (!user) throw new LoginException("Email ou senha inválidos");

        const passwordValid = await bcrypt.compare(data.password, user.password);

        if (!passwordValid) throw new LoginException("Email ou senha inválidos");

        return tokenService.generateToken(user);
    }
}

export default authService;