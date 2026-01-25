# Projeto Integrador MONAN (UFPE) - Backend 

<h2>Configuração Preliminares (Instala as dependências do package.json)</h2>

`npm install`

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

## Telas dos Sistema MONAN

1. Telas de principal da API  
![alt text](img/captura_tela_projeto.JPG)

2. Tela de Autenticação   
![alt text](img/captura_auth.JPG)

3. Tela de Cadastro "Profissional"
![alt text](img/captura_cadastro_medico.JPG)

4. Tela de Edição do "Profissional"
![alt text](img/captura_editar_medico.JPG)

5. Tela de Produção do PDF "Laudo"
![alt text](img/captura_pdf_laudo.JPG)

## Responsávei pelo projeto (Turma 15 Backend Softex - UFPE)

* Projeto em Equipe (Turma 15)
