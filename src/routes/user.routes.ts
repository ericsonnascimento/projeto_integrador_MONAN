// src/routes/user.routes.ts
import { Router } from 'express';
import AuthController from '../controllers/AuthController';

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       required:
 *         - name
 *         - email
 *         - password
 *         - profile
 *         - permissionLevel
 *       properties:
 *         name:
 *           type: string
 *           description: Nome completo do usuário
 *         email:
 *           type: string
 *           description: E-mail para login
 *         password:
 *           type: string
 *           description: Senha do sistema
 *         profile:
 *           type: string
 *           enum:
 *             - Administrador
 *             - Profissional
 *             - Paciente
 *           description: Tipo de perfil do usuário
 *         permissionLevel:
 *           type: string
 *           enum:
 *             - Acesso Total
 *             - Acesso Limitado
 *             - Somente Leitura
 *           description: Nível de permissão no sistema
 */

/**
 * @swagger
 * /users/register:
 *   post:
 *     summary: Cadastra um novo usuário (Admin cria perfis)
 *     tags:
 *       - Usuários
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       '201':
 *         description: Usuário criado com sucesso
 *       '400':
 *         description: Dados inválidos ou campos faltantes
 *       '409':
 *         description: E-mail já existente
 */
router.post('/register', AuthController.register);

/**
 * @swagger
 * /users/login:
 *   post:
 *     summary: Realiza o login na plataforma
 *     tags:
 *       - Usuários
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       '200':
 *         description: Login realizado com sucesso
 *       '401':
 *         description: Credenciais inválidas
 */
router.post('/login', AuthController.login);

/**
 * @swagger
 * /users/logout:
 *   post:
 *     summary: Realiza o logout do usuário
 *     tags: [Usuários]
 *     responses:
 *       200:
 *         description: Logout realizado com sucesso
 */
router.post('/logout', AuthController.logout);

export default router;
