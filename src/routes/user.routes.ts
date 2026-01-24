// src/routes/user.routes.ts
import { Router } from 'express';
import AuthController from '../controllers/AuthController';
import { AuthMiddleware } from '../middlewares/AuthMiddleware';

const router = Router();

/**
 * @swagger
 * components:
 *   securitySchemes:
 *     UserEmailAuth:
 *       type: apiKey
 *       in: header
 *       name: user-email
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
 *         email:
 *           type: string
 *         password:
 *           type: string
 *         profile:
 *           type: string
 *           enum: [Administrador, Profissional, Paciente]
 *         permissionLevel:
 *           type: string
 *           enum: [Acesso Total, Acesso Limitado, Somente Leitura]
 */

/**
 * @swagger
 * /users/register:
 *   post:
 *     summary: Cadastra um novo usuário
 *     tags: [Autenticação]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       201:
 *         description: Criado
 */
router.post('/register', AuthController.register);

/**
 * @swagger
 * /users/login:
 *   post:
 *     summary: Login
 *     tags: [Autenticação]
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
 *       200:
 *         description: Logado
 */
router.post('/login', AuthController.login);

/**
 * @swagger
 * /users/logout:
 *   post:
 *     summary: Logout
 *     tags: [Autenticação]
 *     responses:
 *       200:
 *         description: Logout OK
 */
router.post('/logout', AuthController.logout);

// --- ROTAS PROTEGIDAS (Exigem Header user-email) ---

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Lista usuários (Admin vê todos, Profissional vê pacientes)
 *     tags: [Gestão]
 *     parameters:
 *       - in: header
 *         name: user-email
 *         schema:
 *           type: string
 *         required: true
 *         description: E-mail do usuário logado (Simulação de Token)
 *     responses:
 *       200:
 *         description: Lista retornada
 *       403:
 *         description: Acesso negado
 */
router.get('/', AuthMiddleware, AuthController.listUsers);

/**
 * @swagger
 * /users/{id}:
 *   put:
 *     summary: Edita usuário
 *     tags: [Gestão]
 *     parameters:
 *       - in: header
 *         name: user-email
 *         required: true
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               password:
 *                 type: string
 *               profile:
 *                 type: string
 *     responses:
 *       200:
 *         description: Atualizado
 *
 *   delete:
 *     summary: Deleta usuário (Apenas Admin)
 *     tags: [Gestão]
 *     parameters:
 *       - in: header
 *         name: user-email
 *         required: true
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Deletado
 */
router.put('/:id', AuthMiddleware, AuthController.updateUser);
router.delete('/:id', AuthMiddleware, AuthController.deleteUser);

export default router;
