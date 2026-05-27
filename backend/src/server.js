import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';


// importações locais
import authRoutes from "./routes/authRoutes.js";
import gameRoutes from "./routes/gameRoutes.js";
import { errorHandler } from './middleware/errorHandler.js';
import authMiddleware from './middleware/authMiddlware.js';

// Carrega variáveis de ambiente
dotenv.config();

// Carregando os arquivos de rotas

// Criando o objeto servidor
const app = express();


// Carregando os middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/games", gameRoutes);

app.use(errorHandler)

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});