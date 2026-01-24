# Projeto Integrador MONAN (UFPE) - Backend 

<h2>Configuração preliminares</h2>

1. npm install # Instala as dependências do package.json

## Criação do Primeiro Usuário Administrador

1. O primeiro admin será criado sem restrinções de acesso
2. Ao criar o segundo admin, será necessário a validação no cabeçalho com o email do primeiro

## Arquiteturta do Projeto

health-system/
├── src/
│   ├── controllers/
│   │   ├── AuthController.ts       # Lógica de Login e Logout
│   │   ├── UserController.ts       # Lógica de Admin, Profissionais e Pacientes
│   │   └── ReportController.ts     # Lógica de Exames e Geração do PDF (Laudo)
│   ├── middlewares/
│   │   └── AuthMiddleware.ts       # Validação de permissão (token simulado)
│   ├── repositories/
│   │   └── UserRepository.ts       # "Banco de Dados" em memória (CRUD)
│   ├── routes/
│   │   └── user.routes.ts          # Definição das Rotas da API e Documentação Swagger
│   ├── types/
│   │   └── index.ts                # Interfaces (User, Profile) e Enums
│   ├── app.ts                      # Configuração do App Express
│   └── server.ts                   # Ponto de entrada (sobe o servidor)
├── node_modules/
├── package.json                    # Dependências (express, pdfkit, swagger, etc.)
└── tsconfig.json                   # Configuração do TypeScript

## 🚀 Stack Tecnológica

Este sistema foi construído com foco em tipagem estática e organização modular.

### Core
* **Node.js (v18+):** Runtime JavaScript para execução do servidor.
* **TypeScript:** Superset do JavaScript para garantir tipagem forte e interfaces (ex: `User`, `UserProfile`).
* **Express:** Framework web para gerenciamento de rotas e middlewares.

### Funcionalidades Específicas
* **Geração de Documentos:** Utilização da biblioteca `PDFKit` para desenhar o laudo médico pixel-perfect, incluindo simulação de logomarca vetorial e assinatura.
* **Documentação:** API documentada com `Swagger` (OpenAPI 3.0), permitindo testes diretos via interface web.
* **Persistência:** Banco de dados em memória (*In-Memory Repository*) utilizando classes Singleton para persistência volátil durante a execução.

### Padrões de Projeto
* **Singleton:** Utilizado nos Repositories e Controllers.
* **Middleware:** Utilizado para autenticação e validação de tokens (`AuthMiddleware`).

## Telas dos Sistema de Gestão Acadêmica

1. Tela da API<br/>

![alt text](img/captura_tela_projeto.JPG)

## Responsávei pelo projeto (Turma Node.js Backend Softex - UFPE)

* Trabalho em Equipe
