import express from 'express';
import cors from 'cors';
import eventoRoutes from './routes/eventoRoutes.js';

const app = express();

// MIDDLEWARES
app.use(cors());
app.use(express.json());

// ROTAS
app.use('/eventos', eventoRoutes);


// INICIAR O SERVIDOR
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
