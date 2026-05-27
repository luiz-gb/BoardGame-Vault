import z from "zod"

export const loginReqSchema = z.object({
    login: z
        .string({
            message: "O campo login é obrigatório"
        }),
    password: z
        .string({
            message: "O campo senha é obrigatório"
        })
});