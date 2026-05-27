import { readJSON, writeJSON } from "../utils/jsonSalvar.js";
import { v4 as randomUUID } from "uuid";
import path from "path";
import EntityNotFound from "../exceptions/EntityNotFoundException.js";
import EntityNotFoundException from "../exceptions/EntityNotFoundException.js";
import PlayStatus from "../enums/PlayStatus.js";
import verifyUserCanUseOperation from "../validator/gameValidator.js";

const pathGamesJson = path.join(process.cwd(), "src/data/games.json");

const gameService = {

    save: async (game, userId) => {
        const games = await readJSON(pathGamesJson);

        const newGame = {
            id: randomUUID(),
            userId: userId,
            name: game.name,
            category: game.category,
            players: game.players,
            playTime: game.playTime,
            status: game.status,
            notes: game.notes,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        }

        games.push(newGame);

        await writeJSON(pathGamesJson, games);
        return newGame;
    },

    findByUserId: async (id) => {
        const games = await readJSON(pathGamesJson);

        return games.filter(g => g.userId === id);
    },

    findById: async (id) => {
        const games = await readJSON(pathGamesJson);
        const game = games.find(g => g.id === id);

        if (!game) throw new EntityNotFoundException("Jogo inexistente ou não encontrado.")
        return game;
    },

    updateGame: async (id, data, userId) => {
        const gamesAndGameIndex = await returnGamesAndGameIndex(id);
        const games = gamesAndGameIndex.games;
        const gameIndex = gamesAndGameIndex.gameIndex;

        verifyUserCanUseOperation(userId, games[gameIndex].userId || 0);

        const updatedGame = {
            ...games[gameIndex],
            ...data,
            updatedAt: new Date().toISOString()
        };

        games[gameIndex] = updatedGame;

        await writeJSON(pathGamesJson, games);
        return updatedGame;
    },

    updateStatus: async (id, newStatus, userId) => {
        const gamesAndGameIndex = await returnGamesAndGameIndex(id);
        const games = gamesAndGameIndex.games;
        const gameIndex = gamesAndGameIndex.gameIndex;

        verifyUserCanUseOperation(userId, games[gameIndex].userId || 0);

        const updatedGame = {
            ...games[gameIndex], 
            status: newStatus,
            updatedAt: new Date().toISOString()
        };

        games[gameIndex] = updatedGame;

        await writeJSON(pathGamesJson, games);
        return updatedGame;
    },

    removeGame: async (id, userId) => {
        const gamesAndGameIndex = await returnGamesAndGameIndex(id);
        let games = gamesAndGameIndex.games;
        const gameIndex = gamesAndGameIndex.gameIndex;

        verifyUserCanUseOperation(userId, games[gameIndex].userId || 0);

        games = games.filter(g => g.id !== id);

        writeJSON(pathGamesJson, games);
    },

    returnTotalGamesByStatus: async (id) => {
        let games = await readJSON(pathGamesJson);

        games = games.filter(g => g.userId === id);

        const initialStatus = {
            QUERO_JOGAR: 0,
            JOGANDO: 0,
            VENDIDO: 0,
            ZERADO: 0,
            EMPRESTADO: 0
        };

        const gamesByStatus = games.reduce((acc, game) => {
            acc[game.status]++;
            return acc;
        }, initialStatus);

        return gamesByStatus;
    },

    returnGamesWithFilter: async (userId, name, minPlayers, maxPlayers, minTime, maxTime, status) => {
        let games = await readJSON(pathGamesJson);

        if (userId) {
            games = games.filter(g => g.userId === userId);
        }

        if (name) {
            games = games.filter(g => 
                g.name.toLowerCase().includes(name.toLowerCase())
            );
        }

        if (minPlayers) {
            games = games.filter(g => {
                const players = g.players;

                if (players.includes('-')) {
                    const [, max] = players.split('-').map(Number);
                    return max >= Number(minPlayers);
                }

                if (players.includes('+')) {
                    const min = Number(players.replace('+', ''));
                    return min >= Number(minPlayers);
                }

                return Number(players) >= Number(minPlayers);
            });
        }

        if (maxPlayers) {
            games = games.filter(g => {
                const players = g.players;

                if (players.includes('-')) {
                    const [min] = players.split('-').map(Number);
                    return min <= Number(maxPlayers);
                }

                if (players.includes('+')) {
                    const min = Number(players.replace('+', ''));
                    return min <= Number(maxPlayers);
                }

                return Number(players) <= Number(maxPlayers);
            });
        }

        if (minTime) {
            games = games.filter(g => {
                return g.playTime && g.playTime >= Number(minTime);
            });
        }

        if (maxTime) {
            games = games.filter(g => {
                return g.playTime && g.playTime <= Number(maxTime);
            });
        }

        if (status) {
            // FIX 3: Validar se o status do jogo é igual ao status da busca
            games = games.filter(g => g.status === status);
        }

        return games;
    }

}

const returnGamesAndGameIndex = async (id) => {
    const games = await readJSON(pathGamesJson);
    const gameIndex = games.findIndex(g => g.id === id);

    if (gameIndex === -1) throw new EntityNotFoundException("Jogo inexistente ou não encontrado.");

    return {games, gameIndex};
}

export default gameService;