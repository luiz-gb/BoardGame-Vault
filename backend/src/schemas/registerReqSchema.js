import {z} from "zod";

export const registerReqSchema = z.object({
    name: z
        .string({
            message: "O campo name é obrigatório"
        })
        .min(3, {
            message: "Nome deve ter no mínimo 3 caracteres"
        }),
    email: z
        .string({
            message: "O campo email é obrigatório"
        })
        .email({
            message: "Email inválido"
        }),
    password: z
        .string({
            message: "O campo password é obrigatório"
        })
        .min(6, {
            message: "Senha deve ter no mínimo 6 caracteres"
        })
});