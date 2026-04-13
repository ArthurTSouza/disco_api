import express from 'express';
import mongoose from './config/db-connection.js';
import swaggerUi from "swagger-ui-express";
import swaggerJsDoc from "swagger-jsdoc";
import cors from 'cors';

// 1. IMPORTAÇÕES DE CONFIGURAÇÃO E ROTAS
// Importamos a configuração que já criamos no arquivo separado
import swaggerOptions from "./config/swagger-config.js";
import discoRoutes from './routes/discoRoutes.js';
import userRoutes from './routes/userRoutes.js';

// Modelos 
import Disco from "./models/Discos.js";
import User from './models/Users.js';

const app = express();

// 2. MIDDLEWARES
app.use(express.json());
app.use(cors());

// 3. CONFIGURAÇÃO DO SWAGGER
let swaggerDocs; // Definimos a variável fora para ela ser acessível
try {
    swaggerDocs = swaggerJsDoc(swaggerOptions);
} catch (err) {
    console.error("Erro ao gerar documentação JSDoc:", err);
}

// 4. ROTAS DA API
app.use("/", discoRoutes);
app.use("/", userRoutes);

// 5. ROTA DA DOCUMENTAÇÃO
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// 6. INICIALIZAÇÃO DO SERVIDOR
const port = 4000;
app.listen(port, (error) => {
    if (error) {
        console.log("❌ Erro fatal:", error);
    } else {
        console.log("-----------------------------------------");
        console.log(`🚀 Servidor ON: http://localhost:${port}`);
        console.log(`📄 Swagger: http://localhost:${port}/api-docs`);
        console.log("-----------------------------------------");
    }
});

