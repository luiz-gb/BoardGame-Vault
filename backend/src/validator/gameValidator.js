import GenericForbiddenException from "../exceptions/GenericForbiddenException.js";

export default function verifyUserCanUseOperation (userId, gameId) {
    if (userId !== gameId) throw new GenericForbiddenException("Você não possui permissão para realizar essa operação")
}