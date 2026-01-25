// Relciona rotas simples para o direcionamento do "/" e "/api-docs"
import express from 'express';
import swaggerUi from 'swagger-ui-express';
import userRoutes from './routes/user.routes';
import { swaggerSpec } from './swagger';

const app = express();

app.use(express.json());

// Rota da Documentação Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Rotas da API
app.use('/', userRoutes);

app.get('/', (req, res) => {
  res.send('Vá para /api-docs para ver a documentação.');
});

export { app };