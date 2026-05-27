import express from "express"
import path from "path"
import { fileURLToPath } from "url"
import { readJSON, writeJSON } from "../utils/jsonSalvar.js"
import authMiddleware from "../middleware/authMiddlware.js"
import gameController from "../controllers/gameControlle.js"

// recriando __dirname no ESModules
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const router = express.Router();
const gamesFile = path.join(__dirname, "../data/games.json");

router.use(authMiddleware);

router.get("/", gameController.findAllByUser);
router.post("/", gameController.register);

router.get("/status", gameController.returnAmountOfGamesByStatus);
router.get("/search", gameController.returnGamesWithFilter);

router.get("/:id", gameController.findById);
router.put("/:id", gameController.updateGame);
router.patch("/:id/status", gameController.updateStatus);
router.delete("/:id", gameController.removeGame);


export default router;