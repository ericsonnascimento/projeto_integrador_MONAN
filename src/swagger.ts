// Configuração da biblioteca swagger voltada a aplicação.

import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de Gestão de Usuários',
      version: '1.0.0',
      description: 'Documentação da API com autenticação e gestão de perfis.',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor Local',
      },
    ],
  },
  // CORREÇÃO: Caminho relativo direto a partir da raiz do projeto.
  // Isso evita o erro de barras invertidas no Windows.
  apis: ['./src/routes/*.ts'], 
};

export const swaggerSpec = swaggerJsdoc(options);