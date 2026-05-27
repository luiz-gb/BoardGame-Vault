import { z } from "zod";
import PlayStatus from "../enums/PlayStatus.js";

export const gameRegisterSchema = z.object({
    name: z
        .string({
            message: "O campo name é obrigatório"
        }),
    category: z
        .string({
            message: "O campo category é obrigatório"
        }),
    players: z
        .string({
            message: "O campo jogadores é obrigatório"
        })
        .regex(/^(\d+|\d+-\d+|\d+\+)$/, {
            message: "Formato inválido. Ex: 1, 2-4, 4+"
        }),
    playTime: z
        .number({
            message: "O campo playTime deve ser número"
        })
        .positive({
            message: "playTime deve ser maior que 0"
        })
        .optional(),
    status: z
        .enum([PlayStatus.QUERO_JOGAR, PlayStatus.EMPRESTADO, PlayStatus.JOGANDO, PlayStatus.VENDIDO, PlayStatus.ZERADO],
            {message: "Status inválido"}
        ),
    notes: z.string().optional()
});