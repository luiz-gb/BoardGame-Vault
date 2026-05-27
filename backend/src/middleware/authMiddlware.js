import jwt from 'jsonwebtoken';
import returnErrorSchema from '../schemas/errorSchema.js';
import userService from '../services/userService.js';

export default function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json(returnErrorSchema(401, "Token não informado.", []));
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json(returnErrorSchema(401, "Token inválido.", []));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;

    userService.findById(req.user.id);

    next();
  } catch (error) {
    return res.status(401).json(returnErrorSchema(401, "Token expirado ou inválido.", []));
  }
}
