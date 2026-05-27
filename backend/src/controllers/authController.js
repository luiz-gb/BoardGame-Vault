import { registerReqSchema } from "../schemas/registerReqSchema.js";
import { readJSON } from "../utils/jsonSalvar.js";
import userService from "../services/userService.js";
import authService from "../services/authService.js";
import {loginReqSchema} from "../schemas/loginReqSchema.js";
import bcrypt from "bcryptjs";
import returnLoginResSchema from "../schemas/loginResSchema.js";
import returnUserSchem from "../schemas/userSchema.js";

const authController = {

    register: async (req, res, next) => {
        try {
            const data = registerReqSchema.parse(req.body);

            const token = await userService.save(data);

            res.status(201).json(returnLoginResSchema(token));
        }
        catch (error) {
            console.log(error);
            next(error);
        }
    },
    
    login: async (req, res, next) => {
        try {
            const data = loginReqSchema.parse(req.body);

            const token = await authService.login(data);

            res.status(200).json(returnLoginResSchema(token));
        }
        catch(error) {
            console.log(error);
            next(error);
        }
    },

    getMe: (req, res, next) => {
        const user = req.user;

        res.json(returnUserSchem(user.id, user.name, user.email))
    }
}

export default authController;