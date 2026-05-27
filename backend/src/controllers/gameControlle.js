import { gameRegisterSchema } from "../schemas/GameRegisterSchema.js";
import { updateGameStatusSchema } from "../schemas/updateGameStatusSchema.js";
import gameService from "../services/gameService.js";

const gameController = {
    
    register: async (req, res, next) => {
        try {
            const data = gameRegisterSchema.parse(req.body);
            const user = req.user;

            const newGame = await gameService.save(data, user.id);

            return res.status(201).json(newGame);
        }

        catch(error) {
            console.log(error);
            next(error);
        }
    },

    findAllByUser: async (req, res, next) => {
        const user = req.user;
        const games = await gameService.findByUserId(user.id);

        return res.status(200).json(games)
    },

    findById: async (req, res, next) => {
        try {
            const game = await gameService.findById(req.params.id);

            return res.status(200).json(game);
        }
        catch(error) {
            next(error);
        }
    },

    updateGame: async (req, res, next) => {
        try {
            const game = gameRegisterSchema.parse(req.body);
            const user = req.user;
            const gameId = req.params.id;

            await gameService.updateGame(gameId, game, user.id);

            return res.sendStatus(204);
        }
        catch(error) {
            next(error);
        }
    },

    updateStatus: async (req, res, next) => {
        try {
            const statusSchema = updateGameStatusSchema.parse(req.body);
            const user = req.user;
            const gameId = req.params.id;

            await gameService.updateStatus(gameId, statusSchema.status, user.id);

            return res.sendStatus(204);
        }
        catch(error) {
            next(error);
        }
    },

    removeGame: async (req, res, next) => {
        try {
            const user = req.user;
            const gameId = req.params.id;

            await gameService.removeGame(gameId, user.id);

            return res.sendStatus(204);
        }
        catch(error) {
            next(error);
        }
    },

    returnAmountOfGamesByStatus: async (req, res, next) => {
        const user = req.user;
        const gamesByStatus = await gameService.returnTotalGamesByStatus(user.id);

        return res.status(200).json(gamesByStatus);
    },

    returnGamesWithFilter: async (req, res, next) => {
        const name = req.query.name || null;
        const minPlayers = req.query.minPlayers || null;
        const maxPlayers = req.query.maxPlayers || null;
        const minTime = req.query.minTime || null;
        const maxTime = req.query.maxTime || null;
        const status = req.query.status || null;

        const userId = req.user.id; 

        const games = await gameService.returnGamesWithFilter(userId, name, minPlayers, maxPlayers, minTime, maxTime, status);

        return res.status(200).json(games);
    },
}

export default gameController;