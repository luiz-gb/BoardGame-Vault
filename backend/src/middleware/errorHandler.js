import { ZodError } from "zod";
import RegisterAlreadyExistis from "../exceptions/RegisterAlreadyExistis.js";
import returnErrorSchema from "../schemas/errorSchema.js";
import LoginException from "../exceptions/LoginException.js";
import EntityNotFoundException from "../exceptions/EntityNotFoundException.js";
import GenericForbiddenException from "../exceptions/GenericForbiddenException.js";

export function errorHandler(err, req, res, next) {

    if (err instanceof ZodError) {

        const errors = err.issues.map(error => ({
            field: error.path[0],
            error: error.message
        }));
        
        return res.status(400).json(returnErrorSchema(400, "Campo(s) com erro", errors));
    }

    if (err instanceof RegisterAlreadyExistis) {
        return res.status(409).json(
            returnErrorSchema(409, err.message, []));
    }

    if (err instanceof LoginException) {
        return res.status(401).json(
            returnErrorSchema(401, err.message, []));
    }

    if (err instanceof EntityNotFoundException) {
        return res.status(404).json(
            returnErrorSchema(404, err.message, []));
    }

    if (err instanceof GenericForbiddenException) {
        return res.status(403).json(
            returnErrorSchema(403, err.message, []));
    }
}