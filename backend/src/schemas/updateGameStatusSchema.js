import z from "zod"
import PlayStatus from "../enums/PlayStatus.js";

export const updateGameStatusSchema = z.object({
    status: z
        .enum([PlayStatus.QUERO_JOGAR, PlayStatus.EMPRESTADO, PlayStatus.JOGANDO, PlayStatus.VENDIDO, PlayStatus.ZERADO],
            {message: "Status inválido"}
        ),
});