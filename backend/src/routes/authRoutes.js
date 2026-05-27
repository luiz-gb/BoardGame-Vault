import express from "express"
import path from "path"
import { fileURLToPath } from "url"
import authController from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddlware.js";

const router = express.Router();

// recriando __dirname no ESModules
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const usersFile = path.join(__dirname, "../data/users.json");

router.post("/register", authController.register);

router.post("/login", authController.login);

router.get("/me", authMiddleware, authController.getMe)

export default router;